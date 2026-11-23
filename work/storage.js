// 工作版專用儲存層：保留私人版 shared/storage.js 的原有行為。
// 共用儲存模組：私人版與工作版都用這一份。
// 原則：資料正本是 iCloud 資料夾裡的 JSON（原型/data/*.json），瀏覽器 localStorage 只是快取。
// 第一次要按「連結資料夾」選 原型/data，授權會記在 IndexedDB，之後開啟只要按一下「重新連結」（瀏覽器規定每次工作階段要使用者點一下）。
// 兩個版本在 file:// 下共用同一個 origin，所以資料夾只要連結一次，兩邊都能用。
// Safari 沒有這個 API，退回「匯出／匯入 JSON」。

const VaultStore = (() => {
  const DB = 'workbench-vault', STORE = 'handles', KEY = 'dir';
  const supported = 'showDirectoryPicker' in window && !!window.indexedDB;
  let dir = null, cfg = null, timer = null, baseline = null, dirty = false, revision = 0, writing = null, status = { state: 'none', note: '' };

  const idb = () => new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  const getHandle = async () => { const db = await idb(); return new Promise((res, rej) => { const t = db.transaction(STORE, 'readonly').objectStore(STORE).get(KEY); t.onsuccess = () => res(t.result || null); t.onerror = () => rej(t.error); }); };
  const setHandle = async h => { const db = await idb(); return new Promise((res, rej) => { const t = db.transaction(STORE, 'readwrite').objectStore(STORE); const q = h ? t.put(h, KEY) : t.delete(KEY); q.onsuccess = () => res(); q.onerror = () => rej(q.error); }); };
  const clock = () => new Date().toTimeString().slice(0, 5);

  async function permission(h, ask) {
    if ((await h.queryPermission({ mode: 'readwrite' })) === 'granted') return true;
    if (!ask) return false;
    return (await h.requestPermission({ mode: 'readwrite' })) === 'granted';
  }
  const valid = data => cfg.validate ? cfg.validate(data) : data;
  async function diskText() {
    try { return await (await (await dir.getFileHandle(cfg.filename)).getFile()).text(); }
    catch (e) { if (e.name === 'NotFoundError') return null; throw e; }
  }
  async function readFile() {
    const text = await diskText();
    if (text === null) { baseline = null; return null; }
    if (!text.trim()) throw Error('資料檔是空白，已保留原檔，請從備份恢復');
    const data = valid(JSON.parse(text)); baseline = text; return data;
  }
  async function put(name, text) {
    const fh = await dir.getFileHandle(name, { create: true });
    const w = await fh.createWritable();
    try { await w.write(text); await w.close(); }
    catch (e) { try { await w.abort(); } catch {} throw e; }
  }
  async function writeFile(data) {
    const text = JSON.stringify(valid(data), null, 2), before = await diskText();
    if (before !== baseline) throw Error('資料夾有其他修改，已停止覆寫。請先匯出此頁資料，再重新開啟比對');
    if (before !== null) await put(cfg.filename.replace(/\.json$/, '') + '.backup.json', before);
    if (await diskText() !== baseline) throw Error('備份期間資料又有變更，已停止覆寫');
    await put(cfg.filename, text); baseline = text;
  }

  // 啟動：有授權就讀檔；檔案不存在就用目前的瀏覽器資料建立
  async function boot(ask) {
    if (!supported) return setStatus('unsupported');
    if (dirty || writing) return setStatus('error', '此頁仍有未存入資料夾的內容；請先匯出備份，再重新開啟');
    try {
      dir = dir || await getHandle();
      if (!dir) return setStatus('none');
      if (!(await permission(dir, ask))) return setStatus('need-permission');
      const data = await readFile();
      if (data) { cfg.set(data); setStatus('ready', '已從資料夾讀取'); }
      else { if (cfg.canInitialize && !cfg.canInitialize()) throw Error('原瀏覽器資料無法讀取，請先匯入有效備份；不建立示例資料檔'); await writeFile(cfg.get()); setStatus('ready', '已建立 ' + cfg.filename); }
    } catch (e) { console.error(e); setStatus('error', e.message); }
  }
  async function connect() {
    if (dirty || writing) return setStatus('error', '請先匯出此頁未存內容，再重新開啟並連結資料夾');
    try {
      dir = await showDirectoryPicker({ id: 'workbench-data', mode: 'readwrite' });
      await setHandle(dir); await boot(true);
    } catch (e) { if (e.name !== 'AbortError') { console.error(e); setStatus('error', e.message); } }
  }
  async function disconnect() { if (dirty || writing) { alert('尚有未存入資料夾的內容，請先匯出備份。'); return; } dir = null; await setHandle(null); setStatus('none'); }

  // Serialize writes. A newer edit remains dirty until its own write completes.
  function save() {
    if (!dir) return;
    dirty = true; revision++;
    if (status.state !== 'ready') return;
    clearTimeout(timer); timer = setTimeout(flush, 300);
  }
  async function flush() {
    if (writing) return writing;
    if (!dirty || status.state !== 'ready') return;
    writing = (async () => {
      while (dirty && status.state === 'ready') {
        const rev = revision;
        try {
          const snapshot = JSON.parse(JSON.stringify(cfg.get()));
          await writeFile(snapshot);
          if (rev === revision) dirty = false;
          setStatus('ready', dirty ? '尚有修改待儲存' : '已儲存 ' + clock());
        } catch (e) { console.error(e); setStatus('error', '寫入未完成：' + e.message); }
      }
    })();
    try { await writing; } finally { writing = null; }
  }
  async function pullIfChanged() {
    if (status.state !== 'ready' || dirty || writing || document.querySelector('dialog[open]')) return;
    try {
      const text = await diskText();
      if (text === baseline) return;
      if (text === null || !text.trim()) throw Error('外部資料被移除或清空；此頁資料已保留');
      const data = valid(JSON.parse(text));
      if (dirty || writing || document.querySelector('dialog[open]')) return;
      cfg.set(data); baseline = text; setStatus('ready', '已讀取外部修改 ' + clock());
    } catch (e) { console.error(e); setStatus('error', '未載入外部修改：' + e.message); }
  }

  // 讀同一個資料夾裡的其他 JSON（例如好夥伴寫的 inbox.json）；還沒連結或檔案不存在就回傳 null
  async function readJson(filename) {
    // 只看有沒有資料夾，不看狀態文字：剛連上時 app 會立刻來讀，那時狀態還沒切到 ready
    if (!dir) return null;
    try { const f = await (await dir.getFileHandle(filename)).getFile(); const text = await f.text(); return text.trim() ? JSON.parse(text) : null; }
    catch (e) { if (e.name !== 'NotFoundError') console.error(e); return null; }
  }

  // 備援：匯出／匯入 JSON 檔
  function exportJson() {
    const blob = new Blob([JSON.stringify(cfg.get(), null, 2)], { type: 'application/json' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: cfg.filename.replace('.json', '') + '-' + new Date().toISOString().slice(0, 10) + '.json' });
    a.click(); URL.revokeObjectURL(a.href);
  }
  function importJson() {
    const input = Object.assign(document.createElement('input'), { type: 'file', accept: 'application/json,.json' });
    input.onchange = async () => {
      const f = input.files[0]; if (!f) return;
      try {
        if (dirty || writing) throw Error('此頁尚有未完成存檔，請先匯出備份再處理');
        const data = valid(JSON.parse(await f.text()));
        if (!confirm('用「' + f.name + '」取代目前所有資料？')) return;
        const previous = JSON.stringify(cfg.get());
        localStorage.setItem('workbench-before-import:' + cfg.filename, previous);
        if (dir && status.state === 'ready') await put(cfg.filename.replace(/\.json$/, '') + '.before-import-' + Date.now() + '.json', previous);
        cfg.set(data); cfg.afterImport?.(); save();
        setStatus(status.state, '已匯入；原資料已備份' + (dir ? '，等待存入資料夾' : '於此瀏覽器'));
      }
      catch (e) { alert('讀不懂這個檔案：' + e.message); }
    };
    input.click();
  }

  // 狀態列：顯示目前資料在哪、提供對應的按鈕
  function setStatus(state, note = '') {
    status = { state, note };
    if (!cfg?.el) return;
    const btn = (act, text, cls = '') => `<button type="button" data-store="${act}" class="${cls}">${text}</button>`;
    const text = {
      unsupported: '資料只在此瀏覽器（此瀏覽器不支援連結資料夾）',
      none: '資料只在此瀏覽器',
      'need-permission': '資料夾待授權',
      ready: `已連結「${dir?.name || ''}」${note ? ' · ' + note : ''}`,
      error: '資料夾錯誤' + (note ? '：' + note : ''),
    }[state];
    const actions = {
      unsupported: btn('export', '匯出') + btn('import', '匯入'),
      none: btn('connect', '連結 iCloud 資料夾', 'hi') + btn('export', '匯出') + btn('import', '匯入'),
      'need-permission': btn('reconnect', '重新連結', 'hi') + btn('export', '匯出'),
      ready: btn('export', '匯出') + btn('import', '匯入') + btn('disconnect', '中斷'),
      error: btn('reconnect', '重試', 'hi') + btn('connect', '換資料夾') + btn('export', '匯出'),
    }[state];
    cfg.el.className = 'local store-' + state;
    cfg.el.innerHTML = `<span class="store-text">● ${text}</span>${actions}`;
  }

  // app 端只要呼叫這一個：el 是狀態列容器、filename 是檔名、get/set 是取得與覆寫 state 的函式
  function attach(options) {
    cfg = options;
    cfg.el.addEventListener('click', e => {
      const act = e.target.closest('[data-store]')?.dataset.store; if (!act) return;
      ({ connect, reconnect: () => boot(true), disconnect, export: exportJson, import: importJson })[act]();
    });
    window.addEventListener('beforeunload', e => { if (dirty || writing) { e.preventDefault(); e.returnValue = ''; } });
    window.addEventListener('focus', pullIfChanged);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) pullIfChanged(); else flush(); });
    boot(false);
  }

  return { attach, save, readJson, supported, get status() { return status; } };
})();
