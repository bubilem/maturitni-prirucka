(function () {
  'use strict';

  /* ==========================================================================
     Pomocné funkce pro barvy a WCAG 2.1 kontrast
     ========================================================================== */
  function hexToRgb(hex) {
    const clean = String(hex || '').replace('#', '').trim();
    const full = clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean;
    if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
    const num = parseInt(full, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }

  function rgbToHsl(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h /= 6;
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  }

  function relativeLuminance(r, g, b) {
    const toLinear = (c) => {
      const v = c / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  }

  function contrastRatio(rgb1, rgb2) {
    const l1 = relativeLuminance(rgb1.r, rgb1.g, rgb1.b);
    const l2 = relativeLuminance(rgb2.r, rgb2.g, rgb2.b);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  function wcagBadge(ratio) {
    if (ratio >= 7) return '<span class="wcag-pill pass">AAA ✓</span>';
    if (ratio >= 4.5) return '<span class="wcag-pill pass">AA ✓</span>';
    if (ratio >= 3) return '<span class="wcag-pill warn">Jen velký text</span>';
    return '<span class="wcag-pill fail">Nízký ✕</span>';
  }

  /* ==========================================================================
     Vykreslení a inicializace všech 7 offline nástrojů
     ========================================================================== */
  function render(container, tech, targetToolId, helpers) {
    const { escapeHtml, normalizeText, copyToClipboard } = helpers;
    const tools = tech.tools || [];
    const entities = tech.entities || [];
    const loremParagraphs = tech.loremParagraphs || [];

    function flashBtn(btn, label) {
      if (!btn) return;
      const orig = btn.getAttribute('data-orig-label') || btn.textContent;
      btn.setAttribute('data-orig-label', orig);
      btn.textContent = label || 'Zkopírováno!';
      btn.classList.add('copied');
      clearTimeout(btn._t);
      btn._t = setTimeout(() => {
        btn.textContent = orig;
        btn.classList.remove('copied');
      }, 1400);
    }

    let html = '';
    html += '<header class="tech-header">';
    html += '<div>';
    html +=
      '<h1><span class="tech-dot" style="width:11px;height:11px;background:' +
      escapeHtml(tech.gradient || tech.color || '#0891b2') +
      '"></span>' +
      escapeHtml(tech.name) +
      '</h1>';
    html += '<p>' + escapeHtml(tech.shortDesc || '') + '</p>';
    html += '</div></header>';

    // 1. HTML entity a symboly
    html += renderToolWrapper(tools[0], `
      <div class="tool-row-bar">
        <input type="search" id="t-ent-search" class="tool-input" placeholder="Hledat symbol nebo kód (např. copy, sipka, uvozovka, euro)…" autocomplete="off" spellcheck="false">
      </div>
      <div class="tool-pills" id="t-ent-cats"></div>
      <div class="entity-grid" id="t-ent-grid"></div>
    `, escapeHtml);

    // 2. Color Picker + WCAG kontrast
    const presets = ['#0284c7', '#2563eb', '#16a34a', '#dc2626', '#d97706', '#7c3aed', '#0f172a', '#64748b'];
    html += renderToolWrapper(tools[1], `
      <div class="color-tool-grid">
        <div class="color-controls">
          <div class="color-picker-row">
            <input type="color" id="t-color-native" class="color-native" value="#0284c7" aria-label="Vybrat barvu">
            <input type="text" id="t-color-hex-in" class="tool-input mono" value="#0284c7" maxlength="7" aria-label="HEX kód barvy">
            <div class="color-alpha-wrap">
              <label for="t-color-alpha">Průhlednost: <strong id="t-color-alpha-val">100 %</strong></label>
              <input type="range" id="t-color-alpha" min="0" max="100" value="100">
            </div>
          </div>
          <div class="color-presets">
            ${presets.map((c) => `<button type="button" class="color-swatch" data-preset-color="${c}" style="background:${c}" title="${c}" aria-label="Barva ${c}"></button>`).join('')}
          </div>
          <div class="color-outputs" id="t-color-outputs"></div>
        </div>
        <div class="color-wcag" id="t-color-wcag"></div>
      </div>
    `, escapeHtml);

    // 3. JSON validátor a formátovač
    html += renderToolWrapper(tools[2], `
      <div class="tool-toolbar">
        <div class="tool-btn-group">
          <button type="button" class="tool-btn primary" id="t-json-pretty">Formátovat</button>
          <button type="button" class="tool-btn" id="t-json-min">Minifikovat</button>
          <button type="button" class="tool-btn" id="t-json-sample">Ukázka</button>
        </div>
        <div class="tool-btn-group">
          <button type="button" class="tool-btn" id="t-json-copy">Kopírovat</button>
          <button type="button" class="tool-btn ghost" id="t-json-clear">Vymazat</button>
        </div>
      </div>
      <textarea id="t-json-input" class="tool-textarea mono" rows="7" placeholder='Vložte JSON, např. {"jmeno": "Jana", "body": 92}' spellcheck="false"></textarea>
      <div id="t-json-status" class="tool-status" hidden></div>
    `, escapeHtml);

    // 4. Převodník px <-> rem
    html += renderToolWrapper(tools[3], `
      <div class="pxrem-grid">
        <label class="tool-field">
          <span>Základní písmo (root px)</span>
          <input type="number" id="t-rem-base" class="tool-input mono" value="16" min="8" max="32">
        </label>
        <label class="tool-field">
          <span>Pixely (px)</span>
          <input type="number" id="t-rem-px" class="tool-input mono" value="24" step="1">
        </label>
        <label class="tool-field">
          <span>REM (rem)</span>
          <input type="number" id="t-rem-val" class="tool-input mono" value="1.5" step="0.125">
        </label>
        <div class="tool-field">
          <span>Kopírovat výsledek</span>
          <button type="button" class="tool-btn" id="t-rem-copy">Kopírovat 1.5rem</button>
        </div>
      </div>
      <div class="tool-presets-bar" id="t-rem-quick"></div>
    `, escapeHtml);

    // 5. Generátor Lorem Ipsum
    html += renderToolWrapper(tools[4], `
      <div class="tool-toolbar">
        <div class="tool-btn-group">
          <label class="tool-inline-field">Počet
            <select id="t-lorem-count" class="tool-select">
              <option value="1">1</option>
              <option value="2" selected>2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
          </label>
          <label class="tool-inline-field">Typ
            <select id="t-lorem-unit" class="tool-select">
              <option value="paragraphs" selected>Odstavce</option>
              <option value="sentences">Věty</option>
            </select>
          </label>
          <label class="tool-check">
            <input type="checkbox" id="t-lorem-html"> Obalit do <code>&lt;p&gt;</code>
          </label>
        </div>
        <button type="button" class="tool-btn" id="t-lorem-copy">Kopírovat</button>
      </div>
      <textarea id="t-lorem-out" class="tool-textarea" rows="5" readonly></textarea>
    `, escapeHtml);

    // 6. HTML & URL Encoder / Decoder
    html += renderToolWrapper(tools[5], `
      <div class="tool-toolbar">
        <div class="tool-segmented" role="group" aria-label="Režim kódování">
          <button type="button" class="seg-btn active" data-enc-mode="html">HTML entity</button>
          <button type="button" class="seg-btn" data-enc-mode="url">URL</button>
        </div>
        <div class="tool-btn-group">
          <button type="button" class="tool-btn" id="t-enc-encode">Zakódovat →</button>
          <button type="button" class="tool-btn" id="t-enc-decode">← Dekódovat</button>
          <button type="button" class="tool-btn" id="t-enc-copy">Kopírovat</button>
        </div>
      </div>
      <div class="encoder-grid">
        <textarea id="t-enc-in" class="tool-textarea mono" rows="4" placeholder='Vstup, např. <script>alert("XSS")</script>' spellcheck="false"></textarea>
        <textarea id="t-enc-out" class="tool-textarea mono" rows="4" placeholder="Výsledek…" readonly spellcheck="false"></textarea>
      </div>
    `, escapeHtml);

    // 7. Regex tester
    html += renderToolWrapper(tools[6], `
      <div class="regex-bar">
        <span class="regex-slash">/</span>
        <input type="text" id="t-re-pattern" class="tool-input mono" value="[0-9]{5}" placeholder="Regulární výraz…" spellcheck="false">
        <span class="regex-slash">/</span>
        <label class="tool-check"><input type="checkbox" id="t-re-g" checked> <code>g</code></label>
        <label class="tool-check"><input type="checkbox" id="t-re-i"> <code>i</code></label>
        <label class="tool-check"><input type="checkbox" id="t-re-m"> <code>m</code></label>
        <button type="button" class="tool-btn primary" id="t-re-run">Ověřit</button>
      </div>
      <div class="tool-presets-bar">
        <span class="tool-presets-label">Šablony:</span>
        <button type="button" class="tool-preset-chip" data-re-preset="[0-9]{5}">PSČ (5 číslic)</button>
        <button type="button" class="tool-preset-chip" data-re-preset="[\\w.-]+@[\\w.-]+\\.[a-z]{2,}">E-mail</button>
        <button type="button" class="tool-preset-chip" data-re-preset="\\d{4}-\\d{2}-\\d{2}">Datum YYYY-MM-DD</button>
        <button type="button" class="tool-preset-chip" data-re-preset="\\d+">Čísla</button>
      </div>
      <textarea id="t-re-text" class="tool-textarea mono" rows="3" spellcheck="false">PSČ: 11000, Brno 60200, e-mail: student@skola.cz, datum: 2026-05-18</textarea>
      <div id="t-re-status" class="tool-status"></div>
      <div id="t-re-preview" class="regex-preview mono"></div>
    `, escapeHtml);

    // 8. SVG Playground
    html += renderToolWrapper(tools[7], `
      <div class="tool-toolbar">
        <div class="tool-btn-group">
          <button type="button" class="tool-btn small" data-svg-add="rect">+ Obdélník</button>
          <button type="button" class="tool-btn small" data-svg-add="circle">+ Kruh</button>
          <button type="button" class="tool-btn small" data-svg-add="line">+ Čára</button>
          <button type="button" class="tool-btn small" data-svg-add="polygon">+ Trojúhelník</button>
          <button type="button" class="tool-btn small" data-svg-add="text">+ Text</button>
        </div>
        <div class="tool-btn-group">
          <label class="tool-check"><input type="checkbox" id="t-svg-grid" checked> Mřížka</label>
          <button type="button" class="tool-btn" id="t-svg-copy">Kopírovat SVG</button>
          <button type="button" class="tool-btn primary" id="t-svg-download">Stáhnout .svg</button>
        </div>
      </div>
      <div class="tool-presets-bar">
        <span class="tool-presets-label">Šablony:</span>
        <button type="button" class="tool-preset-chip" data-svg-tpl="badge">Odznak</button>
        <button type="button" class="tool-preset-chip" data-svg-tpl="arrow">Šipka</button>
        <button type="button" class="tool-preset-chip" data-svg-tpl="check">Fajfka</button>
        <button type="button" class="tool-preset-chip" data-svg-tpl="empty">Prázdné plátno</button>
      </div>
      <div class="svg-pg-grid">
        <textarea id="t-svg-code" class="tool-textarea mono" rows="10" spellcheck="false"></textarea>
        <div class="svg-pg-stage show-grid" id="t-svg-stage">
          <span class="svg-axis svg-axis-tl">0,0</span>
          <span class="svg-axis svg-axis-tr">100,0</span>
          <span class="svg-axis svg-axis-bl">0,100</span>
          <div class="svg-pg-preview" id="t-svg-preview"></div>
        </div>
      </div>
      <div id="t-svg-status" class="tool-status" hidden></div>
    `, escapeHtml);

    container.innerHTML = html;

    // Inicializace jednotlivých nástrojů
    initEntities(entities, { escapeHtml, normalizeText, copyToClipboard, flashBtn });
    initColorPicker({ escapeHtml, copyToClipboard, flashBtn });
    initJsonTool({ copyToClipboard, flashBtn });
    initPxRemTool({ copyToClipboard, flashBtn });
    initLoremTool(loremParagraphs, { copyToClipboard, flashBtn });
    initEncoderTool({ copyToClipboard, flashBtn });
    initRegexTool({ escapeHtml });
    initSvgPlayground({ copyToClipboard, flashBtn });

    if (targetToolId) {
      const targetEl = document.getElementById('card-' + targetToolId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        targetEl.classList.add('highlight-flash');
        setTimeout(() => targetEl.classList.remove('highlight-flash'), 1600);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function renderToolWrapper(meta, innerHtml, escapeHtml) {
    return (
      '<article class="item-card tool-card" id="card-' +
      escapeHtml(meta.id) +
      '" data-item-key="nastroje/' +
      escapeHtml(meta.id) +
      '">' +
      '<div class="item-header">' +
      '<div class="item-title-wrap">' +
      '<h2 class="item-title">' +
      escapeHtml(meta.title) +
      '</h2>' +
      '<p class="item-summary">' +
      escapeHtml(meta.summary) +
      '</p>' +
      '</div></div>' +
      '<div class="item-body">' +
      innerHtml +
      '</div></article>'
    );
  }

  /* --- 1. HTML entity --- */
  function initEntities(entities, { escapeHtml, normalizeText, copyToClipboard, flashBtn }) {
    const searchEl = document.getElementById('t-ent-search');
    const catsEl = document.getElementById('t-ent-cats');
    const gridEl = document.getElementById('t-ent-grid');
    if (!gridEl) return;

    const cats = ['Vše'];
    entities.forEach((e) => {
      if (cats.indexOf(e.cat) === -1) cats.push(e.cat);
    });
    let activeCat = 'Vše';

    catsEl.innerHTML = cats
      .map(
        (c) =>
          '<button type="button" class="scope-pill' +
          (c === activeCat ? ' active' : '') +
          '" data-ent-cat="' +
          escapeHtml(c) +
          '">' +
          escapeHtml(c) +
          '</button>'
      )
      .join('');

    function draw() {
      const q = normalizeText((searchEl.value || '').trim());
      const list = entities.filter((e) => {
        if (activeCat !== 'Vše' && e.cat !== activeCat) return false;
        if (!q) return true;
        return normalizeText(e.code + ' ' + e.name + ' ' + e.char + ' ' + e.cat).indexOf(q) !== -1;
      });

      if (!list.length) {
        gridEl.innerHTML = '<div class="search-hint-empty">Žádný symbol neodpovídá filtru.</div>';
        return;
      }

      gridEl.innerHTML = list
        .map(
          (e) =>
            '<div class="entity-tile">' +
            '<div class="entity-char">' +
            escapeHtml(e.preview || e.char) +
            '</div>' +
            '<div class="entity-name">' +
            escapeHtml(e.name) +
            '</div>' +
            '<div class="entity-btns">' +
            '<button type="button" class="entity-copy-code" data-copy-val="' +
            escapeHtml(e.code) +
            '" title="Zkopírovat HTML kód">' +
            escapeHtml(e.code) +
            '</button>' +
            '<button type="button" class="entity-copy-char" data-copy-val="' +
            escapeHtml(e.char) +
            '" title="Zkopírovat samotný znak">Znak</button>' +
            '</div></div>'
        )
        .join('');
    }

    catsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ent-cat]');
      if (!btn) return;
      activeCat = btn.getAttribute('data-ent-cat');
      catsEl.querySelectorAll('[data-ent-cat]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-ent-cat') === activeCat);
      });
      draw();
    });

    searchEl.addEventListener('input', draw);

    gridEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy-val]');
      if (!btn) return;
      copyToClipboard(btn.getAttribute('data-copy-val')).then(() => flashBtn(btn, '✓'));
    });

    draw();
  }

  /* --- 2. Color Picker + WCAG --- */
  function initColorPicker({ escapeHtml, copyToClipboard, flashBtn }) {
    const nativeEl = document.getElementById('t-color-native');
    const hexInEl = document.getElementById('t-color-hex-in');
    const alphaEl = document.getElementById('t-color-alpha');
    const alphaValEl = document.getElementById('t-color-alpha-val');
    const outEl = document.getElementById('t-color-outputs');
    const wcagEl = document.getElementById('t-color-wcag');
    if (!nativeEl) return;

    function update(hex) {
      const rgb = hexToRgb(hex);
      if (!rgb) return;
      const cleanHex = hex.startsWith('#') ? hex.toLowerCase() : '#' + hex.toLowerCase();
      const alphaPct = Number(alphaEl.value);
      const alpha = +(alphaPct / 100).toFixed(2);
      const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

      alphaValEl.textContent = alphaPct + ' %';
      const rgbaVal = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
      const formats = [
        { label: 'HEX', val: cleanHex },
        { label: 'RGB', val: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
        { label: 'RGBA', val: rgbaVal },
        { label: 'HSL', val: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` }
      ];

      outEl.innerHTML = formats
        .map(
          (f) =>
            '<div class="color-out-row">' +
            '<span class="color-out-label">' +
            f.label +
            '</span>' +
            '<code class="color-out-val">' +
            escapeHtml(f.val) +
            '</code>' +
            '<button type="button" class="tool-btn small" data-copy-color="' +
            escapeHtml(f.val) +
            '">Kopírovat</button></div>'
        )
        .join('');

      // Výpočet výsledné barvy po prolnutí přes bílé pozadí při průhlednosti < 1
      const blended = {
        r: Math.round(rgb.r * alpha + 255 * (1 - alpha)),
        g: Math.round(rgb.g * alpha + 255 * (1 - alpha)),
        b: Math.round(rgb.b * alpha + 255 * (1 - alpha))
      };
      const whiteRatio = contrastRatio(blended, { r: 255, g: 255, b: 255 });
      const darkRatio = contrastRatio(blended, { r: 15, g: 23, b: 42 });

      wcagEl.innerHTML =
        '<div class="wcag-checker">' +
        '<div class="wcag-box" style="background:' +
        escapeHtml(rgbaVal) +
        ';color:#ffffff">' +
        '<strong>Bílý text (#ffffff)</strong>' +
        '<div class="wcag-meta"><span>Kontrast ' +
        whiteRatio.toFixed(2) +
        ' : 1</span>' +
        wcagBadge(whiteRatio) +
        '</div></div></div>' +
        '<div class="wcag-checker">' +
        '<div class="wcag-box" style="background:' +
        escapeHtml(rgbaVal) +
        ';color:#0f172a">' +
        '<strong>Tmavý text (#0f172a)</strong>' +
        '<div class="wcag-meta"><span>Kontrast ' +
        darkRatio.toFixed(2) +
        ' : 1</span>' +
        wcagBadge(darkRatio) +
        '</div></div></div>';
    }

    nativeEl.addEventListener('input', () => {
      hexInEl.value = nativeEl.value;
      update(nativeEl.value);
    });

    hexInEl.addEventListener('input', () => {
      const val = hexInEl.value.trim();
      if (hexToRgb(val)) {
        const normalized = val.startsWith('#') ? val : '#' + val;
        if (normalized.length === 7) nativeEl.value = normalized;
        update(normalized);
      }
    });

    alphaEl.addEventListener('input', () => update(nativeEl.value));

    document.querySelectorAll('[data-preset-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = btn.getAttribute('data-preset-color');
        nativeEl.value = c;
        hexInEl.value = c;
        update(c);
      });
    });

    outEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy-color]');
      if (!btn) return;
      copyToClipboard(btn.getAttribute('data-copy-color')).then(() => flashBtn(btn));
    });

    update(nativeEl.value);
  }

  /* --- 3. JSON validátor & formátovač --- */
  function initJsonTool({ copyToClipboard, flashBtn }) {
    const input = document.getElementById('t-json-input');
    const status = document.getElementById('t-json-status');
    const btnPretty = document.getElementById('t-json-pretty');
    const btnMin = document.getElementById('t-json-min');
    const btnSample = document.getElementById('t-json-sample');
    const btnCopy = document.getElementById('t-json-copy');
    const btnClear = document.getElementById('t-json-clear');
    if (!input) return;

    function validate(reformatMode) {
      const raw = input.value.trim();
      if (!raw) {
        status.hidden = true;
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        if (reformatMode === 'pretty') input.value = JSON.stringify(parsed, null, 2);
        if (reformatMode === 'min') input.value = JSON.stringify(parsed);
        const info = Array.isArray(parsed)
          ? `pole (${parsed.length} prvků)`
          : typeof parsed === 'object' && parsed !== null
            ? `objekt (${Object.keys(parsed).length} klíčů)`
            : typeof parsed;
        status.hidden = false;
        status.className = 'tool-status ok';
        status.textContent = `✓ Platný JSON – ${info}`;
      } catch (err) {
        status.hidden = false;
        status.className = 'tool-status err';
        status.textContent = `✕ Chyba syntaxe JSON: ${err.message}`;
      }
    }

    input.addEventListener('input', () => validate(null));
    btnPretty.addEventListener('click', () => validate('pretty'));
    btnMin.addEventListener('click', () => validate('min'));
    btnSample.addEventListener('click', () => {
      input.value = JSON.stringify(
        [
          { id: 1, nazev: 'Sešit A4', cena: 35, skladem: true },
          { id: 2, nazev: 'Propiska modrá', cena: 49, skladem: false }
        ],
        null,
        2
      );
      validate(null);
    });
    btnCopy.addEventListener('click', () => {
      if (!input.value) return;
      copyToClipboard(input.value).then(() => flashBtn(btnCopy));
    });
    btnClear.addEventListener('click', () => {
      input.value = '';
      status.hidden = true;
    });
  }

  /* --- 4. Převodník px <-> rem --- */
  function initPxRemTool({ copyToClipboard, flashBtn }) {
    const baseEl = document.getElementById('t-rem-base');
    const pxEl = document.getElementById('t-rem-px');
    const remEl = document.getElementById('t-rem-val');
    const copyBtn = document.getElementById('t-rem-copy');
    const quickEl = document.getElementById('t-rem-quick');
    if (!baseEl) return;

    function fmt(n) {
      return Number(n.toFixed(4)).toString();
    }

    function drawQuick() {
      const base = Math.max(1, Number(baseEl.value) || 16);
      const vals = [12, 14, 16, 18, 20, 24, 32, 40, 48];
      quickEl.innerHTML =
        '<span class="tool-presets-label">Rychlé hodnoty:</span>' +
        vals
          .map((px) => {
            const r = fmt(px / base) + 'rem';
            return `<button type="button" class="tool-preset-chip mono" data-pxrem-copy="${r}"><strong>${px}px</strong> = ${r}</button>`;
          })
          .join('');
    }

    function updateCopyLabel() {
      const val = fmt(Number(remEl.value) || 0) + 'rem';
      copyBtn.setAttribute('data-orig-label', 'Kopírovat ' + val);
      copyBtn.textContent = 'Kopírovat ' + val;
    }

    pxEl.addEventListener('input', () => {
      const base = Math.max(1, Number(baseEl.value) || 16);
      remEl.value = fmt((Number(pxEl.value) || 0) / base);
      updateCopyLabel();
    });

    remEl.addEventListener('input', () => {
      const base = Math.max(1, Number(baseEl.value) || 16);
      pxEl.value = fmt((Number(remEl.value) || 0) * base);
      updateCopyLabel();
    });

    baseEl.addEventListener('input', () => {
      const base = Math.max(1, Number(baseEl.value) || 16);
      remEl.value = fmt((Number(pxEl.value) || 0) / base);
      updateCopyLabel();
      drawQuick();
    });

    copyBtn.addEventListener('click', () => {
      const val = fmt(Number(remEl.value) || 0) + 'rem';
      copyToClipboard(val).then(() => flashBtn(copyBtn));
    });

    quickEl.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-pxrem-copy]');
      if (!chip) return;
      copyToClipboard(chip.getAttribute('data-pxrem-copy')).then(() => flashBtn(chip, '✓ Zkopírováno'));
    });

    drawQuick();
    updateCopyLabel();
  }

  /* --- 5. Lorem Ipsum --- */
  function initLoremTool(paragraphs, { copyToClipboard, flashBtn }) {
    const countEl = document.getElementById('t-lorem-count');
    const unitEl = document.getElementById('t-lorem-unit');
    const htmlEl = document.getElementById('t-lorem-html');
    const outEl = document.getElementById('t-lorem-out');
    const copyBtn = document.getElementById('t-lorem-copy');
    if (!outEl) return;

    const allSentences = paragraphs
      .join(' ')
      .split(/(?<=\.)\s+/)
      .filter(Boolean);

    function generate() {
      const n = Number(countEl.value) || 2;
      const wrapP = htmlEl.checked;
      if (unitEl.value === 'sentences') {
        const text = allSentences.slice(0, n).join(' ');
        outEl.value = wrapP ? `<p>${text}</p>` : text;
      } else {
        const list = paragraphs.slice(0, n);
        outEl.value = wrapP
          ? list.map((p) => `<p>${p}</p>`).join('\n')
          : list.join('\n\n');
      }
    }

    countEl.addEventListener('change', generate);
    unitEl.addEventListener('change', generate);
    htmlEl.addEventListener('change', generate);
    copyBtn.addEventListener('click', () => {
      copyToClipboard(outEl.value).then(() => flashBtn(copyBtn));
    });

    generate();
  }

  /* --- 6. HTML & URL Encoder / Decoder --- */
  function initEncoderTool({ copyToClipboard, flashBtn }) {
    const inEl = document.getElementById('t-enc-in');
    const outEl = document.getElementById('t-enc-out');
    const btnEnc = document.getElementById('t-enc-encode');
    const btnDec = document.getElementById('t-enc-decode');
    const btnCopy = document.getElementById('t-enc-copy');
    if (!inEl) return;

    let mode = 'html';

    function encodeHtml(str) {
      return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function decodeHtml(str) {
      const ta = document.createElement('textarea');
      ta.innerHTML = str;
      return ta.value;
    }

    document.querySelectorAll('[data-enc-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-enc-mode');
        document.querySelectorAll('[data-enc-mode]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-enc-mode') === mode);
        });
      });
    });

    btnEnc.addEventListener('click', () => {
      outEl.value = mode === 'html' ? encodeHtml(inEl.value) : encodeURIComponent(inEl.value);
    });

    btnDec.addEventListener('click', () => {
      try {
        outEl.value = mode === 'html' ? decodeHtml(inEl.value) : decodeURIComponent(inEl.value);
      } catch (_err) {
        outEl.value = 'Chyba: neplatně zakódovaný URL řetězec.';
      }
    });

    btnCopy.addEventListener('click', () => {
      if (!outEl.value) return;
      copyToClipboard(outEl.value).then(() => flashBtn(btnCopy));
    });
  }

  /* --- 7. Regex tester --- */
  function initRegexTool({ escapeHtml }) {
    const patEl = document.getElementById('t-re-pattern');
    const gEl = document.getElementById('t-re-g');
    const iEl = document.getElementById('t-re-i');
    const mEl = document.getElementById('t-re-m');
    const textEl = document.getElementById('t-re-text');
    const statusEl = document.getElementById('t-re-status');
    const previewEl = document.getElementById('t-re-preview');
    const runBtn = document.getElementById('t-re-run');
    if (!patEl) return;

    function run() {
      const pat = patEl.value;
      const text = textEl.value;
      const flags = (gEl.checked ? 'g' : '') + (iEl.checked ? 'i' : '') + (mEl.checked ? 'm' : '');

      if (!pat) {
        statusEl.className = 'tool-status';
        statusEl.textContent = 'Zadejte regulární výraz.';
        previewEl.innerHTML = escapeHtml(text);
        return;
      }

      let re;
      try {
        re = new RegExp(pat, flags);
      } catch (err) {
        statusEl.className = 'tool-status err';
        statusEl.textContent = '✕ Neplatný regulární výraz: ' + err.message;
        previewEl.innerHTML = escapeHtml(text);
        return;
      }

      let matches = 0;
      let out = '';
      let lastIdx = 0;

      if (re.global) {
        let m;
        while ((m = re.exec(text)) !== null) {
          matches++;
          out += escapeHtml(text.slice(lastIdx, m.index));
          out += '<mark>' + escapeHtml(m[0]) + '</mark>';
          lastIdx = re.lastIndex;
          if (m[0].length === 0) re.lastIndex++;
          if (matches > 500) break;
        }
        out += escapeHtml(text.slice(lastIdx));
      } else {
        const m = re.exec(text);
        if (m) {
          matches = 1;
          out =
            escapeHtml(text.slice(0, m.index)) +
            '<mark>' +
            escapeHtml(m[0]) +
            '</mark>' +
            escapeHtml(text.slice(m.index + m[0].length));
        } else {
          out = escapeHtml(text);
        }
      }

      statusEl.className = matches ? 'tool-status ok' : 'tool-status';
      statusEl.textContent = matches ? `✓ Nalezeno shod: ${matches}` : 'Žádná shoda.';
      previewEl.innerHTML = out;
    }

    [patEl, gEl, iEl, mEl, textEl].forEach((el) => el.addEventListener('input', run));
    if (runBtn) runBtn.addEventListener('click', run);
    document.querySelectorAll('[data-re-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        patEl.value = btn.getAttribute('data-re-preset');
        run();
      });
    });

    run();
  }

  /* --- 8. SVG Playground --- */
  function initSvgPlayground({ copyToClipboard, flashBtn }) {
    const codeEl = document.getElementById('t-svg-code');
    const stageEl = document.getElementById('t-svg-stage');
    const previewEl = document.getElementById('t-svg-preview');
    const gridEl = document.getElementById('t-svg-grid');
    const statusEl = document.getElementById('t-svg-status');
    const copyBtn = document.getElementById('t-svg-copy');
    const dlBtn = document.getElementById('t-svg-download');
    if (!codeEl) return;

    const templates = {
      badge: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">\n  <rect x="8" y="8" width="84" height="84" rx="18" fill="#0284c7" />\n  <circle cx="50" cy="50" r="24" fill="none" stroke="#ffffff" stroke-width="6" />\n  <circle cx="50" cy="50" r="7" fill="#ffffff" />\n</svg>`,
      arrow: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">\n  <path d="M 18 50 L 78 50 M 54 26 L 78 50 L 54 74" fill="none" stroke="#0284c7" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />\n</svg>`,
      check: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">\n  <circle cx="50" cy="50" r="42" fill="#16a34a" />\n  <path d="M 30 52 L 44 66 L 72 36" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />\n</svg>`,
      empty: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">\n  \n</svg>`
    };

    const snippets = {
      rect: '  <rect x="20" y="20" width="60" height="40" rx="6" fill="#0284c7" />',
      circle: '  <circle cx="50" cy="50" r="22" fill="#16a34a" />',
      line: '  <line x1="15" y1="85" x2="85" y2="85" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />',
      polygon: '  <polygon points="50,15 82,78 18,78" fill="#d97706" />',
      text: '  <text x="50" y="56" fill="#0f172a" font-size="20" font-family="sans-serif" font-weight="700" text-anchor="middle">SVG</text>'
    };

    function sanitizeSvg(raw) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(raw, 'image/svg+xml');
      const parseErr = doc.querySelector('parsererror');
      if (parseErr) {
        return { error: 'Neplatná XML/SVG syntaxe (zkontrolujte uzavření tagů a uvozovky).' };
      }
      const root = doc.documentElement;
      if (!root || root.tagName.toLowerCase() !== 'svg') {
        return { error: 'Kořenový prvek musí být <svg ...>.' };
      }
      doc.querySelectorAll('script, foreignObject').forEach((n) => n.remove());
      doc.querySelectorAll('*').forEach((el) => {
        Array.from(el.attributes).forEach((attr) => {
          if (/^on/i.test(attr.name) || /javascript:/i.test(attr.value)) {
            el.removeAttribute(attr.name);
          }
        });
      });
      return { svg: new XMLSerializer().serializeToString(root) };
    }

    function renderPreview() {
      const raw = codeEl.value.trim();
      if (!raw) {
        previewEl.innerHTML = '';
        statusEl.hidden = true;
        return;
      }
      const res = sanitizeSvg(raw);
      if (res.error) {
        statusEl.hidden = false;
        statusEl.className = 'tool-status err';
        statusEl.textContent = '✕ ' + res.error;
        return;
      }
      statusEl.hidden = true;
      previewEl.innerHTML = res.svg;
    }

    codeEl.value = templates.badge;
    renderPreview();

    codeEl.addEventListener('input', renderPreview);

    gridEl.addEventListener('change', () => {
      stageEl.classList.toggle('show-grid', gridEl.checked);
    });

    document.querySelectorAll('[data-svg-tpl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-svg-tpl');
        if (templates[key]) {
          codeEl.value = templates[key];
          renderPreview();
        }
      });
    });

    document.querySelectorAll('[data-svg-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-svg-add');
        const snippet = snippets[key];
        if (!snippet) return;
        const current = codeEl.value;
        const closeIdx = current.lastIndexOf('</svg>');
        if (closeIdx !== -1) {
          codeEl.value =
            current.slice(0, closeIdx).replace(/\s*$/, '\n') +
            snippet +
            '\n' +
            current.slice(closeIdx);
        } else {
          codeEl.value = current + '\n' + snippet;
        }
        renderPreview();
      });
    });

    copyBtn.addEventListener('click', () => {
      if (!codeEl.value.trim()) return;
      copyToClipboard(codeEl.value).then(() => flashBtn(copyBtn));
    });

    dlBtn.addEventListener('click', () => {
      const content = codeEl.value.trim();
      if (!content) return;
      const blob = new Blob([content], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'obrazek.svg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      flashBtn(dlBtn, 'Staženo ✓');
    });
  }

  window.MANUAL_TOOLS = { render };
})();
