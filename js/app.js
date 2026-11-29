/* Bé Nói Đôi — MVP UI */
(function () {
  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.from((root || document).querySelectorAll(sel)); };
  const app = $("#app");

  function isUnlocked() {
    return sessionStorage.getItem("bnd-unlocked") === "1";
  }
  let cardTopic = "dong-vat";
  let cardIndex = 0;
  let recTopic = "dong-vat";
  let recId = null;
  let recLang = "vi";
  let recSession = null;
  let recStatus = "";
  let pinBuf = "";
  let sayTimer = null;
  let lastSource = "";

  function go(hash) { location.hash = hash; }

  function parseRoute() {
    const h = (location.hash || "#/").replace(/^#/, "");
    const p = h.split("/").filter(Boolean);
    const name = p[0] || "home";
    return { name: name, parts: p };
  }

  function parentNeeded(name) {
    return name === "bo-me" || name === "ghi-am";
  }

  function childView(name) {
    return name === "home" || name === "the";
  }

  function fmtMin(ms) {
    const m = Math.max(0, ms) / 60000;
    if (m < 10) return m.toFixed(1).replace(".", ",");
    return String(Math.round(m));
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function topbar(backHash, title, sub, right) {
    return '<div class="topbar">' +
      '<a class="back" href="' + backHash + '" aria-label="Quay lại">←</a>' +
      "<h1>" + title + (sub ? "<br><span class='sub'>" + sub + "</span>" : "") + "</h1>" +
      (right || "") +
      "</div>";
  }

  function renderHome() {
    const name = escapeHtml(BNDStore.childName());
    const used = BNDStore.todayMin();
    const cap = BNDStore.todayCapMin();
    const pct = Math.min(100, (used / cap) * 100);
    const over = BNDStore.isOver();
    const topics = BND_TOPICS.map(function (t) {
      return '<a class="topic" href="#/the/' + t.id + '">' +
        '<span class="emo">' + t.emo + "</span>" +
        "<b>" + t.vi + "</b><em>" + t.ja + "</em></a>";
    }).join("");
    app.innerHTML =
      '<header class="logo-row">' +
        '<div class="logo-mark" aria-hidden="true">🗣️</div>' +
        " <h1>Bé Nói Đôi</h1>" +
        '<p>ことばふたつ · tiếng Nhật &amp; tiếng Việt</p>' +
      "</header>" +
      '<section class="hello">' +
        '<div class="avatar" aria-hidden="true">🧒</div>' +
        "<div><strong>Xin chào " + name + "!</strong>" +
        "<span>こんにちは</span></div>" +
      "</section>" +
      '<section class="timer" aria-label="Thời gian hôm nay">' +
        '<div class="timer-top"><span>Hôm nay</span><em class="js-used">' +
        fmtMin(used * 60000) + " / " + cap + " phút</em></div>" +
        '<div class="bar"><i class="js-bar" style="width:' + pct + '%"></i></div>' +
        "<small>" + (over ? "Hết giờ rồi — nói chuyện ngoài đời nào" : "Ưu tiên tiếng Việt · còn " + fmtMin(BNDStore.remainingMs()) + " phút") + "</small>" +
      "</section>" +
      (over
        ? '<a class="chunk chunk-gold chunk-wide" href="#/het-gio">🌱 Hết giờ — xem gợi ý</a><div style="height:12px"></div>'
        : "") +
      '<nav class="topics" aria-label="Chủ đề">' + topics + "</nav>" +
      '<a class="chunk parent-entry" href="#/khoa">🔒 Cửa bố mẹ</a>';
  }

  async function refreshBadges() {
    const w = BND_byTopic(cardTopic)[cardIndex];
    if (!w) return;
    const machine = $("[data-machine]");
    const badge = $("[data-badge]");
    if (!machine || !badge) return;
    let has = false;
    try { has = await BNDDB.has(w.id, "vi") || await BNDDB.has(w.id, "ja"); } catch (e) {}
    const useP = has && BNDStore.preferParent();
    badge.style.display = useP ? "inline-block" : "none";
    machine.style.display = useP ? "none" : "inline-block";
  }

  function renderCard() {
    if (BNDStore.isOver()) { go("#/het-gio"); return; }
    const topic = BND_topic(cardTopic) || BND_TOPICS[0];
    const words = BND_byTopic(topic.id);
    if (!words.length) { go("#/"); return; }
    if (cardIndex < 0) cardIndex = words.length - 1;
    if (cardIndex >= words.length) cardIndex = 0;
    const w = words[cardIndex];
    app.innerHTML =
      topbar("#/", escapeHtml(topic.vi), topic.ja, '<span class="pill js-count">' + (cardIndex + 1) + " / " + words.length + "</span>") +
      '<article class="card-stage">' +
        '<div class="dots">' + words.map(function (_, n) {
          return "<i class='" + (n === cardIndex ? "on" : "") + "'></i>";
        }).join("") + "</div>" +
        '<button class="pic" data-pic type="button" aria-label="Nghe tiếng Việt">' + w.emo + "</button>" +
        '<div class="words-vi" data-vi>' + escapeHtml(w.vi) + "</div>" +
        '<div class="words-ja" data-ja>' + escapeHtml(w.ja) + "</div>" +
        '<div class="voice-badge machine" data-machine>🔊 Giọng máy · Hoài Mỹ / Nanami</div>' +
        '<div class="voice-badge" data-badge style="display:none">🎙️ Giọng bố mẹ (ưu tiên)</div>' +
      "</article>" +
      '<div class="listen">' +
        '<button class="chunk chunk-vi preferred" data-play-vi type="button">🇻🇳 Nghe Việt<small>Ưu tiên hôm nay</small></button>' +
        '<button class="chunk chunk-ja" data-play-ja type="button">🇯🇵 Nghe Nhật<small>日本語</small></button>' +
      "</div>" +
      '<div class="nav-words">' +
        '<button class="chunk chunk-paper" data-prev type="button">← Trước</button>' +
        '<button class="chunk say" data-say type="button">🗣️ Nói theo</button>' +
        '<button class="chunk chunk-gold" data-next type="button">Sau →</button>' +
      "</div>" +
      '<div class="toast" data-toast role="status"></div>';

    const bounce = function () {
      const pic = $("[data-pic]");
      pic.classList.remove("playing");
      void pic.offsetWidth;
      pic.classList.add("playing");
    };
    const play = async function (lang) {
      bounce();
      lastSource = await BNDAudio.play(w.id, lang);
    };
    $("[data-pic]").addEventListener("click", function () { play("vi"); });
    $("[data-play-vi]").addEventListener("click", function () { play("vi"); });
    $("[data-play-ja]").addEventListener("click", function () { play("ja"); });
    $("[data-prev]").addEventListener("click", function () {
      cardIndex = (cardIndex + words.length - 1) % words.length;
      renderCard();
    });
    $("[data-next]").addEventListener("click", function () {
      cardIndex = (cardIndex + 1) % words.length;
      renderCard();
    });
    $("[data-say]").addEventListener("click", async function () {
      const toast = $("[data-toast]");
      toast.classList.add("show");
      toast.innerHTML = "<div class='big'>🗣️</div>Nói theo " + escapeHtml(BNDStore.childName()) + " ơi:<br>" +
        "<em style='font-style:normal;color:#c24712;font-size:1.4rem'>" + escapeHtml(w.vi) + "</em>" +
        "<br><span style='color:#7a5840;font-size:0.9rem'>（" + escapeHtml(w.ja) + "）</span>";
      await play("vi");
      clearTimeout(sayTimer);
      sayTimer = setTimeout(function () { toast.classList.remove("show"); }, 3200);
    });
    refreshBadges();
  }

  function renderPin() {
    pinBuf = "";
    app.innerHTML =
      topbar("#/", "Cửa bố mẹ") +
      '<section class="hello"><div class="avatar">🔐</div><div>' +
      "<strong>Nhập mã 4 số</strong><span>Bé không vào được phần này</span></div></section>" +
      '<div class="pin-dots" data-pin><i></i><i></i><i></i><i></i></div>' +
      '<div class="pad" data-pad>' +
        [1,2,3,4,5,6,7,8,9].map(function (n) {
          return '<button type="button" data-k="' + n + '">' + n + "</button>";
        }).join("") +
        '<button type="button" class="ghost" tabindex="-1" aria-hidden="true"></button>' +
        '<button type="button" data-k="0">0</button>' +
        '<button type="button" data-k="c">Xóa</button>' +
      "</div>" +
      '<p class="demo-note" data-pin-err>' +
        (BNDStore.pinIsDefault() ? "Mã ban đầu: 1234 — đổi được trong trang bố mẹ" : "Nhập mã bố mẹ đã đặt") +
      "</p>";
    const dots = $$("[data-pin] i");
    function draw() {
      dots.forEach(function (d, n) { d.classList.toggle("filled", n < pinBuf.length); });
    }
    $("[data-pad]").addEventListener("click", function (e) {
      const btn = e.target.closest("button[data-k]");
      if (!btn) return;
      const v = btn.getAttribute("data-k");
      if (v === "c") { pinBuf = ""; draw(); return; }
      if (pinBuf.length >= 4) return;
      pinBuf += v;
      draw();
      if (pinBuf.length === 4) {
        if (pinBuf === BNDStore.pin()) {
          sessionStorage.setItem("bnd-unlocked", "1");
          go("#/bo-me");
        } else {
          pinBuf = "";
          draw();
          $("[data-pin-err]").textContent = "Sai mã, thử lại nhé.";
        }
      }
    });
  }

  async function recMap() {
    const list = await BNDDB.all();
    const m = {};
    list.forEach(function (r) { m[r.key] = true; });
    return m;
  }

  async function renderRecord() {
    const words = BND_byTopic(recTopic);
    if (!recId && words[0]) recId = words[0].id;
    const w = BND_word(recId) || words[0];
    recId = w.id;
    const have = await recMap();
    const hasThis = !!(have[BNDDB.keyOf(w.id, recLang)]);
    const tabs = BND_TOPICS.map(function (t) {
      return '<button type="button" class="tab' + (t.id === recTopic ? " on" : "") + '" data-topic="' + t.id + '">' +
        t.emo + " " + t.vi + "</button>";
    }).join("");
    const rows = words.map(function (x) {
      const viOk = have[BNDDB.keyOf(x.id, "vi")];
      const jaOk = have[BNDDB.keyOf(x.id, "ja")];
      const st = (viOk || jaOk)
        ? ("<span class='status ok'>" + (viOk ? "VI" : "") + (viOk && jaOk ? "·" : "") + (jaOk ? "JA" : "") + "</span>")
        : "<span class='status'>Chưa ghi</span>";
      return '<button class="word-row' + (x.id === recId ? " on" : "") + '" data-id="' + x.id + '" type="button">' +
        '<span class="emo">' + x.emo + "</span>" +
        "<span class='meta'><b>" + escapeHtml(x.vi) + "</b><span>" + escapeHtml(x.ja) + "</span></span>" +
        st + "</button>";
    }).join("");
    app.innerHTML =
      topbar("#/bo-me", "Ghi âm giọng") +
      '<p class="hint">Giọng máy đã là neural (Hoài Mỹ / Nanami). Ghi giọng bố mẹ là <strong>tùy chọn</strong> — nếu có thì app ưu tiên giọng nhà. Nên ghi tiếng Việt trước.</p>' +
      '<div class="tabs">' + tabs + "</div>" +
      '<div class="word-list">' + rows + "</div>" +
      '<div class="recorder">' +
        '<div class="sel">' + w.emo + " " + escapeHtml(w.vi) + " · " + escapeHtml(w.ja) + "</div>" +
        '<div class="lang-switch">' +
          '<button type="button" class="chunk ' + (recLang === "vi" ? "chunk-vi" : "chunk-paper") + '" data-lang="vi">Ghi tiếng Việt</button>' +
          '<button type="button" class="chunk ' + (recLang === "ja" ? "chunk-ja" : "chunk-paper") + '" data-lang="ja">Ghi tiếng Nhật</button>' +
        "</div>" +
        '<button class="rec-btn' + (recSession ? " rec" : "") + '" data-rec-btn type="button" aria-label="Ghi âm">●</button>' +
        '<div style="text-align:center;font-weight:800;margin-bottom:8px" data-rec-label>' +
          (recSession ? "Đang ghi… bấm để dừng" : (hasThis ? "Ghi lại" : "Ghi âm")) +
        "</div>" +
        (recStatus ? "<p class='demo-note'>" + escapeHtml(recStatus) + "</p>" : "") +
        '<div class="rec-actions">' +
          '<button class="chunk chunk-paper" data-rec-play type="button">▶ Nghe lại</button>' +
          '<button class="chunk chunk-paper" data-rec-del type="button">Xóa giọng này</button>' +
        "</div>" +
        '<label class="toggle' + (BNDStore.preferParent() ? "" : " off") + '">' +
          '<i data-pref aria-hidden="true"></i>Ưu tiên giọng bố mẹ khi bé nghe' +
        "</label>" +
      "</div>";

    $$("[data-topic]").forEach(function (b) {
      b.addEventListener("click", function () {
        recTopic = b.getAttribute("data-topic");
        recId = (BND_byTopic(recTopic)[0] || {}).id;
        renderRecord();
      });
    });
    $$("[data-id]").forEach(function (b) {
      b.addEventListener("click", function () {
        recId = b.getAttribute("data-id");
        renderRecord();
      });
    });
    $$("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        recLang = b.getAttribute("data-lang");
        renderRecord();
      });
    });
    $("[data-rec-btn]").addEventListener("click", async function () {
      recStatus = "";
      if (recSession) {
        try {
          const out = await BNDAudio.stopRecord(recSession);
          recSession = null;
          await BNDDB.put({
            key: BNDDB.keyOf(recId, recLang),
            wordId: recId,
            lang: recLang,
            mime: out.mime,
            blob: out.blob,
            createdAt: Date.now()
          });
          recStatus = "Đã lưu giọng " + (recLang === "vi" ? "Việt" : "Nhật") + ".";
        } catch (err) {
          recSession = null;
          recStatus = (err && err.message) ? err.message : "Không ghi được.";
        }
        renderRecord();
        return;
      }
      try {
        recSession = await BNDAudio.startRecord();
        recStatus = "";
        renderRecord();
      } catch (err) {
        recSession = null;
        let msg = "Không mở được micro.";
        if (location.protocol === "file:") msg = "Thu âm cần mở bằng http hoặc https, không mở file://.";
        else if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
          msg = "iPhone chỉ cho micro khi trang chạy HTTPS (hoặc localhost).";
        } else if (err && err.name === "NotAllowedError") {
          msg = "Anh hãy cho phép micro trong trình duyệt, rồi thử lại.";
        } else if (err && err.message) msg = err.message;
        recStatus = msg;
        renderRecord();
      }
    });
    $("[data-rec-play]").addEventListener("click", async function () {
      recStatus = "";
      const rec = await BNDDB.get(recId, recLang);
      if (rec && rec.blob) {
        const url = URL.createObjectURL(rec.blob);
        const a = new Audio(url);
        a.onended = function () { URL.revokeObjectURL(url); };
        a.play();
      } else {
        await BNDAudio.play(recId, recLang);
      }
    });
    $("[data-rec-del]").addEventListener("click", async function () {
      await BNDDB.remove(recId, recLang);
      recStatus = "Đã xóa giọng này. Bé sẽ nghe giọng máy.";
      renderRecord();
    });
    $("[data-pref]").parentElement.addEventListener("click", function () {
      BNDStore.setPreferParent(!BNDStore.preferParent());
      renderRecord();
    });
  }

  async function renderParent() {
    const name = escapeHtml(BNDStore.childName());
    const used = BNDStore.todayMin();
    const cap = BNDStore.todayCapMin();
    const week = BNDStore.week();
    const weekMin = BNDStore.weekMin();
    const todayWords = BNDStore.todayWords();
    const nHeard = Object.keys(todayWords).length;
    const recs = await BNDDB.all();
    const nRec = recs.length;
    const maxMs = Math.max(1, cap * 60000, ...week.map(function (d) { return d.ms; }));
    const days = ["T2","T3","T4","T5","T6","T7","CN"];
    const bars = week.map(function (d) {
      const dt = new Date(d.date + "T12:00:00+09:00");
      const wd = (dt.getDay() + 6) % 7;
      const h = Math.round((d.ms / maxMs) * 100);
      return "<div><i><em style='height:" + h + "%'></em></i><span>" + days[wd] + "</span></div>";
    }).join("");
    const samples = [
      { id: "inu", lang: "vi", text: "con chó" },
      { id: "inu", lang: "ja", text: "いぬ" },
      { id: "gohan", lang: "vi", text: "cơm" },
      { id: "gohan", lang: "ja", text: "ごはん" }
    ];
    app.innerHTML =
      topbar("#/", "Trang bố mẹ") +
      '<section class="hello"><div class="avatar">🧒</div><div>' +
        "<strong>" + name + " · 2 tuổi</strong>" +
        "<span>Hiểu tiếng Nhật nhiều hơn · đang bồi tiếng Việt</span></div></section>" +
      '<div class="stat-grid">' +
        '<div class="stat"><b>' + fmtMin(used * 60000) + " / " + cap + "</b><span>phút hôm nay</span></div>" +
        '<div class="stat"><b>' + nRec + "</b><span>bản ghi giọng nhà</span></div>" +
        '<div class="stat"><b>' + nHeard + "</b><span>từ đã nghe hôm nay</span></div>" +
        '<div class="stat"><b>VI +</b><span>ưu tiên tiếng Việt</span></div>' +
      "</div>" +
      '<section class="timer"><div class="timer-top"><span>Tuần này (phút)</span><em>' +
        fmtMin(weekMin * 60000) + " phút</em></div>" +
        '<div class="week" aria-label="Biểu thời gian theo ngày">' + bars + "</div></section>" +
      '<article class="tip-card"><h2>💡 Gợi ý hôm nay — nói ngoài màn hình</h2>' +
        "<p>Khi ăn cơm, chỉ vào chén và nói chậm, rồi chờ bé nói theo. Lặp lại tự nhiên, không bắt bé “đúng”.</p>" +
        '<div class="sample">“Cơm này ngon quá.”<br><span class="ja-keep">「ごはん、おいしいね。」</span></div></article>' +
      '<div class="settings">' +
        '<label class="setting">Tên bé <input class="field" data-name type="text" maxlength="24" value="' + name + '"></label>' +
        '<label class="setting">Giới hạn mỗi ngày' +
          '<select class="field" data-limit>' +
            [5,8,10,15,20].map(function (n) {
              return "<option value='" + n + "'" + (BNDStore.limitMin() === n ? " selected" : "") + ">" + n + " phút</option>";
            }).join("") +
          "</select></label>" +
        '<label class="setting">Mã khóa mới (4 số) <input class="field" data-newpin inputmode="numeric" maxlength="4" placeholder="••••"></label>' +
      "</div>" +
      '<button class="chunk chunk-paper chunk-wide" data-save-settings type="button">Lưu tên / mã / giới hạn</button>' +
      '<p class="demo-note" data-save-msg></p>' +
      '<article class="tip-card"><h2>🔊 Nghe thử giọng máy</h2>' +
        "<p>Hoài Mỹ (Việt) và Nanami (Nhật), tốc độ hơi chậm cho bé.</p>" +
        '<div class="try-voices">' +
          samples.map(function (s) {
            const cls = s.lang === "vi" ? "chunk-vi" : "chunk-ja";
            const flag = s.lang === "vi" ? "🇻🇳" : "🇯🇵";
            return '<button type="button" class="chunk ' + cls + '" data-try data-id="' + s.id + '" data-lang="' + s.lang + '">' +
              flag + " " + s.text + "</button>";
          }).join("") +
        "</div></article>" +
      '<div class="actions">' +
        '<a class="chunk chunk-vi chunk-wide" href="#/ghi-am">🎙️ Ghi giọng bố mẹ (tùy chọn)</a>' +
        '<button class="chunk chunk-gold chunk-wide" data-bonus type="button">⏰ Cho thêm 5 phút hôm nay</button>' +
        '<a class="chunk chunk-green chunk-wide" href="#/">🧒 Mở chế độ bé</a>' +
      "</div>";

    $("[data-save-settings]").addEventListener("click", function () {
      const n = $("[data-name]").value;
      BNDStore.setChildName(n);
      BNDStore.setLimit(Number($("[data-limit]").value));
      const pin = ($("[data-newpin]").value || "").trim();
      const msg = $("[data-save-msg]");
      if (pin) {
        if (!/^\d{4}$/.test(pin)) {
          msg.textContent = "Mã khóa phải gồm đúng 4 chữ số.";
          return;
        }
        BNDStore.setPin(pin);
        msg.textContent = "Đã lưu. Tên: " + BNDStore.childName() + ". Mã khóa đã đổi.";
      } else {
        msg.textContent = "Đã lưu. Tên: " + BNDStore.childName() + ".";
      }
    });
    $("[data-bonus]").addEventListener("click", function () {
      BNDStore.addBonus(5);
      renderParent();
    });
    $$("[data-try]").forEach(function (b) {
      b.addEventListener("click", function () {
        BNDAudio.play(b.getAttribute("data-id"), b.getAttribute("data-lang"));
      });
    });
  }

  function renderTimesUp() {
    const name = escapeHtml(BNDStore.childName());
    const heard = BNDStore.todayWords();
    const ids = Object.keys(heard);
    const words = ids.map(function (id) { return BND_word(id); }).filter(Boolean);
    const sample = (words[0] || BND_word("gohan") || BND_WORDS[0]);
    const list = words.slice(0, 6).map(function (w) { return w.vi; }).join(", ");
    const tip = sample.tip || (BND_topic(sample.topic) || {}).tip || "";
    app.innerHTML =
      '<div class="end-hero"><div class="pic">🌱</div>' +
        "<h1>Hết giờ rồi!</h1>" +
        "<p>Tắt máy, đi nói chuyện ngoài đời với " + name + " nào.</p></div>" +
      '<article class="tip-card"><h2>Cùng ' + name + " làm ngay</h2>" +
        (list ? "<p>Hôm nay bé nghe: <strong>" + escapeHtml(list) + "</strong>.</p>" : "<p>Chọn vài từ vừa học và nói lại khi thật sự làm việc đó.</p>") +
        '<div class="sample">' + escapeHtml(tip) +
        "<br>Mẹ nói tiếng Việt trước, có thể nhắc lại tiếng Nhật.</div></article>" +
      '<div class="actions">' +
        '<a class="chunk chunk-paper chunk-wide" href="#/khoa">🔒 Bố mẹ mở khóa / thêm phút</a>' +
        '<a class="chunk chunk-green chunk-wide" href="#/">Về trang chủ</a>' +
      "</div>";
  }

  function render() {
    const r = parseRoute();
    let name = r.name;
    if (name === "the") {
      cardTopic = r.parts[1] || cardTopic || "dong-vat";
      if (r.parts[2] && !isNaN(Number(r.parts[2]))) cardIndex = Number(r.parts[2]);
    }
    if (name === "ghi-am") {
      recTopic = r.parts[1] || recTopic;
      if (r.parts[2]) recId = r.parts[2];
    }
    if (parentNeeded(name) && !isUnlocked()) {
      go("#/khoa");
      return;
    }
    if (name === "the" && BNDStore.isOver()) {
      go("#/het-gio");
      return;
    }

    if (childView(name) && !BNDStore.isOver()) BNDStore.startTimer();
    else BNDStore.stopTimer();

    if (name === "home") renderHome();
    else if (name === "the") renderCard();
    else if (name === "khoa") renderPin();
    else if (name === "bo-me") renderParent();
    else if (name === "ghi-am") renderRecord();
    else if (name === "het-gio") renderTimesUp();
    else renderHome();

    app.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  BNDStore.onChange(function () {
    const r = parseRoute();
    if (childView(r.name) && BNDStore.isOver()) {
      BNDStore.stopTimer();
      go("#/het-gio");
      return;
    }
    if (r.name === "home") {
      const used = BNDStore.todayMin();
      const cap = BNDStore.todayCapMin();
      const el = $(".js-used");
      const bar = $(".js-bar");
      if (el) el.textContent = fmtMin(used * 60000) + " / " + cap + " phút";
      if (bar) bar.style.width = Math.min(100, (used / cap) * 100) + "%";
    }
  });

  window.addEventListener("hashchange", render);
  document.addEventListener("visibilitychange", function () {
    const r = parseRoute();
    if (document.hidden) BNDStore.stopTimer();
    else if (childView(r.name) && !BNDStore.isOver()) BNDStore.startTimer();
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(function () {});
  }

  render();
})();
