/**
 * Dil Ka Doctor® 2.0 — Reusable App Shell
 * Renders shared header, 5-tab bottom navigation, offline banner, SW update prompt,
 * global search modal, WhatsApp appointment modal, and toast notifications.
 */
(function (global) {
  'use strict';

  const cfg = global.DKD_CONFIG;
  const store = global.DKD_STORAGE;

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getInitialLang() {
    try {
      const params = new URLSearchParams(global.location.search);
      const q = params.get('lang');
      if (q === 'en' || q === 'hi') {
        store.savePrefs({ lang: q });
        return q;
      }
    } catch (e) {}
    return store.getPrefs().lang;
  }

  let currentLang = getInitialLang();
  let aPlus = store.getPrefs().aPlus;
  const langListeners = [];

  function applyAPlus() {
    document.body.classList.toggle('a-plus', aPlus);
    const btn = document.getElementById('dkdAPlusBtn');
    if (btn) btn.setAttribute('aria-pressed', String(aPlus));
  }

  function setLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'hi';
    store.savePrefs({ lang: currentLang });
    document.documentElement.lang = currentLang;
    try {
      const u = new URL(global.location.href);
      u.searchParams.set('lang', currentLang);
      global.history.replaceState({}, '', u.toString());
    } catch (e) {}
    updateShellLanguage();
    langListeners.forEach((fn) => {
      try { fn(currentLang); } catch (e) {}
    });
  }

  function toggleLang() {
    setLang(currentLang === 'hi' ? 'en' : 'hi');
  }

  function toggleAPlus() {
    aPlus = !aPlus;
    store.savePrefs({ aPlus: aPlus });
    applyAPlus();
    showToast(
      currentLang === 'hi'
        ? (aPlus ? 'बड़ा टेक्स्ट चालू किया गया' : 'सामान्य टेक्स्ट')
        : (aPlus ? 'Larger text enabled' : 'Standard text size')
    );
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
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2600);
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
        id: 'recovery', href: './recovery.html?lang=' + currentLang,
        label: hi ? 'रिकवरी' : 'My Recovery',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.5-9.2-8.7C.9 8.7 2.8 5 6.4 5c2 0 3.5 1 4.4 2.4h2.4C14.1 6 15.6 5 17.6 5c3.6 0 5.5 3.7 3.6 7.3C19 16.5 12 21 12 21z"/><path d="M7.5 12h2l1.2-2.2 2 4.4 1.3-2.2H16"/></svg>'
      },
      {
        id: 'medicines', href: './medicines.html?lang=' + currentLang,
        label: hi ? 'दवाइयाँ' : 'Medicines',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 20.5L3.5 13.5a5 5 0 017.07-7.07l7 7a5 5 0 01-7.07 7.07z"/><path d="M8.5 8.5l7 7"/></svg>'
      },
      {
        id: 'learn', href: './learn.html?lang=' + currentLang,
        label: hi ? 'सीखें' : 'Learn',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>'
      },
      {
        id: 'more', href: './more.html?lang=' + currentLang,
        label: hi ? 'और' : 'More',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="12" r="1.5"/></svg>'
      }
    ];
  }

  function renderHeader(activeOpts) {
    const opts = activeOpts || {};
    const hi = currentLang === 'hi';
    const header = document.createElement('header');
    header.className = 'dkd-header';
    const backHtml = opts.showBack
      ? `<a class="dkd-back-btn" href="${escapeHtml(opts.backHref || './index.html?lang=' + currentLang)}" aria-label="${hi ? 'वापस जाएँ' : 'Go back'}">← <span class="dkd-back-txt">${hi ? 'होम' : 'Home'}</span></a>`
      : '';

    header.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
        ${backHtml}
        <a class="dkd-brand" href="./index.html?lang=${currentLang}" aria-label="${escapeHtml(cfg.appName)}">
          <div class="dkd-brand-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 21s-7.2-4.6-9.5-8.9C.7 8.9 2.4 5 6 5c2.1 0 3.7 1.1 4.6 2.6h2.8C14.3 6.1 15.9 5 18 5c3.6 0 5.3 3.9 3.5 7.1C19 16.4 12 21 12 21z" fill="rgba(255,255,255,0.22)"/>
              <path d="M6.5 12h2.2l1.3-2.5 2.2 5 1.3-2.5h4"/>
            </svg>
          </div>
          <div class="dkd-brand-copy">
            <div class="dkd-brand-title" id="dkdHeaderTitle">${hi ? cfg.appNameHi : 'Dil Ka Doctor'}</div>
            <div class="dkd-brand-sub" id="dkdHeaderSub">${escapeHtml(cfg.doctor.name)}</div>
          </div>
        </a>
      </div>
      <div class="dkd-header-actions">
        <button class="dkd-icon-btn" id="dkdSearchBtn" type="button" aria-label="${hi ? 'खोजें' : 'Search'}" title="${hi ? 'खोजें' : 'Search'}">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        </button>
        <button class="dkd-pill-btn" id="dkdLangBtn" type="button" aria-label="Switch language">${hi ? 'EN' : 'हिं'}</button>
        <button class="dkd-pill-btn" id="dkdAPlusBtn" type="button" aria-pressed="${aPlus}" aria-label="Toggle larger text">A+</button>
      </div>
    `;
    return header;
  }

  function renderBanners() {
    const hi = currentLang === 'hi';
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="dkd-banner dkd-banner-offline" id="dkdOfflineBar" role="status">
        <span id="dkdOfflineTxt">${hi ? 'आप ऑफ़लाइन हैं — सेव की गई शिक्षा सामग्री उपलब्ध है।' : 'You are offline — cached educational content is available.'}</span>
      </div>
      <div class="dkd-banner dkd-banner-update" id="dkdUpdateBar" role="status" aria-live="polite">
        <span id="dkdUpdateTxt">${hi ? 'नया ऐप अपडेट उपलब्ध है।' : 'A new app update is available.'}</span>
        <button class="dkd-banner-btn" id="dkdUpdateBtn" type="button">${hi ? 'अपडेट करें' : 'Update'}</button>
      </div>
    `;
    return wrap;
  }

  function renderBottomNav(activeTab) {
    const nav = document.createElement('nav');
    nav.className = 'dkd-bottom-nav';
    nav.id = 'dkdBottomNav';
    nav.setAttribute('aria-label', 'Main navigation');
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
    const title = document.getElementById('dkdHeaderTitle');
    if (title) title.textContent = hi ? cfg.appNameHi : 'Dil Ka Doctor';
    const langBtn = document.getElementById('dkdLangBtn');
    if (langBtn) langBtn.textContent = hi ? 'EN' : 'हिं';
    const backTxt = document.querySelector('.dkd-back-txt');
    if (backTxt) backTxt.textContent = hi ? 'होम' : 'Home';
    const offlineTxt = document.getElementById('dkdOfflineTxt');
    if (offlineTxt) offlineTxt.textContent = hi ? 'आप ऑफ़लाइन हैं — सेव की गई शिक्षा सामग्री उपलब्ध है।' : 'You are offline — cached educational content is available.';
    const updateTxt = document.getElementById('dkdUpdateTxt');
    if (updateTxt) updateTxt.textContent = hi ? 'नया ऐप अपडेट उपलब्ध है।' : 'A new app update is available.';
    const updateBtn = document.getElementById('dkdUpdateBtn');
    if (updateBtn) updateBtn.textContent = hi ? 'अपडेट करें' : 'Update';

    // Update bottom nav labels and ?lang= links
    const nav = document.getElementById('dkdBottomNav');
    if (nav) {
      const items = navItems();
      nav.querySelectorAll('.dkd-nav-item').forEach((a) => {
        const match = items.find((i) => i.id === a.dataset.tab);
        if (match) {
          a.href = match.href;
          const sp = a.querySelector('span');
          if (sp) sp.textContent = match.label;
        }
      });
    }
    // Update search modal labels if open
    const searchTitle = document.getElementById('dkdSearchTitle');
    if (searchTitle) searchTitle.textContent = hi ? 'ऐप में खोजें' : 'Search Dil Ka Doctor';
    const searchInput = document.getElementById('dkdSearchInput');
    if (searchInput) searchInput.placeholder = hi ? 'बीमारी, दवा, स्टेंट, डाइट, टेस्ट खोजें...' : 'Search disease, stent, medicine, diet, test...';
  }

  /* ================= Global Search Modal ================= */
  function openSearchModal() {
    let modal = document.getElementById('dkdSearchModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'dkdSearchModal';
      modal.className = 'dkd-modal-backdrop';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'dkdSearchTitle');
      modal.innerHTML = `
        <div class="dkd-modal">
          <div class="dkd-modal-head">
            <h2 id="dkdSearchTitle">${currentLang === 'hi' ? 'ऐप में खोजें' : 'Search Dil Ka Doctor'}</h2>
            <button class="dkd-modal-close" type="button" aria-label="Close">×</button>
          </div>
          <div class="dkd-modal-body">
            <input type="search" id="dkdSearchInput" class="dkd-input" placeholder="${currentLang === 'hi' ? 'बीमारी, दवा, स्टेंट, डाइट, टेस्ट खोजें...' : 'Search disease, stent, medicine, diet, test...'}" autocomplete="off" />
            <div id="dkdSearchResults" style="margin-top:12px;"></div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(modal);
      });
      modal.querySelector('.dkd-modal-close').addEventListener('click', () => closeModal(modal));
      modal.querySelector('#dkdSearchInput').addEventListener('input', renderSearchResults);
    }
    modal.classList.add('open');
    renderSearchResults();
    setTimeout(() => modal.querySelector('#dkdSearchInput').focus(), 60);
  }

  function renderSearchResults() {
    const input = document.getElementById('dkdSearchInput');
    const container = document.getElementById('dkdSearchResults');
    if (!container) return;
    const q = (input ? input.value : '').trim().toLowerCase();
    const index = global.DKD_SEARCH_INDEX || [];
    const hi = currentLang === 'hi';

    const matches = q
      ? index.filter((item) => {
          const hay = [item.titleHi, item.titleEn, item.subHi, item.subEn, item.catHi, item.catEn, (item.keywords || '').toString()].join(' ').toLowerCase();
          return hay.includes(q);
        })
      : index.slice(0, 8);

    if (!matches.length) {
      container.innerHTML = `<div class="dkd-empty">${hi ? 'कोई परिणाम नहीं मिला। दूसरा शब्द आज़माएँ (जैसे: stent, BP, diet, eco)।' : 'No results found. Try terms like stent, BP, diet, echo, or aspirin.'}</div>`;
      return;
    }

    container.innerHTML = matches.slice(0, 20).map((item) => `
      <a class="dkd-search-result" href="${escapeHtml(item.url)}?lang=${currentLang}${item.hash ? '#' + encodeURIComponent(item.hash) : ''}">
        <div class="dkd-search-cat">${escapeHtml(hi ? item.catHi : item.catEn)}</div>
        <div class="dkd-search-title">${escapeHtml(hi ? item.titleHi : item.titleEn)}</div>
        <div class="dkd-search-sub">${escapeHtml(hi ? item.subHi : item.subEn)}</div>
      </a>
    `).join('');
  }

  /* ================= WhatsApp Appointment Modal ================= */
  function openAppointmentModal() {
    const hi = currentLang === 'hi';
    let modal = document.getElementById('dkdApptModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'dkdApptModal';
      modal.className = 'dkd-modal-backdrop';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(modal); });
    }
    const recent = store.get(store.KEYS.BOOKING_REQS, []);
    modal.innerHTML = `
      <div class="dkd-modal">
        <div class="dkd-modal-head">
          <h2>${hi ? 'अपॉइंटमेंट अनुरोध (WhatsApp)' : 'Appointment Request (WhatsApp)'}</h2>
          <button class="dkd-modal-close" type="button" aria-label="Close">×</button>
        </div>
        <div class="dkd-modal-body">
          <div class="dkd-review-note" style="margin-bottom:12px;">
            <span>ℹ️</span>
            <span>${hi
              ? 'यह रियल-टाइम बुकिंग नहीं है। रिसेप्शन उपलब्ध समय देखकर WhatsApp पर पुष्टि करेगा। आपातकाल में इंतज़ार न करें — <strong>112</strong> पर कॉल करें।'
              : 'This is not real-time booking. Reception manually checks availability and confirms via WhatsApp. For emergencies, do not wait — call <strong>112</strong>.'}</span>
          </div>
          <form id="dkdApptForm">
            <div class="dkd-field">
              <label class="dkd-label" for="dkdPtName">${hi ? 'मरीज़ का नाम' : 'Patient Name'}</label>
              <input class="dkd-input" id="dkdPtName" type="text" placeholder="${hi ? 'उदा: राजेश कुमार' : 'e.g. Rajesh Kumar'}" />
            </div>
            <div class="dkd-field">
              <label class="dkd-label" for="dkdPtMob">${hi ? 'मोबाइल नंबर' : 'Mobile Number'}</label>
              <input class="dkd-input" id="dkdPtMob" type="tel" maxlength="15" placeholder="10-digit mobile" />
            </div>
            <div class="dkd-field">
              <label class="dkd-label" for="dkdPtDate">${hi ? 'पसंदीदा तारीख' : 'Preferred Date'}</label>
              <input class="dkd-input" id="dkdPtDate" type="date" />
            </div>
            <div class="dkd-field">
              <label class="dkd-label" for="dkdPtType">${hi ? 'परामर्श प्रकार' : 'Consultation Type'}</label>
              <select class="dkd-select" id="dkdPtType">
                <option value="New">New</option>
                <option value="Follow-up">Follow-up</option>
              </select>
            </div>
            <button class="dkd-btn dkd-btn-wa dkd-btn-block" type="submit">
              ${hi ? 'WhatsApp पर अनुरोध भेजें (' + cfg.whatsappDisplay + ')' : 'Open WhatsApp Request (' + cfg.whatsappDisplay + ')'}
            </button>
          </form>
          ${recent.length ? `<div style="margin-top:14px;border-top:1px solid var(--dkd-line);padding-top:10px;">
            <div style="font-size:0.78rem;font-weight:800;color:var(--dkd-muted);margin-bottom:6px;">${hi ? 'हाल के स्थानीय अनुरोध (पुष्टि लंबित)' : 'Recent Local Requests (Awaiting Confirmation)'}</div>
            ${recent.slice(0, 3).map((r) => `
              <div style="font-size:0.78rem;padding:6px 8px;background:var(--dkd-white);border:1px solid var(--dkd-line);border-radius:10px;margin-bottom:5px;display:flex;justify-content:space-between;gap:8px;">
                <span>${escapeHtml(r.type)} • ${escapeHtml(r.date || '—')}</span>
                <span class="dkd-badge dkd-badge-warn">${hi ? 'पुष्टि लंबित' : 'Awaiting Confirmation'}</span>
              </div>
            `).join('')}
          </div>` : ''}
        </div>
      </div>
    `;
    modal.querySelector('.dkd-modal-close').addEventListener('click', () => closeModal(modal));
    modal.querySelector('#dkdApptForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const details = {
        name: modal.querySelector('#dkdPtName').value,
        mobile: modal.querySelector('#dkdPtMob').value,
        date: modal.querySelector('#dkdPtDate').value,
        type: modal.querySelector('#dkdPtType').value
      };
      const url = cfg.buildAppointmentUrl(details);
      // Save only minimal non-identifiable status locally (no name/mobile stored unless user wants)
      const list = store.get(store.KEYS.BOOKING_REQS, []);
      list.unshift({ type: details.type, date: details.date, ts: new Date().toISOString(), status: 'awaiting_confirmation' });
      store.set(store.KEYS.BOOKING_REQS, list.slice(0, 10));
      global.open(url, '_blank', 'noopener,noreferrer');
      showToast(hi ? 'WhatsApp खुला — रिसेप्शन की पुष्टि की प्रतीक्षा करें' : 'WhatsApp opened — awaiting reception confirmation');
      closeModal(modal);
    });
    modal.classList.add('open');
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
          <h2>${escapeHtml(opts.title || (hi ? 'पुष्टि करें' : 'Please Confirm'))}</h2>
          <button class="dkd-modal-close" type="button" aria-label="Close">×</button>
        </div>
        <div class="dkd-modal-body">
          <p style="margin:0 0 14px;font-size:0.9rem;">${escapeHtml(opts.message || '')}</p>
          <div class="dkd-btn-row" style="justify-content:flex-end;">
            <button class="dkd-btn dkd-btn-outline dkd-btn-sm" id="dkdCfgCancel" type="button">${escapeHtml(opts.cancelText || (hi ? 'रद्द करें' : 'Cancel'))}</button>
            <button class="dkd-btn dkd-btn-berry dkd-btn-sm" id="dkdCfgOk" type="button">${escapeHtml(opts.confirmText || (hi ? 'हाँ, आगे बढ़ें' : 'Confirm'))}</button>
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

  /* ================= Offline & Service Worker ================= */
  let waitingWorker = null;
  function initOfflineAndSW() {
    const offlineBar = document.getElementById('dkdOfflineBar');
    function syncNet() {
      if (offlineBar) offlineBar.classList.toggle('show', !navigator.onLine);
    }
    global.addEventListener('online', syncNet);
    global.addEventListener('offline', syncNet);
    syncNet();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        if (reg.waiting) {
          waitingWorker = reg.waiting;
          showUpdateBar();
        }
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
        if (global._dkdRefreshing) return;
        global._dkdRefreshing = true;
        global.location.reload();
      });
    }
  }

  function showUpdateBar() {
    const bar = document.getElementById('dkdUpdateBar');
    if (bar) bar.classList.add('show');
    const btn = document.getElementById('dkdUpdateBtn');
    if (btn) {
      btn.onclick = () => {
        if (waitingWorker) waitingWorker.postMessage({ type: 'SKIP_WAITING' });
        else global.location.reload();
      };
    }
  }

  /* ================= Mount ================= */
  function init(opts) {
    const o = opts || {};
    document.documentElement.lang = currentLang;
    applyAPlus();

    // Inject header & banners at top of body
    const header = renderHeader({ showBack: o.showBack, backHref: o.backHref });
    const banners = renderBanners();
    document.body.insertBefore(banners, document.body.firstChild);
    document.body.insertBefore(header, document.body.firstChild);

    // Inject bottom nav
    document.body.appendChild(renderBottomNav(o.activeTab || 'home'));

    // Bind header buttons
    document.getElementById('dkdLangBtn').addEventListener('click', toggleLang);
    document.getElementById('dkdAPlusBtn').addEventListener('click', toggleAPlus);
    document.getElementById('dkdSearchBtn').addEventListener('click', openSearchModal);

    // Keyboard escape closes modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.dkd-modal-backdrop.open').forEach((m) => closeModal(m));
      }
    });

    initOfflineAndSW();
  }

  global.DKD_SHELL = {
    init: init,
    getLang: () => currentLang,
    setLang: setLang,
    toggleLang: toggleLang,
    onLangChange: onLangChange,
    escapeHtml: escapeHtml,
    showToast: showToast,
    openSearch: openSearchModal,
    openAppointment: openAppointmentModal,
    confirmDialog: confirmDialog
  };
})(window);
