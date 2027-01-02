/**
 * Dil Ka Doctor® — Explicit Share Health Record with Doctor Modal
 * Reads actual local IndexedDB data, lets the user pick exactly what to include,
 * shows a live preview, and sends ONLY when the user taps WhatsApp / Copy / Print.
 */
(function (global) {
  'use strict';

  const cfg = global.DKD_CONFIG;
  const db = global.DKD_DIARY_DB;
  const shell = global.DKD_SHELL;

  async function openShareRecordModal() {
    const hi = shell.getLang() === 'hi';
    const [bps, sugars, hba1cs, weights, pulses, meds] = await Promise.all([
      db.getAll('bp').catch(() => []),
      db.getAll('sugar').catch(() => []),
      db.getAll('hba1c').catch(() => []),
      db.getAll('weight').catch(() => []),
      db.getAll('pulse').catch(() => []),
      db.getAll('medicines').catch(() => [])
    ]);
    const activeMeds = meds.filter((m) => m.status === 'Active');

    let m = document.getElementById('dkdShareRecModal');
    if (m) m.remove();
    m = document.createElement('div');
    m.id = 'dkdShareRecModal';
    m.className = 'dkd-modal-backdrop open';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.innerHTML = `
      <div class="dkd-modal">
        <div class="dkd-modal-head">
          <h2>${hi ? 'डॉक्टर को स्वास्थ्य रिकॉर्ड भेजें' : 'Share Health Record with Doctor'}</h2>
          <button class="dkd-modal-close" type="button" aria-label="Close">×</button>
        </div>
        <div class="dkd-modal-body">
          <div class="dkd-safety-note" style="margin-bottom:12px;">
            <span>🔒</span>
            <span>${hi ? 'आपका डेटा बिना आपकी सहमति के कभी नहीं भेजा जाता। नीचे चुनें कि क्या साझा करना है।' : 'Your data is never sent automatically. Choose exactly what to include below.'}</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:12px;font-size:0.84rem;">
            <label style="display:flex;align-items:center;gap:6px;background:#fff;padding:8px 10px;border-radius:10px;border:1px solid var(--line);"><input type="checkbox" id="srBp" checked /> ${hi ? 'BP' : 'BP'} (${bps.length})</label>
            <label style="display:flex;align-items:center;gap:6px;background:#fff;padding:8px 10px;border-radius:10px;border:1px solid var(--line);"><input type="checkbox" id="srSugar" checked /> ${hi ? 'शुगर/HbA1c' : 'Sugar/HbA1c'} (${sugars.length + hba1cs.length})</label>
            <label style="display:flex;align-items:center;gap:6px;background:#fff;padding:8px 10px;border-radius:10px;border:1px solid var(--line);"><input type="checkbox" id="srWeight" checked /> ${hi ? 'वज़न' : 'Weight'} (${weights.length})</label>
            <label style="display:flex;align-items:center;gap:6px;background:#fff;padding:8px 10px;border-radius:10px;border:1px solid var(--line);"><input type="checkbox" id="srPulse" /> ${hi ? 'पल्स' : 'Pulse'} (${pulses.length})</label>
            <label style="display:flex;align-items:center;gap:6px;background:#fff;padding:8px 10px;border-radius:10px;border:1px solid var(--line);grid-column:1/-1;"><input type="checkbox" id="srMeds" checked /> ${hi ? 'सक्रिय दवाइयाँ (स्वयं दर्ज)' : 'Active Medicines (Self-Reported)'} (${activeMeds.length})</label>
          </div>
          <label class="dkd-label" for="srPreview">${hi ? 'प्रीव्यू (जो डॉक्टर को भेजा जाएगा)' : 'Preview (what will be shared)'}</label>
          <textarea class="dkd-textarea" id="srPreview" rows="8" readonly style="font-size:0.8rem;background:#FAF6F1;"></textarea>
          <div class="dkd-btn-row" style="margin-top:12px;">
            <button class="dkd-btn dkd-btn-wa" id="srWaBtn" type="button" style="flex:1;min-width:150px;">💬 ${hi ? 'WhatsApp से भेजें' : 'Share via WhatsApp'}</button>
            <button class="dkd-btn dkd-btn-outline dkd-btn-sm" id="srCopyBtn" type="button">📋 ${hi ? 'कॉपी' : 'Copy'}</button>
            <a class="dkd-btn dkd-btn-soft dkd-btn-sm" href="./diary.html?tab=reports&lang=${shell.getLang()}">🖨️ ${hi ? 'PDF' : 'PDF'}</a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(m);
    const close = () => m.remove();
    m.querySelector('.dkd-modal-close').onclick = close;
    m.onclick = (e) => { if (e.target === m) close(); };

    function buildText() {
      const lines = [
        hi ? 'नमस्ते डॉ. हिमांशु पराशर,' : 'Hello Dr. Himanshu Parashar,',
        hi ? 'दिल का डॉक्टर® — मेरा स्वयं दर्ज स्वास्थ्य रिकॉर्ड:' : 'Dil Ka Doctor® — My Self-Recorded Health Summary:',
        ''
      ];
      if (m.querySelector('#srBp').checked) {
        if (bps.length) {
          lines.push('BP (' + (hi ? 'ताज़ा' : 'Latest') + '): ' + bps[0].sys + '/' + bps[0].dia + ' mmHg' + (bps[0].pulse ? ', Pulse ' + bps[0].pulse + ' bpm' : '') + ' (' + bps[0].date + ')');
          if (bps.length > 1) {
            const recent = bps.slice(0, 5).map((r) => `${r.date}: ${r.sys}/${r.dia}`).join(' | ');
            lines.push((hi ? 'पिछली रीडिंग: ' : 'Recent: ') + recent);
          }
        } else lines.push('BP: ' + (hi ? 'दर्ज नहीं' : 'Not Recorded'));
      }
      if (m.querySelector('#srSugar').checked) {
        if (sugars.length) lines.push('Blood Sugar: ' + sugars[0].value + ' ' + (sugars[0].unit || 'mg/dL') + ' (' + sugars[0].type + ', ' + sugars[0].date + ')');
        if (hba1cs.length) lines.push('HbA1c: ' + hba1cs[0].value + '% (' + hba1cs[0].date + ')');
        if (!sugars.length && !hba1cs.length) lines.push('Sugar/HbA1c: ' + (hi ? 'दर्ज नहीं' : 'Not Recorded'));
      }
      if (m.querySelector('#srWeight').checked) {
        lines.push('Weight: ' + (weights.length ? weights[0].weight + ' kg (' + weights[0].date + ')' : (hi ? 'दर्ज नहीं' : 'Not Recorded')));
      }
      if (m.querySelector('#srPulse').checked) {
        lines.push('Pulse: ' + (pulses.length ? pulses[0].bpm + ' bpm (' + pulses[0].date + ')' : (hi ? 'दर्ज नहीं' : 'Not Recorded')));
      }
      if (m.querySelector('#srMeds').checked) {
        if (activeMeds.length) {
          lines.push('');
          lines.push(hi ? 'सक्रिय दवाइयाँ (स्वयं दर्ज):' : 'Active Medicines (Self-Reported):');
          activeMeds.forEach((med) => lines.push('- ' + [med.brand, med.strength, med.dose, med.freq, med.timing].filter(Boolean).join(' ')));
        } else lines.push((hi ? 'दवाइयाँ: ' : 'Medicines: ') + (hi ? 'दर्ज नहीं' : 'Not Recorded'));
      }
      lines.push('');
      lines.push(hi ? '(स्वयं दर्ज रिपोर्ट — चिकित्सकीय निदान नहीं)' : '(Self-reported summary — not a medical diagnosis)');
      m.querySelector('#srPreview').value = lines.join('\n');
    }

    ['srBp', 'srSugar', 'srWeight', 'srPulse', 'srMeds'].forEach((id) => {
      m.querySelector('#' + id).onchange = buildText;
    });
    buildText();

    m.querySelector('#srWaBtn').onclick = () => {
      const url = cfg.buildWhatsAppUrl(m.querySelector('#srPreview').value, true);
      global.open(url, '_blank', 'noopener,noreferrer');
    };
    m.querySelector('#srCopyBtn').onclick = () => {
      const txt = m.querySelector('#srPreview').value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => shell.showToast(hi ? 'रिपोर्ट कॉपी हो गई!' : 'Summary copied!')).catch(() => {});
      }
    };
  }

  global.DKD_SHARE_RECORD = { open: openShareRecordModal };
})(window);
