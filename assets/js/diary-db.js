/**
 * Dil Ka Doctor® — Guest Mode Local Health Diary Database (IndexedDB)
 * Keeps all personal Guest Mode measurements strictly on-device.
 * Architecturally isolated from future authenticated Patient Mode / OPD records.
 */
(function (global) {
  'use strict';

  const DB_NAME = 'dil_ka_doctor_guest_db';
  const DB_VERSION = 1;
  const STORES = ['bp', 'sugar', 'hba1c', 'weight', 'pulse', 'medicines', 'meta'];

  let _dbPromise = null;

  function openDb() {
    if (_dbPromise) return _dbPromise;
    _dbPromise = new Promise((resolve, reject) => {
      if (!global.indexedDB) {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = global.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        STORES.forEach((s) => {
          if (!db.objectStoreNames.contains(s)) {
            db.createObjectStore(s, { keyPath: 'id' });
          }
        });
      };
      req.onsuccess = (e) => {
        const db = e.target.result;
        migrateLegacyLocalStorage(db).catch(() => {}).finally(() => resolve(db));
      };
      req.onerror = () => reject(req.error);
    });
    return _dbPromise;
  }

  function uid(prefix) {
    return (prefix || 'r') + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function txPromise(db, storeName, mode, fn) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, mode);
      const st = tx.objectStore(storeName);
      const req = fn(st);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function getAll(storeName) {
    const db = await openDb();
    const rows = await txPromise(db, storeName, 'readonly', (st) => st.getAll());
    return (rows || []).sort((a, b) => {
      const ta = String(a.date || '') + 'T' + String(a.time || '00:00');
      const tb = String(b.date || '') + 'T' + String(b.time || '00:00');
      return tb.localeCompare(ta);
    });
  }

  async function put(storeName, record) {
    const db = await openDb();
    const rec = Object.assign({ id: uid(storeName), updatedAt: new Date().toISOString() }, record);
    await txPromise(db, storeName, 'readwrite', (st) => st.put(rec));
    return rec;
  }

  async function remove(storeName, id) {
    const db = await openDb();
    await txPromise(db, storeName, 'readwrite', (st) => st.delete(id));
    return true;
  }

  async function getMeta(key) {
    const db = await openDb();
    const r = await txPromise(db, 'meta', 'readonly', (st) => st.get(key));
    return r ? r.value : null;
  }

  async function setMeta(key, value) {
    const db = await openDb();
    await txPromise(db, 'meta', 'readwrite', (st) => st.put({ id: key, value: value }));
  }

  async function clearAll() {
    const db = await openDb();
    for (const s of STORES) {
      await txPromise(db, s, 'readwrite', (st) => st.clear());
    }
    return true;
  }

  // Non-destructive one-time migration of legacy localStorage readings
  async function migrateLegacyLocalStorage(db) {
    try {
      const done = await txPromise(db, 'meta', 'readonly', (st) => st.get('legacy_migrated_v1'));
      if (done && done.value) return;

      const raw = global.localStorage.getItem('dk_tracker_logs_v1');
      if (raw) {
        const logs = JSON.parse(raw);
        if (Array.isArray(logs)) {
          for (const item of logs) {
            const dt = item.ts ? new Date(item.ts) : new Date();
            const date = dt.toISOString().slice(0, 10);
            const time = dt.toTimeString().slice(0, 5);
            const period = classifyPeriod(time);
            if (item.sys && item.dia) {
              await txPromise(db, 'bp', 'readwrite', (st) => st.put({
                id: 'leg_bp_' + (item.id || uid('bp')),
                date: date,
                time: time,
                period: period,
                sys: Number(item.sys),
                dia: Number(item.dia),
                pulse: item.pulse ? Number(item.pulse) : null,
                note: item.note || ''
              }));
            }
            if (item.sugar) {
              await txPromise(db, 'sugar', 'readwrite', (st) => st.put({
                id: 'leg_sg_' + (item.id || uid('sg')),
                date: date,
                time: time,
                type: item.sugarType || 'random',
                value: Number(item.sugar),
                unit: 'mg/dL',
                note: item.note || ''
              }));
            }
          }
        }
      }
      await txPromise(db, 'meta', 'readwrite', (st) => st.put({ id: 'legacy_migrated_v1', value: true }));
    } catch (e) {}
  }

  // 12:00 AM–11:59 AM => morning; 12:00 PM–11:59 PM => evening
  function classifyPeriod(timeStr) {
    if (!timeStr || typeof timeStr !== 'string' || !timeStr.includes(':')) return '';
    const hr = parseInt(timeStr.split(':')[0], 10);
    if (isNaN(hr)) return '';
    return hr < 12 ? 'morning' : 'evening';
  }

  async function exportBackup() {
    const out = {
      app: 'Dil Ka Doctor®',
      mode: 'guest',
      exportedAt: new Date().toISOString(),
      version: 1,
      data: {}
    };
    for (const s of STORES) {
      if (s === 'meta') continue;
      out.data[s] = await getAll(s);
    }
    return out;
  }

  async function importBackup(jsonObj) {
    if (!jsonObj || !jsonObj.data || typeof jsonObj.data !== 'object') {
      throw new Error('Invalid backup file');
    }
    const db = await openDb();
    for (const s of STORES) {
      if (s === 'meta') continue;
      const rows = jsonObj.data[s];
      if (!Array.isArray(rows)) continue;
      for (const r of rows) {
        if (r && r.id) {
          await txPromise(db, s, 'readwrite', (st) => st.put(r));
        }
      }
    }
    return true;
  }

  global.DKD_DIARY_DB = {
    openDb,
    uid,
    getAll,
    put,
    remove,
    getMeta,
    setMeta,
    clearAll,
    classifyPeriod,
    exportBackup,
    importBackup
  };
})(window);
