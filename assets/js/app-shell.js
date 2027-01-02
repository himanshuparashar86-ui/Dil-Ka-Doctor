/**
 * Dil Ka Doctor® — App Shell (V1 Guest Mode)
 * Enforces strict single-language mode (no parallel Hindi+English),
 * renders the 5 locked bottom nav tabs, header, offline/update banners, and modals.
 */
(function (global) {
  'use strict';

  const cfg = global.DKD_CONFIG;
  const PREFS_KEY = 'dk_light_prefs';

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function readPrefs() {
    try {
      const p = JSON.parse(global.localStorage.getItem(PREFS_KEY) || '{}');
      return { lang: p.lang === 'en' ? 'en' : 'hi', aPlus: Boolean(p.aPlus) };
    } catch (e) {
      return { lang: 'hi', aPlus: false };
    }
  }

  function writePrefs(patch) {
    const next = Object.assign({}, readPrefs(), patch);
    try { global.localStorage.setItem(PREFS_KEY, JSON.stringify(next)); } catch (e) {}
    return next;
  }

  function resolveInitialLang() {
    try {
      const q = new URLSearchParams(global.location.search).get('lang');
      if (q === 'en' || q === 'hi') {
        writePrefs({ lang: q });
        return q;
      }
    } catch (e) {}
    return readPrefs().lang;
  }

  let currentLang = resolveInitialLang();
  let aPlus = readPrefs().aPlus;
  const langListeners = [];

  function applyAPlus() {
    document.body.classList.toggle('a-plus', aPlus);
    const btn = document.getElementById('dkdAPlusBtn');
    if (btn) btn.setAttribute('aria-pressed', String(aPlus));
  }

  function setLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'hi';
    writePrefs({ lang: currentLang });
    document.documentElement.lang = currentLang;
    try {
      const u = new URL(global.location.href);
      u.searchParams.set('lang', currentLang);
      global.history.replaceState({}, '', u.toString());
    } catch (e) {}
    updateShellLanguage();
    langListeners.forEach((fn) => { try { fn(currentLang); } catch (e) {} });
  }

  function toggleLang() {
    setLang(currentLang === 'hi' ? 'en' : 'hi');
  }

  function toggleAPlus() {
    aPlus = !aPlus;
    writePrefs({ aPlus: aPlus });
    applyAPlus();
    showToast(currentLang === 'hi'
      ? (aPlus ? 'बड़ा टेक्स्ट चालू किया गया' : 'सामान्य टेक्स्ट आकार')
      : (aPlus ? 'Larger text enabled' : 'Standard text size'));
  }

  function onLangChange(fn) {
    langListeners.push(fn);
  }

  function showToast(msg) {
    let el = document.getElementById('dkdToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'dkdToast';
      el.className = 'dkd-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function navItems() {
    const hi = currentLang === 'hi';
    return [
      {
        id: 'home', href: './index.html?lang=' + currentLang,
        label: hi ? 'होम' : 'Home',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V10"/></svg>'
      },
      {
        id: 'lifestyle', href: './lifestyle.html?lang=' + currentLang,
        label: hi ? 'दिल और जीवनशैली' : 'Heart & Lifestyle',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>'
      },
      {
        id: 'know', href: './know-heart.html?lang=' + currentLang,
        label: hi ? 'दिल को जानें' : 'Know Your Heart',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.5-9.2-8.7C.9 8.7 2.8 5 6.4 5c2 0 3.5 1 4.4 2.4h2.4C14.1 6 15.6 5 17.6 5c3.6 0 5.5 3.7 3.6 7.3C19 16.5 12 21 12 21z"/><path d="M7.5 12h2l1.2-2.2 2 4.4 1.3-2.2H16"/></svg>'
      },
      {
        id: 'diary', href: './diary.html?lang=' + currentLang,
        label: hi ? 'स्वास्थ्य डायरी' : 'My Health Diary',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/></svg>'
      },
      {
        id: 'contact', href: './contact.html?lang=' + currentLang,
        label: hi ? 'डॉक्टर से संपर्क' : 'Contact Doctor',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>'
      }
    ];
  }

  function openSecondaryMenu() {
    const hi = currentLang === 'hi';
    let m = document.getElementById('dkdSecMenu');
    if (m) m.remove();
    m = document.createElement('div');
    m.id = 'dkdSecMenu';
    m.className = 'dkd-modal-backdrop open';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.innerHTML = `
      <div class="dkd-modal" style="max-width:440px;">
        <div class="dkd-modal-head">
          <h2>${hi ? 'दिल का डॉक्टर® — मेन्यू' : 'Dil Ka Doctor® — Menu'}</h2>
          <button class="dkd-modal-close" type="button" aria-label="Close">×</button>
        </div>
        <div class="dkd-modal-body" style="display:flex;flex-direction:column;gap:8px;">
          <button class="dkd-row-link" id="smLang" type="button" style="width:100%;text-align:left;cursor:pointer;">
            <div class="dkd-row-ico ico-lavender">🌐</div>
            <div class="dkd-row-body"><div class="dkd-row-title">${hi ? 'भाषा बदलें (English)' : 'Switch Language (हिन्दी)'}</div></div>
          </button>
          <button class="dkd-row-link" id="smAPlus" type="button" style="width:100%;text-align:left;cursor:pointer;">
            <div class="dkd-row-ico ico-sage">Aa</div>
            <div class="dkd-row-body"><div class="dkd-row-title">${hi ? (aPlus ? 'सामान्य टेक्स्ट आकार' : 'बड़ा टेक्स्ट आकार (A+)') : (aPlus ? 'Standard Text Size' : 'Larger Text Size (A+)')}</div></div>
          </button>
          <button class="dkd-row-link" id="smShare" type="button" style="width:100%;text-align:left;cursor:pointer;">
            <div class="dkd-row-ico ico-blush">📤</div>
            <div class="dkd-row-body"><div class="dkd-row-title">${hi ? 'ऐप शेयर करें' : 'Share App'}</div><div class="dkd-row-sub">${hi ? 'WhatsApp, SMS या लिंक कॉपी करें' : 'WhatsApp, SMS, email or copy link'}</div></div>
          </button>
          <a class="dkd-row-link" href="${cfg.googleReviewUrl}" target="_blank" rel="noopener noreferrer">
            <div class="dkd-row-ico ico-sage">⭐</div>
            <div class="dkd-row-body"><div class="dkd-row-title">${hi ? 'Google पर रेट करें' : 'Rate Us on Google'}</div><div class="dkd-row-sub">Gajraj Hospital, managed by Syros Healthcare.</div></div>
          </a>
          <a class="dkd-row-link" href="./check.html?lang=${currentLang}">
            <div class="dkd-row-ico ico-blush">🩺</div>
            <div class="dkd-row-body"><div class="dkd-row-title">${hi ? 'दिल के स्वास्थ्य की जाँच' : 'Check Your Heart Health'}</div><div class="dkd-row-sub">${hi ? 'मूल 3-स्टेप लक्षण और जोखिम जाँच' : 'Original 3-step risk & OPD checklist'}</div></div>
          </a>
          <a class="dkd-row-link" href="./tracker.html?lang=${currentLang}">
            <div class="dkd-row-ico ico-sage">📊</div>
            <div class="dkd-row-body"><div class="dkd-row-title">${hi ? 'पुराना दैनिक ट्रैकर (CSV)' : 'Classic Daily Tracker (CSV)'}</div><div class="dkd-row-sub">${hi ? '7-दिन स्ट्रिप और CSV एक्सपोर्ट' : '7-day strip & CSV export'}</div></div>
          </a>
          <a class="dkd-row-link" href="./install.html?lang=${currentLang}">
            <div class="dkd-row-ico ico-lavender">📲</div>
            <div class="dkd-row-body"><div class="dkd-row-title">${hi ? 'ऐप इंस्टॉल गाइड' : 'Install App Guide'}</div></div>
          </a>
          <a class="dkd-row-link" href="./qr.html?lang=${currentLang}">
            <div class="dkd-row-ico ico-blush">🖨️</div>
            <div class="dkd-row-body"><div class="dkd-row-title">${hi ? 'क्लिनिक QR पोस्टर' : 'Clinic QR Posters'}</div></div>
          </a>
        </div>
      </div>
    `;
    document.body.appendChild(m);
    const close = () => m.remove();
    m.querySelector('.dkd-modal-close').onclick = close;
    m.onclick = (e) => { if (e.target === m) close(); };
    m.querySelector('#smLang').onclick = () => { close(); toggleLang(); };
    m.querySelector('#smAPlus').onclick = () => { close(); toggleAPlus(); };
    m.querySelector('#smShare').onclick = () => {
      const msg = cfg.shareMessage(currentLang);
      close();
      if (navigator.share) {
        navigator.share({ title: cfg.appName, text: msg, url: cfg.liveUrl }).catch(() => {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).then(() => showToast(hi ? 'लिंक कॉपी किया गया!' : 'Link copied!')).catch(() => {});
      } else {
        global.open(cfg.buildWhatsAppUrl(msg, false), '_blank', 'noopener,noreferrer');
      }
    };
  }

  function renderHeader(opts) {
    const hi = currentLang === 'hi';
    const header = document.createElement('header');
    header.className = 'dkd-header';
    const leftBtn = opts.showBack
      ? `<a class="dkd-back-btn" href="${escapeHtml(opts.backHref || './index.html?lang=' + currentLang)}" aria-label="${hi ? 'वापस जाएँ' : 'Go back'}">←</a>`
      : `<button class="dkd-icon-btn" id="dkdMenuBtn" type="button" aria-label="${hi ? 'मेन्यू खोलें' : 'Open menu'}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>`;
    header.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
        ${leftBtn}
        <a class="dkd-brand" href="./index.html?lang=${currentLang}">
          <div class="dkd-brand-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 21s-7.2-4.6-9.5-8.9C.7 8.9 2.4 5 6 5c2.1 0 3.7 1.1 4.6 2.6h2.8C14.3 6.1 15.9 5 18 5c3.6 0 5.3 3.9 3.5 7.1C19 16.4 12 21 12 21z" fill="rgba(255,255,255,0.22)"/>
              <path d="M6.5 12h2.2l1.3-2.5 2.2 5 1.3-2.5h4"/>
            </svg>
          </div>
          <div class="dkd-brand-copy">
            <div class="dkd-brand-title" id="dkdHeaderTitle">${hi ? cfg.appNameHi : 'Dil Ka Doctor'}</div>
            <div class="dkd-brand-sub" id="dkdGuestSub">${hi ? 'हृदय स्वास्थ्य साथी' : 'Heart Health Companion'}</div>
          </div>
        </a>
      </div>
      <div class="dkd-header-actions">
        <span class="dkd-guest-chip" id="dkdGuestChip">${hi ? 'अतिथि' : 'Guest'}</span>
        <button class="dkd-pill-btn" id="dkdLangBtn" type="button" aria-label="${hi ? 'अंग्रेज़ी में बदलें' : 'Switch to Hindi'}">${hi ? 'EN' : 'हिं'}</button>
        <button class="dkd-pill-btn" id="dkdAPlusBtn" type="button" aria-pressed="${aPlus}" aria-label="${hi ? 'बड़ा टेक्स्ट' : 'Larger text'}">A+</button>
      </div>
    `;
    return header;
  }

  function renderBanners() {
    const hi = currentLang === 'hi';
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="dkd-banner dkd-banner-offline" id="dkdOfflineBar" role="status">
        <span id="dkdOfflineTxt">${hi ? 'आप ऑफ़लाइन हैं — शिक्षा सामग्री और आपकी डायरी उपलब्ध हैं।' : 'You are offline — education and your local diary remain available.'}</span>
      </div>
      <div class="dkd-banner dkd-banner-update" id="dkdUpdateBar" role="status" aria-live="polite">
        <span id="dkdUpdateTxt">${hi ? 'नया अपडेट उपलब्ध है।' : 'A new update is available.'}</span>
        <button class="dkd-banner-btn" id="dkdUpdateBtn" type="button">${hi ? 'अपडेट करें' : 'Reload'}</button>
      </div>
    `;
    return wrap;
  }

  function renderBottomNav(activeTab) {
    const nav = document.createElement('nav');
    nav.className = 'dkd-bottom-nav';
    nav.id = 'dkdBottomNav';
    nav.setAttribute('aria-label', currentLang === 'hi' ? 'मुख्य नेविगेशन' : 'Main navigation');
    nav.innerHTML = `<div class="dkd-bottom-nav-inner">${navItems().map((item) => `
      <a class="dkd-nav-item ${item.id === activeTab ? 'active' : ''}" href="${item.href}" data-tab="${item.id}" ${item.id === activeTab ? 'aria-current="page"' : ''}>
        ${item.icon}
        <span>${escapeHtml(item.label)}</span>
      </a>
    `).join('')}</div>`;
    return nav;
  }

  function updateShellLanguage() {
    const hi = currentLang === 'hi';
    const t = document.getElementById('dkdHeaderTitle');
    if (t) t.textContent = hi ? cfg.appNameHi : 'Dil Ka Doctor';
    const sub = document.getElementById('dkdGuestSub');
    if (sub) sub.textContent = hi ? 'हृदय स्वास्थ्य साथी' : 'Heart Health Companion';
    const chip = document.getElementById('dkdGuestChip');
    if (chip) chip.textContent = hi ? 'अतिथि' : 'Guest';
    const lb = document.getElementById('dkdLangBtn');
    if (lb) lb.textContent = hi ? 'EN' : 'हिं';
    const off = document.getElementById('dkdOfflineTxt');
    if (off) off.textContent = hi ? 'आप ऑफ़लाइन हैं — शिक्षा सामग्री और आपकी डायरी उपलब्ध हैं।' : 'You are offline — education and your local diary remain available.';
    const upd = document.getElementById('dkdUpdateTxt');
    if (upd) upd.textContent = hi ? 'नया अपडेट उपलब्ध है।' : 'A new update is available.';
    const updb = document.getElementById('dkdUpdateBtn');
    if (updb) updb.textContent = hi ? 'अपडेट करें' : 'Reload';

    const nav = document.getElementById('dkdBottomNav');
    if (nav) {
      const items = navItems();
      nav.querySelectorAll('.dkd-nav-item').forEach((a) => {
        const m = items.find((i) => i.id === a.dataset.tab);
        if (m) {
          a.href = m.href;
          a.querySelector('span').textContent = m.label;
        }
      });
    }
  }

  function closeModal(modal) {
    if (modal) modal.classList.remove('open');
  }

  function confirmDialog(opts) {
    const hi = currentLang === 'hi';
    let modal = document.getElementById('dkdConfirmModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'dkdConfirmModal';
      modal.className = 'dkd-modal-backdrop';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      document.body.appendChild(modal);
    }
    modal.innerHTML = `
      <div class="dkd-modal" style="max-width:420px;">
        <div class="dkd-modal-head">
          <h2>${escapeHtml(opts.title || (hi ? 'पुष्टि करें' : 'Confirm'))}</h2>
          <button class="dkd-modal-close" type="button" aria-label="Close">×</button>
        </div>
        <div class="dkd-modal-body">
          <p style="margin:0 0 14px;font-size:0.9rem;">${escapeHtml(opts.message || '')}</p>
          <div class="dkd-btn-row" style="justify-content:flex-end;">
            <button class="dkd-btn dkd-btn-soft dkd-btn-sm" id="dkdCfgCancel" type="button">${escapeHtml(opts.cancelText || (hi ? 'रद्द करें' : 'Cancel'))}</button>
            <button class="dkd-btn dkd-btn-berry dkd-btn-sm" id="dkdCfgOk" type="button">${escapeHtml(opts.confirmText || (hi ? 'हाँ' : 'Confirm'))}</button>
          </div>
        </div>
      </div>
    `;
    modal.querySelector('.dkd-modal-close').onclick = () => closeModal(modal);
    modal.querySelector('#dkdCfgCancel').onclick = () => closeModal(modal);
    modal.querySelector('#dkdCfgOk').onclick = () => {
      closeModal(modal);
      if (typeof opts.onConfirm === 'function') opts.onConfirm();
    };
    modal.classList.add('open');
  }

  let waitingWorker = null;
  function initOfflineAndSW() {
    const bar = document.getElementById('dkdOfflineBar');
    const sync = () => { if (bar) bar.classList.toggle('show', !navigator.onLine); };
    global.addEventListener('online', sync);
    global.addEventListener('offline', sync);
    sync();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        if (reg.waiting) { waitingWorker = reg.waiting; showUpdateBar(); }
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              waitingWorker = nw;
              showUpdateBar();
            }
          });
        });
      }).catch(() => {});
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (global._dkdReloading) return;
        global._dkdReloading = true;
        global.location.reload();
      });
    }
  }

  function showUpdateBar() {
    const bar = document.getElementById('dkdUpdateBar');
    if (bar) bar.classList.add('show');
    const btn = document.getElementById('dkdUpdateBtn');
    if (btn) btn.onclick = () => waitingWorker ? waitingWorker.postMessage({ type: 'SKIP_WAITING' }) : global.location.reload();
  }

  function init(opts) {
    const o = opts || {};
    document.documentElement.lang = currentLang;
    applyAPlus();
    const header = renderHeader({ showBack: o.showBack, backHref: o.backHref });
    const banners = renderBanners();
    document.body.insertBefore(banners, document.body.firstChild);
    document.body.insertBefore(header, document.body.firstChild);
    document.body.appendChild(renderBottomNav(o.activeTab || 'home'));
    document.getElementById('dkdLangBtn').addEventListener('click', toggleLang);
    document.getElementById('dkdAPlusBtn').addEventListener('click', toggleAPlus);
    const menuBtn = document.getElementById('dkdMenuBtn');
    if (menuBtn) menuBtn.addEventListener('click', openSecondaryMenu);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') document.querySelectorAll('.dkd-modal-backdrop.open').forEach(closeModal);
    });
    initOfflineAndSW();
  }

  global.DKD_SHELL = {
    init,
    getLang: () => currentLang,
    setLang,
    toggleLang,
    onLangChange,
    escapeHtml,
    showToast,
    closeModal,
    confirmDialog,
    writePrefs
  };
})(window);
