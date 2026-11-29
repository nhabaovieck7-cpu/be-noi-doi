/* localStorage state, JST dates, session timer */
(function (w) {
  const KEY = "be-noi-doi-v1";
  const DEFAULTS = {
    pin: "1234",
    pinChanged: false,
    childName: "Bé An",
    dailyLimitMin: 10,
    preferParentVoice: true,
    sessions: {}, /* { 'YYYY-MM-DD': { ms, words: { id: count } } } */
    todayHeard: []
  };

  function jstDate(d) {
    const dt = d ? new Date(d) : new Date();
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(dt);
    const g = {};
    parts.forEach(function (p) { g[p.type] = p.value; });
    return g.year + "-" + g.month + "-" + g.day;
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return Object.assign({}, DEFAULTS, { sessions: {} });
      const s = JSON.parse(raw);
      return Object.assign({}, DEFAULTS, s, { sessions: s.sessions || {} });
    } catch (e) {
      return Object.assign({}, DEFAULTS, { sessions: {} });
    }
  }

  function save(s) {
    localStorage.setItem(KEY, JSON.stringify(s));
  }

  function todayRec(s) {
    const d = jstDate();
    if (!s.sessions[d]) s.sessions[d] = { ms: 0, words: {} };
    return s.sessions[d];
  }

  let timer = null;
  let lastTick = 0;
  let running = false;
  const listeners = [];

  function emit() { listeners.forEach(function (fn) { try { fn(); } catch (e) {} }); }

  function addMs(ms) {
    if (ms <= 0) return;
    const s = load();
    const rec = todayRec(s);
    rec.ms += ms;
    save(s);
  }

  function startTimer() {
    if (running) return;
    running = true;
    lastTick = Date.now();
    timer = setInterval(function () {
      if (document.hidden) {
        lastTick = Date.now();
        return;
      }
      const now = Date.now();
      addMs(now - lastTick);
      lastTick = now;
      emit();
    }, 1000);
  }

  function stopTimer() {
    if (!running) return;
    running = false;
    if (timer) clearInterval(timer);
    timer = null;
    if (lastTick) addMs(Date.now() - lastTick);
    lastTick = 0;
    emit();
  }

  w.BNDStore = {
    load: load,
    save: save,
    jstDate: jstDate,
    onChange: function (fn) { listeners.push(fn); },
    startTimer: startTimer,
    stopTimer: stopTimer,
    isRunning: function () { return running; },
    todayMs: function () { return todayRec(load()).ms; },
    todayMin: function () { return todayRec(load()).ms / 60000; },
    limitMin: function () { return load().dailyLimitMin || 10; },
    remainingMs: function () {
      const s = load();
      const rec = todayRec(s);
      const cap = ((s.dailyLimitMin || 10) + (rec.bonusMin || 0)) * 60000;
      return Math.max(0, cap - rec.ms);
    },
    isOver: function () { return this.remainingMs() <= 0; },
    addBonus: function (n) {
      const s = load();
      const rec = todayRec(s);
      rec.bonusMin = (rec.bonusMin || 0) + n;
      save(s);
      emit();
    },
    todayCapMin: function () {
      const s = load();
      return (s.dailyLimitMin || 10) + (todayRec(s).bonusMin || 0);
    },
    setLimit: function (n) {
      const s = load();
      s.dailyLimitMin = Math.max(5, Math.min(30, n));
      save(s);
      emit();
    },
    hearWord: function (id) {
      const s = load();
      const rec = todayRec(s);
      rec.words[id] = (rec.words[id] || 0) + 1;
      save(s);
    },
    todayWords: function () {
      return todayRec(load()).words;
    },
    week: function () {
      const s = load();
      const out = [];
      const now = new Date();
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now.getTime() - i * 86400000);
        const key = jstDate(d);
        const rec = s.sessions[key] || { ms: 0, words: {} };
        out.push({ date: key, ms: rec.ms, words: rec.words });
      }
      return out;
    },
    weekMin: function () {
      return this.week().reduce(function (a, d) { return a + d.ms; }, 0) / 60000;
    },
    childName: function () { return load().childName || "Bé An"; },
    setChildName: function (n) {
      const s = load();
      s.childName = (n || "Bé An").trim() || "Bé An";
      save(s);
    },
    pin: function () { return load().pin || "1234"; },
    pinIsDefault: function () { return !load().pinChanged; },
    setPin: function (p) {
      const s = load();
      s.pin = String(p);
      s.pinChanged = true;
      save(s);
    },
    preferParent: function () { return load().preferParentVoice !== false; },
    setPreferParent: function (v) {
      const s = load();
      s.preferParentVoice = !!v;
      save(s);
    }
  };
})(window);
