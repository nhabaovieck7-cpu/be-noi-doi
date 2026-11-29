/* IndexedDB for optional parent recordings */
(function (w) {
  const DB_NAME = "be-noi-doi";
  const STORE = "recordings";
  let openP;

  function open() {
    if (openP) return openP;
    openP = new Promise(function (resolve, reject) {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function () {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE, { keyPath: "key" });
        }
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
    return openP;
  }

  function keyOf(wordId, lang) { return wordId + ":" + lang; }

  w.BNDDB = {
    keyOf: keyOf,
    async get(wordId, lang) {
      const db = await open();
      return new Promise(function (resolve, reject) {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).get(keyOf(wordId, lang));
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { reject(req.error); };
      });
    },
    async put(rec) {
      const db = await open();
      return new Promise(function (resolve, reject) {
        const tx = db.transaction(STORE, "readwrite");
        tx.objectStore(STORE).put(rec);
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    },
    async remove(wordId, lang) {
      const db = await open();
      return new Promise(function (resolve, reject) {
        const tx = db.transaction(STORE, "readwrite");
        tx.objectStore(STORE).delete(keyOf(wordId, lang));
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    },
    async all() {
      const db = await open();
      return new Promise(function (resolve, reject) {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).getAll();
        req.onsuccess = function () { resolve(req.result || []); };
        req.onerror = function () { reject(req.error); };
      });
    },
    async has(wordId, lang) {
      const r = await this.get(wordId, lang);
      return !!r;
    }
  };
})(window);
