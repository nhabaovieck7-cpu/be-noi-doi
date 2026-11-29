/* Playback: parent recording > bundled neural MP3 > Web Speech.
   Recording: MediaRecorder with iPhone Safari mime fallbacks. */
(function (w) {
  let current = null;

  function stopAll() {
    if (current) {
      try { current.pause(); } catch (e) {}
      try { current.src = ""; } catch (e) {}
      current = null;
    }
    try { if (w.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
  }

  function speak(text, lang) {
    return new Promise(function (resolve) {
      try {
        if (!w.speechSynthesis) { resolve(false); return; }
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang;
        u.rate = 0.8;
        u.onend = function () { resolve(true); };
        u.onerror = function () { resolve(false); };
        speechSynthesis.cancel();
        speechSynthesis.speak(u);
      } catch (e) { resolve(false); }
    });
  }

  function playUrl(url) {
    return new Promise(function (resolve, reject) {
      const a = new Audio();
      current = a;
      let settled = false;
      const done = function (ok, err) {
        if (settled) return;
        settled = true;
        if (current === a) current = null;
        if (ok) resolve(true);
        else reject(err || new Error("audio failed"));
      };
      a.addEventListener("ended", function () { done(true); });
      a.addEventListener("error", function () { done(false, a.error); });
      a.src = url;
      const p = a.play();
      if (p && p.catch) p.catch(function (err) { done(false, err); });
    });
  }

  function playBlob(blob) {
    const url = URL.createObjectURL(blob);
    return playUrl(url).finally(function () {
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    });
  }

  w.BNDAudio = {
    stop: stopAll,
    mimeCandidates: function () {
      return [
        "audio/mp4",
        "audio/mp4;codecs=mp4a.40.2",
        "audio/aac",
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/ogg;codecs=opus",
        "audio/ogg"
      ];
    },
    pickMime: function () {
      if (!w.MediaRecorder) return "";
      const list = this.mimeCandidates();
      for (let i = 0; i < list.length; i++) {
        try {
          if (MediaRecorder.isTypeSupported(list[i])) return list[i];
        } catch (e) {}
      }
      return "";
    },
    async play(wordId, lang) {
      stopAll();
      const word = w.BND_word(wordId);
      if (!word) return false;
      const text = lang === "ja" ? word.ja : word.vi;
      const fallbackLang = lang === "ja" ? "ja-JP" : "vi-VN";
      try {
        if (w.BNDStore.preferParent()) {
          const rec = await w.BNDDB.get(wordId, lang);
          if (rec && rec.blob) {
            await playBlob(rec.blob);
            w.BNDStore.hearWord(wordId);
            return "parent";
          }
        }
      } catch (e) { /* fall through */ }
      try {
        await playUrl("audio/" + lang + "/" + wordId + ".mp3");
        w.BNDStore.hearWord(wordId);
        return "neural";
      } catch (e) {
        const ok = await speak(text, fallbackLang);
        if (ok) w.BNDStore.hearWord(wordId);
        return ok ? "webspeech" : false;
      }
    }
  };

  w.BNDAudio.startRecord = async function () {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("Trình duyệt không hỗ trợ thu âm.");
    }
    if (!w.MediaRecorder) {
      throw new Error("Thiết bị chưa hỗ trợ MediaRecorder.");
    }
    const mime = this.pickMime();
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true }
    });
    let rec;
    try {
      rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    } catch (e) {
      rec = new MediaRecorder(stream);
    }
    const chunks = [];
    rec.addEventListener("dataavailable", function (e) {
      if (e.data && e.data.size) chunks.push(e.data);
    });
    try { rec.start(100); } catch (e) { rec.start(); }
    return { rec: rec, stream: stream, chunks: chunks, mime: rec.mimeType || mime || "audio/mp4" };
  };

  w.BNDAudio.stopRecord = function (session) {
    return new Promise(function (resolve, reject) {
      if (!session || !session.rec) {
        reject(new Error("Không có bản ghi"));
        return;
      }
      const finish = function () {
        try { session.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
        const type = session.rec.mimeType || session.mime || "audio/mp4";
        const blob = new Blob(session.chunks, { type: type });
        if (!blob.size) {
          reject(new Error("Không thu được tiếng. Thử lại nhé."));
          return;
        }
        resolve({ blob: blob, mime: type });
      };
      if (session.rec.state === "inactive") { finish(); return; }
      session.rec.addEventListener("stop", finish, { once: true });
      session.rec.addEventListener("error", function () { reject(new Error("Lỗi thu âm")); }, { once: true });
      session.rec.stop();
    });
  };

})(window);

