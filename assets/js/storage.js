/**
 * Dil Ka Doctor® 2.0 — Safe Local Storage Wrapper
 * Preserves all legacy dk_* keys and provides full deletion controls for privacy.
 */
(function (global) {
  'use strict';

  const PREFS_KEY = 'dk_light_prefs';
  const ONBOARD_KEY = 'dk_v2_onboarded';
  const MED_REMINDERS_KEY = 'dk_v2_med_reminders_v1';
  const FOLLOWUP_NOTES_KEY = 'dk_v2_followup_notes_v1';
  const FOLLOWUP_CHK_KEY = 'dk_v2_followup_chk_v1';
  const BOOKING_REQS_KEY = 'dk_v2_booking_reqs_v1';

  const KNOWN_KEYS = [
    PREFS_KEY,
    'dkhub', 'dkb', 'dkcare', 'dkhc',
    'dk_book_last_page', 'dk_book_visited',
    'dk_hf_last_page', 'dk_hf_visited', 'dk_hf_base_weight_v1', 'dk_hf_weights_v1', 'dk_hf_opd_chk_v1',
    'dk_bp_last_page', 'dk_bp_visited', 'dk_bp_checks_v1', 'dk_bp_measure_v1', 'dk_bp_opd_v1',
    'dk_ptca_date',
    'dk_risk_check_last_v1',
    'dk_tracker_logs_v1', 'dk_tracker_meds_v1',
    ONBOARD_KEY,
    MED_REMINDERS_KEY,
    FOLLOWUP_NOTES_KEY,
    FOLLOWUP_CHK_KEY,
    BOOKING_REQS_KEY
  ];

  function safeGet(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      if (raw === null || raw === undefined) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function safeRemove(key) {
    try {
      global.localStorage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  }

  function getPrefs() {
    const p = safeGet(PREFS_KEY, null);
    if (p && typeof p === 'object') {
      return {
        lang: p.lang === 'en' ? 'en' : 'hi',
        aPlus: Boolean(p.aPlus)
      };
    }
    return { lang: 'hi', aPlus: false };
  }

  function savePrefs(patch) {
    const cur = getPrefs();
    const next = Object.assign({}, cur, patch);
    safeSet(PREFS_KEY, next);
    return next;
  }

  function deleteAllLocalData() {
    try {
      const keysToRemove = new Set(KNOWN_KEYS);
      for (let i = 0; i < global.localStorage.length; i++) {
        const k = global.localStorage.key(i);
        if (k && k.startsWith('dk')) keysToRemove.add(k);
      }
      keysToRemove.forEach((k) => global.localStorage.removeItem(k));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getStorageSummary() {
    let count = 0;
    try {
      for (let i = 0; i < global.localStorage.length; i++) {
        const k = global.localStorage.key(i);
        if (k && k.startsWith('dk')) count++;
      }
    } catch (e) {}
    return count;
  }

  global.DKD_STORAGE = {
    KEYS: {
      PREFS: PREFS_KEY,
      ONBOARD: ONBOARD_KEY,
      MED_REMINDERS: MED_REMINDERS_KEY,
      FOLLOWUP_NOTES: FOLLOWUP_NOTES_KEY,
      FOLLOWUP_CHK: FOLLOWUP_CHK_KEY,
      BOOKING_REQS: BOOKING_REQS_KEY,
      TRACKER_LOGS: 'dk_tracker_logs_v1',
      TRACKER_MEDS: 'dk_tracker_meds_v1'
    },
    get: safeGet,
    set: safeSet,
    remove: safeRemove,
    getPrefs: getPrefs,
    savePrefs: savePrefs,
    deleteAllLocalData: deleteAllLocalData,
    getStorageSummary: getStorageSummary
  };
})(window);
