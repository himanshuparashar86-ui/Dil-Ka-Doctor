/**
 * Dil Ka Doctor® — My Health Diary UI Controller (V1 Guest Mode)
 * IndexedDB-backed BP, Blood Sugar (+ separate HbA1c), Weight & BMI, Pulse,
 * Self-Reported Medicines, Offline PDF/Print Reports, and JSON Backup/Restore.
 */
(function (global) {
  'use strict';

  const db = global.DKD_DIARY_DB;
  const shell = global.DKD_SHELL;
  const cfg = global.DKD_CONFIG;
  const esc = shell.escapeHtml;

  let activeTab = new URLSearchParams(global.location.search).get('tab') || 'bp';
  let activeRange = '30d';

  const hi = () => shell.getLang() === 'hi';
  const today = () => new Date().toISOString().slice(0, 10);
  const nowTime = () => new Date().toTimeString().slice(0, 5);

  function filterByRange(rows, range) {
    if (range === 'all') return rows;
    const days = range === '7d' ? 7 : range === '3m' ? 90 : 30;
    const cutoff = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
    return rows.filter((r) => (r.date || '') >= cutoff);
  }

  function avg(nums) {
    const valid = nums.filter((n) => typeof n === 'number' && !isNaN(n));
    if (!valid.length) return null;
    return Math.round(valid.reduce((a, b) => a + b, 0) / valid.length);
  }

  function svgLineChart(points, series2, color1, color2, label) {
    if (!points.length) return '';
    const w = 320, h = 120, pad = 18;
    const all = series2 ? points.concat(series2) : points;
    const min = Math.min.apply(null, all) - 5;
    const max = Math.max.apply(null, all) + 5;
    const span = Math.max(1, max - min);
    const xStep = points.length > 1 ? (w - pad * 2) / (points.length - 1) : 0;
    const toPt = (arr) => arr.map((v, i) => {
      const x = pad + (points.length > 1 ? i * xStep : (w - pad * 2) / 2);
      const y = h - pad - ((v - min) / span) * (h - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    const dots = (arr, col) => arr.map((v, i) => {
      const x = pad + (points.length > 1 ? i * xStep : (w - pad * 2) / 2);
      const y = h - pad - ((v - min) / span) * (h - pad * 2);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="${col}"/>`;
    }).join('');

    return `<div class="dkd-chart-wrap" aria-label="${esc(label)}">
      <svg viewBox="0 0 ${w} ${h}" width="100%" style="max-height:130px;display:block;">
        <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="#D9D4CF" stroke-width="1"/>
        <text x="4" y="${pad + 4}" font-size="9" fill="#696969">${Math.round(max)}</text>
        <text x="4" y="${h - pad}" font-size="9" fill="#696969">${Math.round(min)}</text>
        <polyline fill="none" stroke="${color1}" stroke-width="2.4" stroke-linecap="round" points="${toPt(points)}"/>
        ${series2 ? `<polyline fill="none" stroke="${color2}" stroke-width="2.2" stroke-dasharray="4 3" points="${toPt(series2)}"/>` : ''}
        ${dots(points, color1)}
        ${series2 ? dots(series2, color2) : ''}
      </svg>
    </div>`;
  }

  function rangeBar() {
    const items = [
      ['7d', hi() ? '7 दिन' : '7d'],
      ['30d', hi() ? '30 दिन' : '30d'],
      ['3m', hi() ? '3 माह' : '3m'],
      ['all', hi() ? 'सभी' : 'All']
    ];
    return `<div class="dkd-chips no-print" style="margin-bottom:10px;">
      ${items.map(([k, lbl]) => `<button class="dkd-chip ${activeRange === k ? 'active' : ''}" type="button" data-range="${k}">${lbl}</button>`).join('')}
    </div>`;
  }

  function bindRangeChips(box, rerender) {
    box.querySelectorAll('[data-range]').forEach((b) => {
      b.onclick = () => { activeRange = b.dataset.range; rerender(); };
    });
  }

  async function renderBP(box) {
    const all = await db.getAll('bp');
    const rows = filterByRange(all, activeRange);
    const chartRows = rows.slice(0, 14).reverse();
    const morn = rows.filter((r) => r.period === 'morning');
    const eve = rows.filter((r) => r.period === 'evening');
    const latest = all[0];

    box.innerHTML = `
      <div class="dkd-card">
        <h3>${hi() ? 'ब्लड प्रेशर जोड़ें' : 'Add Blood Pressure Reading'}</h3>
        <form id="bpForm">
          <div class="dkd-grid-2">
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'तारीख' : 'Date'}</label><input class="dkd-input" name="date" type="date" value="${today()}" required /></div>
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'समय (वैकल्पिक)' : 'Time (optional)'}</label><input class="dkd-input" name="time" id="bpTime" type="time" value="${nowTime()}" /></div>
          </div>
          <div class="dkd-grid-3">
            <div class="dkd-field"><label class="dkd-label">Systolic</label><input class="dkd-input" name="sys" type="number" min="50" max="280" required placeholder="mmHg" /></div>
            <div class="dkd-field"><label class="dkd-label">Diastolic</label><input class="dkd-input" name="dia" type="number" min="30" max="180" required placeholder="mmHg" /></div>
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'पल्स (वैकल्पिक)' : 'Pulse (opt.)'}</label><input class="dkd-input" name="pulse" type="number" min="25" max="220" placeholder="bpm" /></div>
          </div>
          <div class="dkd-grid-2">
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'सुबह / शाम' : 'Morning / Evening'}</label>
              <select class="dkd-select" name="period" id="bpPeriod" required>
                <option value="morning">${hi() ? 'सुबह (Morning)' : 'Morning'}</option>
                <option value="evening">${hi() ? 'शाम (Evening)' : 'Evening'}</option>
              </select>
            </div>
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'नोट (वैकल्पिक)' : 'Note (optional)'}</label><input class="dkd-input" name="note" type="text" /></div>
          </div>
          <button class="dkd-btn dkd-btn-berry dkd-btn-block" type="submit">${hi() ? 'रीडिंग सेव करें' : 'Save Reading'}</button>
        </form>
      </div>

      <div class="dkd-card dkd-card-blush" style="margin-top:12px;">
        <div class="dkd-grid-3">
          <div><div class="dkd-muted">${hi() ? 'ताज़ा रीडिंग' : 'Latest'}</div><div style="font-weight:800;font-size:1.05rem;">${latest ? latest.sys + '/' + latest.dia : (hi() ? 'दर्ज नहीं' : 'Not Recorded')}</div></div>
          <div><div class="dkd-muted">${hi() ? 'औसत (चयनित अवधि)' : 'Average'}</div><div style="font-weight:800;font-size:1.05rem;">${rows.length ? avg(rows.map((r) => r.sys)) + '/' + avg(rows.map((r) => r.dia)) : '—'}</div></div>
          <div><div class="dkd-muted">${hi() ? 'सुबह / शाम' : 'AM / PM Avg'}</div><div style="font-weight:700;font-size:0.84rem;">${morn.length ? avg(morn.map((r) => r.sys)) + '/' + avg(morn.map((r) => r.dia)) : '—'} • ${eve.length ? avg(eve.map((r) => r.sys)) + '/' + avg(eve.map((r) => r.dia)) : '—'}</div></div>
        </div>
        <div class="dkd-muted" style="margin-top:8px;">${hi() ? 'नोट: एक रीडिंग से निदान नहीं होता। अपना लक्ष्य डॉक्टर से पूछें।' : 'Note: A single reading does not establish a diagnosis. Confirm your target with your doctor.'}</div>
      </div>

      <div class="dkd-section">
        ${rangeBar()}
        ${chartRows.length ? svgLineChart(chartRows.map((r) => r.sys), chartRows.map((r) => r.dia), '#9E2B39', '#696969', 'BP trend') : ''}
        <div id="bpList">${rows.length ? rows.map((r) => `
          <div class="dkd-card" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <div>
              <div style="font-weight:800;font-size:0.96rem;">${r.sys}/${r.dia} mmHg ${r.pulse ? `• ${r.pulse} bpm` : ''}</div>
              <div class="dkd-muted">${esc(r.date)} ${esc(r.time || '')} • ${r.period === 'morning' ? (hi() ? 'सुबह' : 'Morning') : (hi() ? 'शाम' : 'Evening')}</div>
              ${r.note ? `<div class="dkd-muted">${esc(r.note)}</div>` : ''}
            </div>
            <button class="dkd-btn dkd-btn-soft dkd-btn-sm" data-del="bp" data-id="${esc(r.id)}" type="button">${hi() ? 'हटाएँ' : 'Delete'}</button>
          </div>
        `).join('') : `<div class="dkd-card dkd-empty">${hi() ? 'इस अवधि में कोई BP रीडिंग नहीं है।' : 'No BP readings in this period.'}</div>`}</div>
      </div>
    `;

    const timeEl = box.querySelector('#bpTime');
    const perEl = box.querySelector('#bpPeriod');
    const autoCls = () => {
      const p = db.classifyPeriod(timeEl.value);
      if (p) perEl.value = p;
    };
    autoCls();
    timeEl.onchange = autoCls;

    box.querySelector('#bpForm').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      await db.put('bp', {
        date: fd.get('date'),
        time: fd.get('time') || '',
        period: fd.get('period'),
        sys: Number(fd.get('sys')),
        dia: Number(fd.get('dia')),
        pulse: fd.get('pulse') ? Number(fd.get('pulse')) : null,
        note: (fd.get('note') || '').trim()
      });
      shell.showToast(hi() ? 'BP रीडिंग सेव हो गई' : 'BP reading saved');
      renderBP(box);
    };
    bindRangeChips(box, () => renderBP(box));
    bindDeletes(box, () => renderBP(box));
  }

  async function renderSugar(box) {
    const all = await db.getAll('sugar');
    const hba1cs = await db.getAll('hba1c');
    const rows = filterByRange(all, activeRange);
    const chartRows = rows.slice(0, 14).reverse();

    box.innerHTML = `
      <div class="dkd-card">
        <h3>${hi() ? 'ब्लड शुगर जोड़ें' : 'Add Blood Sugar Reading'}</h3>
        <form id="sgForm">
          <div class="dkd-grid-2">
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'तारीख' : 'Date'}</label><input class="dkd-input" name="date" type="date" value="${today()}" required /></div>
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'समय' : 'Time'}</label><input class="dkd-input" name="time" type="time" value="${nowTime()}" /></div>
          </div>
          <div class="dkd-grid-3">
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'मान' : 'Value'}</label><input class="dkd-input" name="value" type="number" step="0.1" min="20" max="700" required /></div>
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'इकाई' : 'Unit'}</label><select class="dkd-select" name="unit"><option value="mg/dL">mg/dL</option><option value="mmol/L">mmol/L</option></select></div>
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'प्रकार' : 'Type'}</label>
              <select class="dkd-select" name="type">
                <option value="fasting">${hi() ? 'खाली पेट (Fasting)' : 'Fasting'}</option>
                <option value="post_meal">${hi() ? 'भोजन के बाद (Post-Meal)' : 'Post-Meal'}</option>
                <option value="random">${hi() ? 'रैंडम (Random)' : 'Random'}</option>
                <option value="other">${hi() ? 'अन्य' : 'Other'}</option>
              </select>
            </div>
          </div>
          <button class="dkd-btn dkd-btn-berry dkd-btn-block" type="submit">${hi() ? 'शुगर सेव करें' : 'Save Glucose Reading'}</button>
        </form>
      </div>

      <div class="dkd-card dkd-card-lavender" style="margin-top:12px;">
        <h3>${hi() ? 'HbA1c लैब रिपोर्ट (अलग से दर्ज करें)' : 'HbA1c Lab Result (Separate Entry)'}</h3>
        <p class="dkd-muted" style="margin-bottom:8px;">${hi() ? 'HbA1c 2–3 माह का औसत दर्शाता है — इसे दैनिक ग्लूकोज़ रीडिंग से सीधे तुलना न करें।' : 'HbA1c reflects a 2–3 month average — do not compare directly to single glucose readings.'}</p>
        <form id="hbForm" class="dkd-grid-3">
          <input class="dkd-input" name="date" type="date" value="${today()}" required />
          <input class="dkd-input" name="value" type="number" step="0.1" min="3" max="20" placeholder="%" required />
          <button class="dkd-btn dkd-btn-outline dkd-btn-sm" type="submit">${hi() ? 'सेव' : 'Save'}</button>
        </form>
        ${hba1cs.length ? `<div style="margin-top:10px;">${hba1cs.map((h) => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-top:1px solid var(--line);font-size:0.84rem;">
            <span><strong>HbA1c: ${h.value}%</strong> • ${esc(h.date)}</span>
            <button class="dkd-btn dkd-btn-soft dkd-btn-sm" data-del="hba1c" data-id="${esc(h.id)}" type="button">×</button>
          </div>
        `).join('')}</div>` : ''}
      </div>

      <div class="dkd-section">
        ${rangeBar()}
        ${chartRows.length ? svgLineChart(chartRows.map((r) => Number(r.value)), null, '#9E2B39', '', 'Sugar trend') : ''}
        ${rows.length ? rows.map((r) => `
          <div class="dkd-card" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-weight:800;">${r.value} ${esc(r.unit || 'mg/dL')} <span class="dkd-badge dkd-badge-sage">${esc(r.type)}</span></div>
              <div class="dkd-muted">${esc(r.date)} ${esc(r.time || '')}</div>
            </div>
            <button class="dkd-btn dkd-btn-soft dkd-btn-sm" data-del="sugar" data-id="${esc(r.id)}" type="button">${hi() ? 'हटाएँ' : 'Delete'}</button>
          </div>
        `).join('') : `<div class="dkd-card dkd-empty">${hi() ? 'कोई शुगर रीडिंग दर्ज नहीं है।' : 'No blood sugar readings yet.'}</div>`}
      </div>
    `;

    box.querySelector('#sgForm').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      await db.put('sugar', { date: fd.get('date'), time: fd.get('time') || '', value: Number(fd.get('value')), unit: fd.get('unit'), type: fd.get('type') });
      shell.showToast(hi() ? 'शुगर सेव हो गई' : 'Sugar reading saved');
      renderSugar(box);
    };
    box.querySelector('#hbForm').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      await db.put('hba1c', { date: fd.get('date'), value: Number(fd.get('value')) });
      shell.showToast(hi() ? 'HbA1c सेव हो गया' : 'HbA1c saved');
      renderSugar(box);
    };
    bindRangeChips(box, () => renderSugar(box));
    bindDeletes(box, () => renderSugar(box));
  }

  async function renderWeight(box) {
    const rows = await db.getAll('weight');
    const savedHeight = await db.getMeta('height_cm');
    const latest = rows[0];
    const bmi = (latest && savedHeight > 0)
      ? (latest.weight / Math.pow(savedHeight / 100, 2)).toFixed(1)
      : null;

    box.innerHTML = `
      <div class="dkd-card">
        <h3>${hi() ? 'वज़न और BMI' : 'Weight & BMI'}</h3>
        <form id="wtForm">
          <div class="dkd-grid-3">
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'तारीख' : 'Date'}</label><input class="dkd-input" name="date" type="date" value="${today()}" required /></div>
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'वज़न (kg)' : 'Weight (kg)'}</label><input class="dkd-input" name="weight" type="number" step="0.1" min="20" max="300" required /></div>
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'ऊँचाई (cm)' : 'Height (cm)'}</label><input class="dkd-input" name="height" type="number" min="80" max="240" value="${savedHeight || ''}" placeholder="opt." /></div>
          </div>
          <button class="dkd-btn dkd-btn-berry dkd-btn-block" type="submit">${hi() ? 'वज़न सेव करें' : 'Save Weight'}</button>
        </form>
      </div>
      <div class="dkd-card dkd-card-sage" style="margin-top:12px;">
        <div class="dkd-grid-2">
          <div><div class="dkd-muted">${hi() ? 'ताज़ा वज़न' : 'Latest Weight'}</div><div style="font-weight:800;font-size:1.1rem;">${latest ? latest.weight + ' kg' : (hi() ? 'दर्ज नहीं' : 'Not Recorded')}</div></div>
          <div><div class="dkd-muted">BMI</div><div style="font-weight:800;font-size:1.1rem;">${bmi ? bmi : (hi() ? 'ऊँचाई दर्ज करें' : 'Enter height')}</div></div>
        </div>
      </div>
      <div class="dkd-section">
        ${rows.length ? svgLineChart(rows.slice(0, 14).reverse().map((r) => r.weight), null, '#9E2B39', '', 'Weight trend') : ''}
        ${rows.map((r) => `
          <div class="dkd-card" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;">
            <span><strong>${r.weight} kg</strong> • ${esc(r.date)}</span>
            <button class="dkd-btn dkd-btn-soft dkd-btn-sm" data-del="weight" data-id="${esc(r.id)}" type="button">${hi() ? 'हटाएँ' : 'Delete'}</button>
          </div>
        `).join('')}
      </div>
    `;
    box.querySelector('#wtForm').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const h = Number(fd.get('height'));
      if (h > 0) await db.setMeta('height_cm', h);
      await db.put('weight', { date: fd.get('date'), weight: Number(fd.get('weight')) });
      shell.showToast(hi() ? 'वज़न सेव हो गया' : 'Weight saved');
      renderWeight(box);
    };
    bindDeletes(box, () => renderWeight(box));
  }

  async function renderPulse(box) {
    const rows = await db.getAll('pulse');
    box.innerHTML = `
      <div class="dkd-card">
        <h3>${hi() ? 'पल्स रेट जोड़ें' : 'Add Pulse Rate'}</h3>
        <form id="plForm" class="dkd-grid-3">
          <input class="dkd-input" name="date" type="date" value="${today()}" required />
          <input class="dkd-input" name="time" type="time" value="${nowTime()}" />
          <input class="dkd-input" name="bpm" type="number" min="25" max="220" placeholder="bpm" required />
          <button class="dkd-btn dkd-btn-berry dkd-btn-block" style="grid-column:1/-1;" type="submit">${hi() ? 'पल्स सेव करें' : 'Save Pulse'}</button>
        </form>
      </div>
      <div class="dkd-section">
        ${rows.length ? svgLineChart(rows.slice(0, 14).reverse().map((r) => r.bpm), null, '#9E2B39', '', 'Pulse trend') : ''}
        ${rows.map((r) => `
          <div class="dkd-card" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;">
            <span><strong>${r.bpm} bpm</strong> • ${esc(r.date)} ${esc(r.time || '')}</span>
            <button class="dkd-btn dkd-btn-soft dkd-btn-sm" data-del="pulse" data-id="${esc(r.id)}" type="button">${hi() ? 'हटाएँ' : 'Delete'}</button>
          </div>
        `).join('')}
      </div>
    `;
    box.querySelector('#plForm').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      await db.put('pulse', { date: fd.get('date'), time: fd.get('time') || '', bpm: Number(fd.get('bpm')) });
      shell.showToast(hi() ? 'पल्स सेव हो गई' : 'Pulse saved');
      renderPulse(box);
    };
    bindDeletes(box, () => renderPulse(box));
  }

  async function renderMeds(box) {
    const rows = await db.getAll('medicines');
    const helpTxt = hi()
      ? 'अपनी दवाई की स्ट्रिप (पत्ते) या डिब्बे पर लिखे ब्रांड नेम और उसकी Strength देखकर जानकारी भरें। Dose और Timing वही लिखें जो आपको डॉक्टर ने बताई है। यदि कोई जानकारी समझ न आए तो उसे खाली छोड़ सकते हैं। अनुमान लगाकर न भरें।'
      : 'Check the brand name and strength printed on your medicine strip or box. Enter the dose and timing as advised by your doctor.';

    box.innerHTML = `
      <div class="dkd-safety-note" style="margin-bottom:12px;"><span>ℹ️</span><span>${helpTxt}</span></div>
      <div class="dkd-card">
        <h3>${hi() ? 'दवा जोड़ें (स्वयं दर्ज)' : 'Add Medicine (Self-Reported)'}</h3>
        <form id="medForm">
          <div class="dkd-grid-2">
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'ब्रांड नेम' : 'Brand Name'}</label><input class="dkd-input" name="brand" type="text" required /></div>
            <div class="dkd-field"><label class="dkd-label">Strength</label><input class="dkd-input" name="strength" type="text" placeholder="e.g. 75 mg" /></div>
          </div>
          <div class="dkd-grid-3">
            <div class="dkd-field"><label class="dkd-label">Dose</label><input class="dkd-input" name="dose" type="text" placeholder="e.g. 1 tab" /></div>
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'आवृत्ति' : 'Frequency'}</label><input class="dkd-input" name="freq" type="text" /></div>
            <div class="dkd-field"><label class="dkd-label">Timing</label><input class="dkd-input" name="timing" type="text" /></div>
          </div>
          <div class="dkd-grid-2">
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'भोजन के साथ (वैकल्पिक)' : 'Food Relation (opt.)'}</label><input class="dkd-input" name="food" type="text" /></div>
            <div class="dkd-field"><label class="dkd-label">${hi() ? 'स्थिति' : 'Status'}</label>
              <select class="dkd-select" name="status">
                <option value="Active">${hi() ? 'चालू (Active)' : 'Active'}</option>
                <option value="Stopped">${hi() ? 'बंद (Stopped)' : 'Stopped'}</option>
                <option value="Completed">${hi() ? 'पूर्ण (Completed)' : 'Completed'}</option>
              </select>
            </div>
          </div>
          <button class="dkd-btn dkd-btn-berry dkd-btn-block" type="submit">${hi() ? 'दवा सेव करें' : 'Save Medicine'}</button>
        </form>
      </div>
      <div class="dkd-section">
        ${rows.length ? rows.map((m) => `
          <div class="dkd-card" style="padding:12px 14px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div>
                <div style="font-weight:800;">${esc(m.brand)} ${esc(m.strength || '')}</div>
                <div class="dkd-muted">${esc([m.dose, m.freq, m.timing, m.food].filter(Boolean).join(' • '))}</div>
                <div style="margin-top:5px;"><span class="dkd-badge">${hi() ? 'स्वयं दर्ज' : 'Self-Reported'}</span> <span class="dkd-badge dkd-badge-sage">${esc(m.status)}</span></div>
              </div>
              <button class="dkd-btn dkd-btn-soft dkd-btn-sm" data-del="medicines" data-id="${esc(m.id)}" type="button">${hi() ? 'हटाएँ' : 'Delete'}</button>
            </div>
          </div>
        `).join('') : `<div class="dkd-card dkd-empty">${hi() ? 'कोई दवा दर्ज नहीं है।' : 'No self-reported medicines entered yet.'}</div>`}
      </div>
    `;

    box.querySelector('#medForm').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      await db.put('medicines', {
        brand: (fd.get('brand') || '').trim(),
        strength: (fd.get('strength') || '').trim(),
        dose: (fd.get('dose') || '').trim(),
        freq: (fd.get('freq') || '').trim(),
        timing: (fd.get('timing') || '').trim(),
        food: (fd.get('food') || '').trim(),
        status: fd.get('status') || 'Active'
      });
      shell.showToast(hi() ? 'दवा सेव हो गई' : 'Medicine saved');
      renderMeds(box);
    };
    bindDeletes(box, () => renderMeds(box));
  }

  function donutSvg(lowCnt, midCnt, highCnt, total) {
    if (!total) return '';
    const r = 36, c = 2 * Math.PI * r;
    const p1 = (lowCnt / total) * c;
    const p2 = (midCnt / total) * c;
    const p3 = (highCnt / total) * c;
    return `<svg width="96" height="96" viewBox="0 0 100 100" aria-label="Reading distribution">
      <circle cx="50" cy="50" r="${r}" fill="none" stroke="#EFEAE5" stroke-width="14"/>
      <circle cx="50" cy="50" r="${r}" fill="none" stroke="#2F855A" stroke-width="14" stroke-dasharray="${p1.toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 50 50)"/>
      <circle cx="50" cy="50" r="${r}" fill="none" stroke="#D69E2E" stroke-width="14" stroke-dasharray="${p2.toFixed(1)} ${c.toFixed(1)}" stroke-dashoffset="${(-p1).toFixed(1)}" transform="rotate(-90 50 50)"/>
      <circle cx="50" cy="50" r="${r}" fill="none" stroke="#C53030" stroke-width="14" stroke-dasharray="${p3.toFixed(1)} ${c.toFixed(1)}" stroke-dashoffset="${(-(p1 + p2)).toFixed(1)}" transform="rotate(-90 50 50)"/>
      <text x="50" y="48" text-anchor="middle" font-size="16" font-weight="800" fill="#292B2C">${total}</text>
      <text x="50" y="61" text-anchor="middle" font-size="8" font-weight="700" fill="#696969">${hi() ? 'रीडिंग' : 'Readings'}</text>
    </svg>`;
  }

  async function renderReports(box) {
    const [bps, sugars, hba1cs, meds] = await Promise.all([
      db.getAll('bp'), db.getAll('sugar'), db.getAll('hba1c'), db.getAll('medicines')
    ]);
    const activeMeds = meds.filter((m) => m.status === 'Active');
    const latestBp = bps[0];
    const bpRows = filterByRange(bps, activeRange);
    const sgRows = filterByRange(sugars, activeRange);
    const morn = bpRows.filter((r) => r.period === 'morning');
    const eve = bpRows.filter((r) => r.period === 'evening');

    const cLow = bpRows.filter((r) => r.sys < 130 && r.dia < 80).length;
    const cMid = bpRows.filter((r) => !(r.sys < 130 && r.dia < 80) && (r.sys < 140 && r.dia < 90)).length;
    const cHigh = Math.max(0, bpRows.length - cLow - cMid);

    const waSummary = [
      hi() ? 'दिल का डॉक्टर® — स्वास्थ्य रिपोर्ट (स्वयं दर्ज)' : 'Dil Ka Doctor® — Personal Health Report (Self-Reported)',
      latestBp ? (`BP: ${latestBp.sys}/${latestBp.dia} mmHg (${latestBp.date})`) : 'BP: Not Recorded',
      sgRows[0] ? (`Sugar: ${sgRows[0].value} ${sgRows[0].unit} (${sgRows[0].type}, ${sgRows[0].date})`) : 'Sugar: Not Recorded',
      hba1cs[0] ? (`HbA1c: ${hba1cs[0].value}% (${hba1cs[0].date})`) : '',
      activeMeds.length ? ('Active Meds: ' + activeMeds.map((m) => [m.brand, m.strength, m.dose].filter(Boolean).join(' ')).join(', ')) : ''
    ].filter(Boolean).join('\n');

    box.innerHTML = `
      <div class="dkd-btn-row no-print" style="margin-bottom:12px;">
        <button class="dkd-btn dkd-btn-berry dkd-btn-sm" type="button" onclick="window.print()">🖨️ ${hi() ? 'PDF / प्रिंट' : 'Print / Save PDF'}</button>
        <a class="dkd-btn dkd-btn-wa dkd-btn-sm" href="${cfg.buildWhatsAppUrl(waSummary, true)}" target="_blank" rel="noopener noreferrer">💬 ${hi() ? 'WhatsApp शेयर करें' : 'Share via WhatsApp'}</a>
      </div>

      ${rangeBar()}

      <!-- Infographic BP Report matching Ref 11 -->
      <div class="dkd-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;border-bottom:1px solid var(--line);padding-bottom:8px;">
          <div>
            <div style="font-weight:800;font-size:1.06rem;color:var(--berry);">${hi() ? 'मेरी BP स्वास्थ्य रिपोर्ट' : 'My BP Health Report'}</div>
            <div class="dkd-muted">${hi() ? 'स्वयं दर्ज स्वास्थ्य सारांश • दिल का डॉक्टर®' : 'Self-Recorded Health Summary • Dil Ka Doctor®'}</div>
          </div>
          <span class="dkd-badge">${hi() ? 'कुल:' : 'Total:'} ${bpRows.length}</span>
        </div>

        <span class="dkd-badge" style="background:var(--berry);color:#fff;margin-bottom:8px;">${hi() ? 'वर्तमान BP स्थिति' : 'Current BP Status'}</span>
        <div class="dkd-grid-2" style="margin-bottom:12px;">
          <div style="background:#FAF0EE;border-radius:14px;padding:10px 12px;">
            <div class="dkd-muted">${hi() ? 'ताज़ा BP' : 'Latest BP'}</div>
            <div style="font-weight:800;font-size:1.08rem;color:var(--berry);">${latestBp ? latestBp.sys + ' / ' + latestBp.dia : (hi() ? 'दर्ज नहीं' : 'Not Recorded')}</div>
            <div class="dkd-muted" style="font-size:0.7rem;">${latestBp ? esc(latestBp.date + ' ' + (latestBp.time || '')) : ''}</div>
          </div>
          <div style="background:#EAF3EF;border-radius:14px;padding:10px 12px;">
            <div class="dkd-muted">${hi() ? 'ताज़ा पल्स' : 'Latest Pulse'}</div>
            <div style="font-weight:800;font-size:1.08rem;">${latestBp && latestBp.pulse ? latestBp.pulse + ' bpm' : (hi() ? 'दर्ज नहीं' : 'Not Recorded')}</div>
          </div>
          <div style="background:#EFEBF5;border-radius:14px;padding:10px 12px;">
            <div class="dkd-muted">${hi() ? 'औसत BP' : 'Average BP'}</div>
            <div style="font-weight:800;font-size:1.08rem;">${bpRows.length ? avg(bpRows.map((r) => r.sys)) + ' / ' + avg(bpRows.map((r) => r.dia)) : '—'}</div>
          </div>
          <div style="background:#FBF1E6;border-radius:14px;padding:10px 12px;">
            <div class="dkd-muted">${hi() ? 'कुल रीडिंग' : 'Readings'}</div>
            <div style="font-weight:800;font-size:1.08rem;">${bpRows.length}</div>
          </div>
        </div>

        ${bpRows.length ? `
          <span class="dkd-badge" style="background:var(--berry);color:#fff;margin-bottom:6px;">${hi() ? 'BP ट्रेंड' : 'BP Trend'}</span>
          ${svgLineChart(bpRows.slice(0, 14).reverse().map((r) => r.sys), bpRows.slice(0, 14).reverse().map((r) => r.dia), '#9E2B39', '#0B4F54', 'BP trend')}
        ` : ''}

        <div class="dkd-grid-2" style="margin-top:10px;">
          <div style="background:#FBF4E4;border-radius:14px;padding:10px;text-align:center;">
            <div class="dkd-muted">☀️ ${hi() ? 'सुबह (औसत)' : 'Morning (Avg)'}</div>
            <div style="font-weight:800;font-size:1rem;color:var(--berry);margin-top:4px;">${morn.length ? avg(morn.map((r) => r.sys)) + ' / ' + avg(morn.map((r) => r.dia)) : '—'}</div>
          </div>
          <div style="background:#EFEBF5;border-radius:14px;padding:10px;text-align:center;">
            <div class="dkd-muted">🌙 ${hi() ? 'शाम (औसत)' : 'Evening (Avg)'}</div>
            <div style="font-weight:800;font-size:1rem;color:var(--berry);margin-top:4px;">${eve.length ? avg(eve.map((r) => r.sys)) + ' / ' + avg(eve.map((r) => r.dia)) : '—'}</div>
          </div>
        </div>

        ${bpRows.length ? `
          <div style="display:flex;align-items:center;gap:14px;margin-top:14px;padding:12px;background:var(--ivory);border-radius:14px;">
            ${donutSvg(cLow, cMid, cHigh, bpRows.length)}
            <div style="font-size:0.78rem;line-height:1.7;">
              <div><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#2F855A;margin-right:6px;"></span>&lt; 130/80: <strong>${cLow}</strong></div>
              <div><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#D69E2E;margin-right:6px;"></span>130–139 / 80–89: <strong>${cMid}</strong></div>
              <div><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#C53030;margin-right:6px;"></span>≥ 140/90: <strong>${cHigh}</strong></div>
              <div class="dkd-muted" style="font-size:0.68rem;margin-top:2px;">${hi() ? 'यह केवल वितरण है — निदान नहीं।' : 'Distribution summary only — not a diagnosis.'}</div>
            </div>
          </div>
        ` : ''}

        <span class="dkd-badge" style="background:var(--berry);color:#fff;margin:14px 0 6px;">${hi() ? 'BP इतिहास' : 'BP Reading History'}</span>
        <table class="dkd-table">
          <thead><tr><th>${hi() ? 'तारीख' : 'Date'}</th><th>BP</th><th>${hi() ? 'पल्स' : 'Pulse'}</th><th>${hi() ? 'समय' : 'Period'}</th></tr></thead>
          <tbody>
            ${bpRows.slice(0, 15).map((r) => `<tr><td>${esc(r.date)}</td><td><strong>${r.sys}/${r.dia}</strong></td><td>${r.pulse || '—'}</td><td>${r.period === 'morning' ? (hi() ? 'सुबह' : 'AM') : (hi() ? 'शाम' : 'PM')}</td></tr>`).join('') || `<tr><td colspan="4">${hi() ? 'दर्ज नहीं' : 'Not Recorded'}</td></tr>`}
          </tbody>
        </table>
      </div>

      <div class="dkd-card">
        <span class="dkd-badge" style="background:var(--berry);color:#fff;margin-bottom:6px;">${hi() ? 'ब्लड शुगर और HbA1c' : 'Blood Sugar & HbA1c'}</span>
        <table class="dkd-table">
          <thead><tr><th>${hi() ? 'तारीख' : 'Date'}</th><th>${hi() ? 'मान' : 'Value'}</th><th>${hi() ? 'प्रकार' : 'Type'}</th></tr></thead>
          <tbody>
            ${sgRows.slice(0, 15).map((r) => `<tr><td>${esc(r.date)}</td><td>${r.value} ${esc(r.unit || 'mg/dL')}</td><td>${esc(r.type)}</td></tr>`).join('') || `<tr><td colspan="3">${hi() ? 'दर्ज नहीं' : 'Not Recorded'}</td></tr>`}
          </tbody>
        </table>
        ${hba1cs.length ? `<div style="margin-top:8px;font-size:0.84rem;"><strong>HbA1c:</strong> ${hba1cs.map((h) => `${h.value}% (${esc(h.date)})`).join(', ')}</div>` : ''}
      </div>

      <div class="dkd-card">
        <span class="dkd-badge" style="background:var(--berry);color:#fff;margin-bottom:6px;">${hi() ? 'सक्रिय दवाइयाँ (स्वयं दर्ज)' : 'Active Medicines (Self-Reported)'}</span>
        <p class="dkd-muted">${activeMeds.length ? activeMeds.map((m) => esc([m.brand, m.strength, m.dose, m.freq, m.timing, m.food].filter(Boolean).join(' • '))).join('<br/>') : (hi() ? 'दर्ज नहीं (बंद/पूर्ण दवाइयाँ डिफ़ॉल्ट रूप से शामिल नहीं हैं)' : 'Not Recorded (stopped/completed medicines excluded by default)')}</p>
      </div>

      <div class="dkd-safety-note" style="margin-top:12px;">
        <span>ℹ️</span>
        <span>${hi() ? 'यह रिपोर्ट स्वयं दर्ज की गई जानकारी पर आधारित है और चिकित्सकीय सलाह का विकल्प नहीं है।' : 'This is a self-recorded report from Dil Ka Doctor® for discussion with your doctor. It does not replace medical advice.'}</span>
      </div>

      <div class="dkd-card dkd-card-sage no-print" style="margin-top:12px;">
        <h3>${hi() ? 'बैकअप और डेटा नियंत्रण' : 'Backup & Local Data Controls'}</h3>
        <p class="dkd-muted" style="margin-bottom:10px;">${hi() ? 'चेतावनी: ब्राउज़र डेटा साफ़ करने या डिवाइस बदलने पर बैकअप के बिना स्थानीय डेटा खो सकता है।' : 'Warning: Local data can be lost if browser storage is cleared or you change devices without a backup.'}</p>
        <div class="dkd-btn-row">
          <button class="dkd-btn dkd-btn-soft dkd-btn-sm" id="expJsonBtn" type="button">⬇ ${hi() ? 'बैकअप डाउनलोड (JSON)' : 'Export Backup (JSON)'}</button>
          <label class="dkd-btn dkd-btn-soft dkd-btn-sm" style="cursor:pointer;">⬆ ${hi() ? 'बैकअप रीस्टोर' : 'Restore Backup'}<input type="file" id="impJsonInput" accept="application/json" style="display:none;" /></label>
          <button class="dkd-btn dkd-btn-outline dkd-btn-sm" id="clearDbBtn" type="button">🗑 ${hi() ? 'सारा डेटा हटाएँ' : 'Delete All Data'}</button>
        </div>
      </div>

      <div class="dkd-card dkd-card-lavender no-print">
        <h3>${hi() ? 'हृदय जोखिम आकलन (शैक्षिक)' : 'Heart Risk Assessment (Educational)'}</h3>
        <p class="dkd-muted" style="margin-bottom:8px;">${hi() ? 'यह निदान नहीं है और डॉक्टर के परामर्श का विकल्प नहीं है।' : 'Educational only — not a diagnosis or substitute for clinician assessment.'}</p>
        <a class="dkd-btn dkd-btn-soft dkd-btn-sm" href="./check.html?lang=${shell.getLang()}">${hi() ? 'जोखिम जाँच खोलें →' : 'Open Risk Check →'}</a>
      </div>
    `;

    bindRangeChips(box, () => renderReports(box));
    box.querySelector('#expJsonBtn').onclick = async () => {
      const payload = await db.exportBackup();
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'dil-ka-doctor-backup-' + today() + '.json';
      a.click();
    };
    box.querySelector('#impJsonInput').onchange = async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        const obj = JSON.parse(await f.text());
        await db.importBackup(obj);
        shell.showToast(hi() ? 'बैकअप रीस्टोर हो गया!' : 'Backup restored!');
        renderReports(box);
      } catch (err) {
        shell.showToast(hi() ? 'अमान्य बैकअप फ़ाइल' : 'Invalid backup file');
      }
    };
    box.querySelector('#clearDbBtn').onclick = () => {
      shell.confirmDialog({
        title: hi() ? 'सारा डायरी डेटा हटाएँ?' : 'Delete All Diary Data?',
        message: hi() ? 'यह आपके डिवाइस से सभी स्थानीय रीडिंग और दवाइयाँ हटा देगा।' : 'This permanently removes all local readings and medicines from this device.',
        onConfirm: async () => {
          await db.clearAll();
          shell.showToast(hi() ? 'सारा डेटा हटाया गया' : 'All local data deleted');
          renderReports(box);
        }
      });
    };
  }

  function bindDeletes(box, rerender) {
    box.querySelectorAll('[data-del]').forEach((btn) => {
      btn.onclick = async () => {
        await db.remove(btn.dataset.del, btn.dataset.id);
        shell.showToast(hi() ? 'हटाया गया' : 'Deleted');
        rerender();
      };
    });
  }

  async function renderActive() {
    const box = document.getElementById('diaryContent');
    if (activeTab === 'bp') return renderBP(box);
    if (activeTab === 'sugar') return renderSugar(box);
    if (activeTab === 'weight') return renderWeight(box);
    if (activeTab === 'pulse') return renderPulse(box);
    if (activeTab === 'meds') return renderMeds(box);
    if (activeTab === 'reports') return renderReports(box);
    return renderBP(box);
  }

  function renderTabs() {
    const tabs = [
      ['bp', 'BP'],
      ['sugar', hi() ? 'शुगर' : 'Sugar'],
      ['weight', hi() ? 'वज़न' : 'Weight'],
      ['pulse', hi() ? 'पल्स' : 'Pulse'],
      ['meds', hi() ? 'दवाइयाँ' : 'Medicines'],
      ['reports', hi() ? 'रिपोर्ट' : 'Reports']
    ];
    const bar = document.getElementById('diaryTabs');
    bar.innerHTML = tabs.map(([k, lbl]) => `<button class="dkd-tab ${activeTab === k ? 'active' : ''}" type="button" data-dtab="${k}">${lbl}</button>`).join('');
    bar.querySelectorAll('[data-dtab]').forEach((b) => {
      b.onclick = () => {
        activeTab = b.dataset.dtab;
        renderTabs();
        renderActive();
      };
    });
  }

  function init() {
    shell.init({ activeTab: 'diary', showBack: true });
    const updateTitles = () => {
      document.title = hi() ? 'मेरी स्वास्थ्य डायरी • Dil Ka Doctor®' : 'My Health Diary • Dil Ka Doctor®';
      document.getElementById('dTitle').textContent = hi() ? 'मेरी स्वास्थ्य डायरी' : 'My Health Diary';
      document.getElementById('dSub').textContent = hi()
        ? 'आपकी सभी रीडिंग केवल आपके इस डिवाइस (ऑफ़लाइन) में सुरक्षित रहती हैं।'
        : 'All readings stay privately on this device (offline IndexedDB).';
      renderTabs();
      renderActive();
    };
    shell.onLangChange(updateTitles);
    updateTitles();
  }

  global.DKD_DIARY_UI = { init };
})(window);
