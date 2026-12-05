(function () {
  'use strict';

  /* ==========================================================================
     1. Pomocné nástroje (file:// bezpečný storage, schránka, HTML escape)
     ========================================================================== */
  const memoryStorage = {};

  const storage = {
    get(key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw !== null ? JSON.parse(raw) : fallback;
      } catch (_err) {
        return Object.prototype.hasOwnProperty.call(memoryStorage, key)
          ? memoryStorage[key]
          : fallback;
      }
    },
    set(key, value) {
      memoryStorage[key] = value;
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (_err) {
        // Fallback už uložen v memoryStorage
      }
    }
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderVisual(name) {
    if (name === 'css-box-model') {
      return (
        '<div class="visual-box" aria-label="Názorné schéma CSS Box Modelu">' +
          '<div class="bm-layer bm-margin">' +
            '<span class="bm-label">margin <em>(vnější okraj – průhledný)</em></span>' +
            '<div class="bm-layer bm-border">' +
              '<span class="bm-label">border <em>(rámeček prvku)</em></span>' +
              '<div class="bm-layer bm-padding">' +
                '<span class="bm-label">padding <em>(vnitřní odsazení – má pozadí prvku)</em></span>' +
                '<div class="bm-content"><strong>obsah (content)</strong><span>width × height</span></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
    if (name === 'css-flexbox') {
      return (
        '<div class="visual-box flex-visual" aria-label="Názorné schéma Flexbox zarovnání">' +
          '<div class="flex-demo-row">' +
            '<span class="flex-demo-label">justify-content: flex-start</span>' +
            '<div class="flex-demo-track jc-start"><span class="flex-demo-box">1</span><span class="flex-demo-box">2</span><span class="flex-demo-box">3</span></div>' +
          '</div>' +
          '<div class="flex-demo-row">' +
            '<span class="flex-demo-label">justify-content: center</span>' +
            '<div class="flex-demo-track jc-center"><span class="flex-demo-box">1</span><span class="flex-demo-box">2</span><span class="flex-demo-box">3</span></div>' +
          '</div>' +
          '<div class="flex-demo-row">' +
            '<span class="flex-demo-label">justify-content: space-between</span>' +
            '<div class="flex-demo-track jc-between"><span class="flex-demo-box">1</span><span class="flex-demo-box">2</span><span class="flex-demo-box">3</span></div>' +
          '</div>' +
        '</div>'
      );
    }
    return '';
  }

  function renderInlineText(str) {
    const codeSlots = [];
    const withSlots = escapeHtml(str).replace(/`([^`]+)`/g, (_m, inner) => {
      const idx = codeSlots.length;
      codeSlots.push('<code>' + inner + '</code>');
      return '\x00CODE' + idx + '\x00';
    });

    const formatted = withSlots
      .replace(/\[([^\]]+)\]\((#[a-z0-9/_-]+)\)/gi, '<a href="$2" class="inline-anchor">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\s][^*]*?)\*/g, '<em>$1</em>');

    return formatted.replace(/\x00CODE(\d+)\x00/g, (_m, i) => codeSlots[Number(i)]);
  }

  function normalizeText(str) {
    return String(str == null ? '' : str)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise((resolve, reject) => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (ok) resolve();
        else reject(new Error('Copy command failed'));
      } catch (err) {
        document.body.removeChild(textarea);
        reject(err);
      }
    });
  }

  /* Zvýraznění hledaných výrazů s podporou české diakritiky */
  function highlightSearchTerms(text, rawTerms) {
    const source = String(text == null ? '' : text);
    const terms = rawTerms.filter(Boolean);
    if (!terms.length || !source) return escapeHtml(source);

    const normChars = [];
    const indexMap = [];
    for (let i = 0; i < source.length; i++) {
      const n = source[i].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      for (let j = 0; j < n.length; j++) {
        normChars.push(n[j]);
        indexMap.push(i);
      }
    }
    const normStr = normChars.join('');
    const ranges = [];

    for (const term of terms) {
      let pos = 0;
      while ((pos = normStr.indexOf(term, pos)) !== -1) {
        const startOrig = indexMap[pos];
        const endOrig = indexMap[pos + term.length - 1] + 1;
        ranges.push([startOrig, endOrig]);
        pos += term.length;
      }
    }

    if (!ranges.length) return escapeHtml(source);

    ranges.sort((a, b) => a[0] - b[0]);
    const merged = [ranges[0]];
    for (let i = 1; i < ranges.length; i++) {
      const prev = merged[merged.length - 1];
      if (ranges[i][0] <= prev[1]) {
        prev[1] = Math.max(prev[1], ranges[i][1]);
      } else {
        merged.push(ranges[i]);
      }
    }

    let result = '';
    let cursor = 0;
    for (const [start, end] of merged) {
      result += escapeHtml(source.slice(cursor, start));
      result += '<mark>' + escapeHtml(source.slice(start, end)) + '</mark>';
      cursor = end;
    }
    result += escapeHtml(source.slice(cursor));
    return result;
  }

  /* ==========================================================================
     2. Vlastní single-pass zvýrazňovač syntaxe
     ========================================================================== */
  const SYNTAX_RULES = {
    sql: {
      regex: /(--[^\n]*|\/\*[\s\S]*?\*\/)|('(?:''|[^'])*')|(\b\d+(?:\.\d+)?\b)|\b(SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|ALTER|ADD|MODIFY|DROP|IF|EXISTS|NOT|NULL|PRIMARY|KEY|FOREIGN|REFERENCES|UNIQUE|DEFAULT|AUTO_INCREMENT|AUTOINCREMENT|UNSIGNED|CHECK|CURRENT_TIMESTAMP|INDEX|ON|CASCADE|RESTRICT|JOIN|INNER|LEFT|RIGHT|OUTER|AS|AND|OR|IN|LIKE|BETWEEN|IS|ORDER|BY|ASC|DESC|LIMIT|OFFSET|GROUP|HAVING|DISTINCT|UNION|ALL|CASE|WHEN|THEN|ELSE|END|INT|INTEGER|TINYINT|SMALLINT|BIGINT|VARCHAR|CHAR|TEXT|DECIMAL|NUMERIC|FLOAT|DOUBLE|BOOLEAN|DATE|TIME|DATETIME|TIMESTAMP|ENUM|COUNT|SUM|AVG|MIN|MAX|ROUND|CONCAT|LOWER|UPPER|NOW|CURDATE|YEAR|MONTH|DAY)\b/gi,
      classify(m) {
        if (m[1]) return 'tok-comment';
        if (m[2]) return 'tok-string';
        if (m[3]) return 'tok-number';
        if (m[4]) return 'tok-keyword';
        return null;
      }
    },
    js: {
      regex: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|\b(const|let|var|function|return|if|else|for|of|in|while|do|switch|case|break|continue|try|catch|finally|throw|new|class|extends|constructor|super|this|static|get|set|async|await|true|false|null|undefined|typeof|instanceof|import|export|default)\b|(\b[a-zA-Z_$][\w$]*(?=\s*\())/g,
      classify(m) {
        if (m[1]) return 'tok-comment';
        if (m[2]) return 'tok-string';
        if (m[3]) return 'tok-number';
        if (m[4]) return 'tok-keyword';
        if (m[5]) return 'tok-func';
        return null;
      }
    },
    php: {
      regex: /(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\$[a-zA-Z_]\w*)|(\b\d+(?:\.\d+)?\b)|\b(php|echo|print|return|if|elseif|else|foreach|for|while|switch|case|break|continue|function|class|abstract|interface|extends|implements|public|private|protected|static|readonly|parent|self|new|try|catch|finally|throw|require|require_once|include|include_once|true|false|null|as|array|exit|die|isset|empty)\b|(\b[a-zA-Z_]\w*(?=\s*\())/g,
      classify(m) {
        if (m[1]) return 'tok-comment';
        if (m[2]) return 'tok-string';
        if (m[3]) return 'tok-var';
        if (m[4]) return 'tok-number';
        if (m[5]) return 'tok-keyword';
        if (m[6]) return 'tok-func';
        return null;
      }
    },
    python: {
      regex: /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|f?"(?:\\.|[^"\\])*"|f?'(?:\\.|[^'\\])*')|(@[a-zA-Z_]\w*)|(\b\d+(?:\.\d+)?\b)|\b(def|class|return|if|elif|else|for|in|while|break|continue|pass|try|except|finally|raise|with|as|import|from|True|False|None|and|or|not|is|lambda|yield|self|cls|super)\b|(\b[a-zA-Z_]\w*(?=\s*\())/g,
      classify(m) {
        if (m[1]) return 'tok-comment';
        if (m[2]) return 'tok-string';
        if (m[3]) return 'tok-attr';
        if (m[4]) return 'tok-number';
        if (m[5]) return 'tok-keyword';
        if (m[6]) return 'tok-func';
        return null;
      }
    },
    css: {
      regex: /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(@[a-z-]+)|(--[a-zA-Z0-9-]+)|(\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|fr|s|ms|deg)?\b)|(#[0-9a-fA-F]{3,8}\b)|([a-z-]+(?=\s*:))/g,
      classify(m) {
        if (m[1]) return 'tok-comment';
        if (m[2]) return 'tok-string';
        if (m[3]) return 'tok-keyword';
        if (m[4]) return 'tok-var';
        if (m[5] || m[6]) return 'tok-number';
        if (m[7]) return 'tok-attr';
        return null;
      }
    },
    html: {
      regex: /(<!--[\s\S]*?-->)|(<\/?[a-zA-Z!][a-zA-Z0-9-]*)|(\s[a-zA-Z-:]+(?==))|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\/?>)/g,
      classify(m) {
        if (m[1]) return 'tok-comment';
        if (m[2] || m[5]) return 'tok-tag';
        if (m[3]) return 'tok-attr';
        if (m[4]) return 'tok-string';
        return null;
      }
    },
    bash: {
      regex: /(#[^\n]*)|("(?:\\.|[^"\\])*"|'[^']*')|(\$[a-zA-Z_]\w*|\$\{[^}]+\})|(\s--?[a-zA-Z0-9-]+)|\b(cd|ls|pwd|mkdir|touch|cp|mv|rm|cat|head|tail|less|find|grep|zip|unzip|tar|chmod|clear|history|php|python3|python|mysql|node|sudo|echo)\b/g,
      classify(m) {
        if (m[1]) return 'tok-comment';
        if (m[2]) return 'tok-string';
        if (m[3]) return 'tok-var';
        if (m[4]) return 'tok-attr';
        if (m[5]) return 'tok-keyword';
        return null;
      }
    },
    markdown: {
      regex: /^(#{1,6}\s[^\n]*)|(```[^\n]*)|(`[^`]+`)|(\*\*[^*]+\*\*|__[^_]+__)|(\[[^\]]+\]\([^)]+\))/gm,
      classify(m) {
        if (m[1]) return 'tok-keyword';
        if (m[2] || m[3]) return 'tok-string';
        if (m[4]) return 'tok-attr';
        if (m[5]) return 'tok-func';
        return null;
      }
    }
  };

  function highlightCode(code, lang) {
    const text = String(code == null ? '' : code);
    const key = String(lang || 'text').toLowerCase();
    const rule = SYNTAX_RULES[key === 'svg' ? 'html' : key];
    if (!rule) return escapeHtml(text);

    const re = new RegExp(rule.regex.source, rule.regex.flags);
    let out = '';
    let lastIndex = 0;
    let match;

    while ((match = re.exec(text)) !== null) {
      if (match.index > lastIndex) {
        out += escapeHtml(text.slice(lastIndex, match.index));
      }
      const cls = rule.classify(match);
      const tokenText = escapeHtml(match[0]);
      out += cls ? '<span class="' + cls + '">' + tokenText + '</span>' : tokenText;
      lastIndex = re.lastIndex;
      if (match[0].length === 0) re.lastIndex++;
    }

    if (lastIndex < text.length) {
      out += escapeHtml(text.slice(lastIndex));
    }
    return out;
  }

  /* ==========================================================================
     3. SVG ikony
     ========================================================================== */
  const ICON_SUN =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';

  const ICON_MOON =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

  /* ==========================================================================
     4. Stav aplikace a indexování dat
     ========================================================================== */
  const rawData = window.MANUAL_DATA || {};
  const technologies = Object.keys(rawData)
    .map((k) => rawData[k])
    .sort((a, b) => (a.order || 99) - (b.order || 99));

  const techMap = {};
  const flatItems = [];

  for (const tech of technologies) {
    techMap[tech.id] = tech;
    let totalCount = 0;

    if (tech.type === 'glossary' && Array.isArray(tech.terms)) {
      tech.terms.sort((a, b) => a.term.localeCompare(b.term, 'cs'));
      for (const entry of tech.terms) {
        totalCount++;
        flatItems.push({
          key: tech.id + '/' + entry.id,
          techId: tech.id,
          techName: tech.name,
          techBadge: tech.badge || tech.name,
          techColor: tech.gradient || tech.color || '#f59e0b',
          sectionId: 'slovnik',
          sectionTitle: entry.category || 'Slovník',
          item: {
            id: entry.id,
            title: entry.term + (entry.full ? ' – ' + entry.full : ''),
            summary: entry.desc,
            explanation: entry.desc,
            keywords: entry.keywords || []
          },
          _normTitle: normalizeText(entry.term + ' ' + (entry.full || '')),
          _normKeywords: normalizeText((entry.keywords || []).join(' ') + ' ' + (entry.category || '')),
          _normSummary: normalizeText(entry.desc || ''),
          _normExtra: ''
        });
      }
      tech._itemCount = totalCount;
      continue;
    }

    if (tech.type === 'tools' && Array.isArray(tech.tools)) {
      for (const tool of tech.tools) {
        totalCount++;
        flatItems.push({
          key: tech.id + '/' + tool.id,
          techId: tech.id,
          techName: tech.name,
          techBadge: tech.badge || tech.name,
          techColor: tech.gradient || tech.color || '#0891b2',
          sectionId: 'nastroje',
          sectionTitle: 'Offline nástroje',
          item: {
            id: tool.id,
            title: tool.title,
            summary: tool.summary,
            explanation: tool.summary,
            keywords: tool.keywords || []
          },
          _normTitle: normalizeText(tool.title),
          _normKeywords: normalizeText((tool.keywords || []).join(' ')),
          _normSummary: normalizeText(tool.summary || ''),
          _normExtra: ''
        });
      }
      tech._itemCount = totalCount;
      continue;
    }

    for (const section of tech.sections || []) {
      for (const item of section.items || []) {
        totalCount++;
        const tableText = item.table
          ? [item.table.headers.join(' '), ...item.table.rows.map((r) => r.join(' '))].join(' ')
          : '';
        const tabsCode = Array.isArray(item.codeTabs)
          ? item.codeTabs.map((t) => (t.label || t.lang || '') + ' ' + (t.code || '')).join('\n')
          : '';
        flatItems.push({
          key: tech.id + '/' + item.id,
          techId: tech.id,
          techName: tech.name,
          techBadge: tech.badge || tech.name,
          techColor: tech.color || '#0284c7',
          sectionId: section.id,
          sectionTitle: section.title,
          item,
          _normTitle: normalizeText(item.title),
          _normKeywords: normalizeText((item.keywords || []).join(' ')),
          _normSummary: normalizeText((item.summary || '') + ' ' + (item.explanation || '')),
          _normExtra: normalizeText(
            (item.code || '') + ' ' + tabsCode + ' ' + (item.tip || '') + ' ' + (item.warning || '') + ' ' + tableText
          )
        });
      }
    }
    tech._itemCount = totalCount;
  }

  const DEFAULT_SIDEBAR_WIDTH = 272;
  const MIN_SIDEBAR_WIDTH = 200;
  const MAX_SIDEBAR_WIDTH = 460;

  const state = {
    theme: storage.get('manual_theme', null),
    preferredCodeLang: storage.get('manual_code_lang', 'python'),
    sidebarCollapsed: Boolean(storage.get('manual_sidebar_collapsed', false)),
    sidebarWidth: Number(storage.get('manual_sidebar_width', DEFAULT_SIDEBAR_WIDTH)) || DEFAULT_SIDEBAR_WIDTH,
    pinned: storage.get('manual_pinned', []),
    recent: storage.get('manual_recent', []),
    openTechs: new Set(technologies.length === 1 ? [technologies[0].id] : []),
    currentTechId: null,
    currentItemId: null,
    activeVisibleItemId: null,
    scrollSpyLockUntil: 0,
    searchOpen: false,
    searchQuery: '',
    searchScope: 'all',
    searchSelectedIndex: -1,
    lastSearchResults: []
  };

  /* ==========================================================================
     5. DOM reference
     ========================================================================== */
  const elSidebar = document.getElementById('sidebar');
  const elSidebarResizer = document.getElementById('sidebar-resizer');
  const elBackdrop = document.getElementById('sidebar-backdrop');
  const elSidebarToggle = document.getElementById('sidebar-toggle');
  const elThemeToggle = document.getElementById('theme-toggle');
  const elThemeIconWrap = document.getElementById('theme-icon-wrap');
  const elBreadcrumb = document.getElementById('topbar-breadcrumb');
  const elNav = document.getElementById('sidebar-nav');
  const elContent = document.getElementById('content-root');
  const elRightPanel = document.getElementById('right-panel');
  const elBackToTop = document.getElementById('back-to-top');

  const elSearchTrigger = document.getElementById('search-trigger');
  const elSearchModal = document.getElementById('search-modal');
  const elSearchBackdrop = document.getElementById('search-modal-backdrop');
  const elSearchInput = document.getElementById('search-input');
  const elSearchClear = document.getElementById('search-clear');
  const elSearchCloseBtn = document.getElementById('search-close-btn');
  const elSearchScope = document.getElementById('search-scope');
  const elScopeCurrentBtn = document.getElementById('scope-current-btn');
  const elSearchResultsBody = document.getElementById('search-results-body');

  /* ==========================================================================
     6. Motiv, šířka obsahu a stav postranního panelu
     ========================================================================== */
  function applyTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    state.theme = resolved;
    document.documentElement.setAttribute('data-theme', resolved);
    storage.set('manual_theme', resolved);
    elThemeIconWrap.innerHTML = resolved === 'dark' ? ICON_SUN : ICON_MOON;
    elThemeToggle.title = resolved === 'dark' ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim';
  }

  function initTheme() {
    if (state.theme === 'dark' || state.theme === 'light') {
      applyTheme(state.theme);
      return;
    }
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }

  function clampSidebarWidth(width) {
    return Math.min(MAX_SIDEBAR_WIDTH, Math.max(MIN_SIDEBAR_WIDTH, Math.round(width)));
  }

  function applySidebarWidth(width, persist) {
    const clamped = clampSidebarWidth(width);
    state.sidebarWidth = clamped;
    document.documentElement.style.setProperty('--sidebar-width', clamped + 'px');
    if (persist) {
      storage.set('manual_sidebar_width', clamped);
    }
  }

  function applyDesktopSidebar(collapsed) {
    state.sidebarCollapsed = Boolean(collapsed);
    document.body.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
    elSidebarToggle.classList.toggle('active', !state.sidebarCollapsed);
    storage.set('manual_sidebar_collapsed', state.sidebarCollapsed);
  }

  function isMobileView() {
    return window.innerWidth <= 960;
  }

  function openMobileSidebar() {
    elSidebar.classList.add('mobile-open');
    elBackdrop.classList.add('open');
  }

  function closeMobileSidebar() {
    elSidebar.classList.remove('mobile-open');
    elBackdrop.classList.remove('open');
  }

  /* ==========================================================================
     7. Připnuté záložky (vč. odepínání ze seznamu) a naposledy zobrazené
     ========================================================================== */
  function isPinned(key) {
    return state.pinned.indexOf(key) !== -1;
  }

  function syncCardPinButtons(key) {
    const pinned = isPinned(key);
    elContent.querySelectorAll('[data-pin-key]').forEach((btn) => {
      if (btn.getAttribute('data-pin-key') === key) {
        btn.classList.toggle('pinned', pinned);
        btn.textContent = pinned ? '★ Připnuto' : '☆ Připnout';
      }
    });
  }

  function togglePin(key) {
    const idx = state.pinned.indexOf(key);
    if (idx === -1) state.pinned.unshift(key);
    else state.pinned.splice(idx, 1);
    storage.set('manual_pinned', state.pinned);
    renderSidebar();
    renderRightPanel();
    syncCardPinButtons(key);
  }

  function unpinKey(key) {
    const idx = state.pinned.indexOf(key);
    if (idx === -1) return;
    state.pinned.splice(idx, 1);
    storage.set('manual_pinned', state.pinned);
    renderSidebar();
    renderRightPanel();
    syncCardPinButtons(key);
  }

  function clearAllPins() {
    const previous = state.pinned.slice();
    state.pinned = [];
    storage.set('manual_pinned', state.pinned);
    renderSidebar();
    renderRightPanel();
    previous.forEach(syncCardPinButtons);
  }

  function recordRecent(key) {
    const filtered = state.recent.filter((k) => k !== key);
    filtered.unshift(key);
    state.recent = filtered.slice(0, 5);
    storage.set('manual_recent', state.recent);
  }

  function findFlatItem(key) {
    return flatItems.find((entry) => entry.key === key) || null;
  }

  /* ==========================================================================
     8. Vykreslení postranního panelu a pravého mini-obsahu
     ========================================================================== */
  function renderSidebar() {
    const activeHome = !state.currentTechId;
    let html = '';

    html +=
      '<a href="#home" class="nav-home-link' +
      (activeHome ? ' active' : '') +
      '"><span>Přehled technologií</span></a>';

    // Připnuté záložky (na široké obrazovce skryté v levém panelu a zobrazené v pravém panelu)
    const validPinned = state.pinned.map(findFlatItem).filter(Boolean);
    if (validPinned.length) {
      html += '<div class="sidebar-pins-fallback">';
      html += '<div class="nav-group-head">';
      html += '<span class="nav-group-title">Připnuté záložky</span>';
      if (validPinned.length >= 2) {
        html += '<button type="button" class="nav-clear-pins" data-clear-pins>Vymazat</button>';
      }
      html += '</div>';
      html += '<ul class="nav-pinned-list">';
      for (const entry of validPinned) {
        html += '<li class="nav-pinned-row">';
        html +=
          '<a href="#' +
          escapeHtml(entry.key) +
          '" class="nav-pinned-link" title="' +
          escapeHtml(entry.item.title) +
          '">' +
          '<span class="nav-pinned-text">' +
          escapeHtml(entry.item.title) +
          '</span>' +
          '<span class="nav-pinned-badge">' +
          escapeHtml(entry.techBadge) +
          '</span></a>';
        html +=
          '<button type="button" class="nav-unpin-btn" data-unpin-key="' +
          escapeHtml(entry.key) +
          '" aria-label="Odepnout ' +
          escapeHtml(entry.item.title) +
          '" title="Odepnout záložku">&times;</button>';
        html += '</li>';
      }
      html += '</ul></div>';
    }

    // Seznam technologií
    html += '<div class="nav-group-head"><span class="nav-group-title">Technologie (' + technologies.length + ')</span></div>';
    for (const tech of technologies) {
      if (tech.type === 'glossary') {
        const isGlossaryActive = state.currentTechId === tech.id;
        html += '<div class="nav-tech nav-tech-flat" style="--tech-color:' + escapeHtml(tech.color || '#4f46e5') + '">';
        html += '<div class="nav-tech-row">';
        html += '<span class="nav-tech-spacer" aria-hidden="true"></span>';
        html +=
          '<a href="#' +
          escapeHtml(tech.id) +
          '" class="nav-tech-link' +
          (isGlossaryActive ? ' active' : '') +
          '">' +
          '<span class="nav-tech-left">' +
          '<span class="tech-dot" style="background:' +
          escapeHtml(tech.gradient || tech.color || '#f59e0b') +
          '"></span>' +
          '<span>' +
          escapeHtml(tech.name) +
          '</span></span>' +
          '<span class="nav-count">' +
          tech._itemCount +
          '</span></a>';
        html += '</div></div>';
        continue;
      }

      const isOpen = state.openTechs.has(tech.id);
      const isTechActive = state.currentTechId === tech.id && !state.currentItemId;

      html += '<div class="nav-tech' + (isOpen ? ' open' : '') + '" style="--tech-color:' + escapeHtml(tech.color || '#0284c7') + '">';
      html += '<div class="nav-tech-row">';
      html +=
        '<button type="button" class="nav-tech-toggle" data-toggle-tech="' +
        escapeHtml(tech.id) +
        '" aria-label="Rozbalit ' +
        escapeHtml(tech.name) +
        '" aria-expanded="' +
        (isOpen ? 'true' : 'false') +
        '">▶</button>';
      html +=
        '<a href="#' +
        escapeHtml(tech.id) +
        '" class="nav-tech-link' +
        (isTechActive ? ' active' : '') +
        '">' +
        '<span class="nav-tech-left">' +
        '<span class="tech-dot" style="background:' +
        escapeHtml(tech.gradient || tech.color || '#0284c7') +
        '"></span>' +
        '<span>' +
        escapeHtml(tech.name) +
        '</span></span>' +
        '<span class="nav-count">' +
        tech._itemCount +
        '</span></a>';
      html += '</div>';

      html += '<ul class="nav-sublist">';
      if (tech.type === 'tools' && Array.isArray(tech.tools)) {
        for (const tool of tech.tools) {
          const activeId = state.activeVisibleItemId || state.currentItemId;
          const isItemActive = state.currentTechId === tech.id && activeId === tool.id;
          html +=
            '<li><a href="#' +
            escapeHtml(tech.id + '/' + tool.id) +
            '" class="nav-item-link' +
            (isItemActive ? ' active' : '') +
            '" data-nav-item="' +
            escapeHtml(tech.id + '/' + tool.id) +
            '">' +
            escapeHtml(tool.title) +
            '</a></li>';
        }
      } else {
        for (const section of tech.sections || []) {
          html += '<li class="nav-section-label">' + escapeHtml(section.title) + '</li>';
          for (const item of section.items || []) {
            const activeId = state.activeVisibleItemId || state.currentItemId;
            const isItemActive =
              state.currentTechId === tech.id && activeId === item.id;
            html +=
              '<li><a href="#' +
              escapeHtml(tech.id + '/' + item.id) +
              '" class="nav-item-link' +
              (isItemActive ? ' active' : '') +
              '" data-nav-item="' +
              escapeHtml(tech.id + '/' + item.id) +
              '">' +
              escapeHtml(item.title) +
              '</a></li>';
          }
        }
      }
      html += '</ul></div>';
    }

    elNav.innerHTML = html;
  }

  function renderRightPanel() {
    const validPinned = state.pinned.map(findFlatItem).filter(Boolean);
    const validRecent = state.recent.map(findFlatItem).filter(Boolean);

    if (!validPinned.length && !validRecent.length) {
      elRightPanel.hidden = true;
      elRightPanel.innerHTML = '';
      return;
    }

    let html = '';

    if (validPinned.length) {
      html += '<div class="right-panel-section">';
      html += '<div class="right-panel-head">';
      html += '<span class="right-panel-title">Připnuté záložky</span>';
      if (validPinned.length >= 2) {
        html += '<button type="button" class="nav-clear-pins" data-clear-pins>Vymazat</button>';
      }
      html += '</div>';
      html += '<ul class="nav-pinned-list">';
      for (const entry of validPinned) {
        html += '<li class="nav-pinned-row">';
        html +=
          '<a href="#' +
          escapeHtml(entry.key) +
          '" class="nav-pinned-link" title="' +
          escapeHtml(entry.item.title) +
          '">' +
          '<span class="tech-dot" style="background:' +
          escapeHtml(entry.techColor) +
          '"></span>' +
          '<span class="nav-pinned-text">' +
          escapeHtml(entry.item.title) +
          '</span>' +
          '<span class="nav-pinned-badge">' +
          escapeHtml(entry.techBadge) +
          '</span></a>';
        html +=
          '<button type="button" class="nav-unpin-btn" data-unpin-key="' +
          escapeHtml(entry.key) +
          '" aria-label="Odepnout ' +
          escapeHtml(entry.item.title) +
          '" title="Odepnout záložku">&times;</button>';
        html += '</li>';
      }
      html += '</ul></div>';
    }

    if (validRecent.length) {
      html += '<div class="right-panel-section">';
      html += '<div class="right-panel-head"><span class="right-panel-title">Naposledy zobrazené</span></div>';
      html += '<ul class="right-recent-list">';
      for (const entry of validRecent) {
        html +=
          '<li><a href="#' +
          escapeHtml(entry.key) +
          '" class="right-recent-link" title="' +
          escapeHtml(entry.item.title) +
          '">' +
          '<span class="tech-dot" style="background:' +
          escapeHtml(entry.techColor) +
          '"></span>' +
          '<span class="right-recent-text">' +
          escapeHtml(entry.item.title) +
          '</span></a></li>';
      }
      html += '</ul></div>';
    }

    elRightPanel.innerHTML = html;
    elRightPanel.hidden = false;
  }

  /* ==========================================================================
     9. Vykreslení domovské obrazovky
     ========================================================================== */
  function renderHome() {
    elBreadcrumb.textContent = '';
    renderRightPanel();

    let html = '';
    html += '<section class="home-hero">';
    html += '<h1>Offline maturitní vývojářská příručka</h1>';
    html +=
      '<p>Rychlá referenční dokumentace základní syntaxe, atomických stavebních bloků, ladění a přehledových taháků. Funguje plně offline bez internetu.</p>';
    html += '</section>';

    html += '<div class="shortcut-bar">';
    html += '<span><kbd>Ctrl+K</kbd> nebo <kbd>/</kbd> vyhledávání (i bez diakritiky)</span>';
    html += '<span><kbd>B</kbd> skrýt / zobrazit levý panel</span>';
    html += '<span><kbd>Esc</kbd> zavřít vyhledávání</span>';
    html += '</div>';

    const validRecent = state.recent.map(findFlatItem).filter(Boolean);
    if (validRecent.length) {
      html += '<h2 class="home-section-title">Naposledy zobrazené</h2>';
      html += '<div class="recent-list">';
      for (const entry of validRecent) {
        html +=
          '<a href="#' +
          escapeHtml(entry.key) +
          '" class="recent-pill">' +
          '<span class="tech-dot" style="background:' +
          escapeHtml(entry.techColor) +
          '"></span>' +
          '<span>' +
          escapeHtml(entry.item.title) +
          '</span></a>';
      }
      html += '</div>';
    }

    html += '<h2 class="home-section-title">Kategorie technologií</h2>';
    html += '<div class="tech-grid">';
    for (const tech of technologies) {
      html +=
        '<a href="#' +
        escapeHtml(tech.id) +
        '" class="tech-card" style="--card-accent:' +
        escapeHtml(tech.gradient || tech.color || '#0284c7') +
        '">' +
        '<div class="tech-card-head">' +
        '<h2>' +
        escapeHtml(tech.name) +
        '</h2>' +
        '<span class="tech-badge">' +
        escapeHtml(tech.badge || tech.name) +
        '</span>' +
        '</div>' +
        '<p>' +
        escapeHtml(tech.shortDesc || '') +
        '</p>' +
        '<div class="tech-card-meta">' +
        (tech.type === 'glossary'
          ? tech._itemCount + ' pojmů a zkratek · A–Z'
          : tech.type === 'tools'
            ? tech._itemCount + ' interaktivních nástrojů'
            : tech._itemCount + ' karet · ' + (tech.sections ? tech.sections.length : 0) + ' sekce') +
        '</div></a>';
    }
    html += '</div>';

    elContent.innerHTML = html;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ==========================================================================
     10. Vykreslení detailu technologie
     ========================================================================== */
  function renderTechnology(techId, targetItemId) {
    const tech = techMap[techId];
    if (!tech) {
      renderHome();
      return;
    }

    if (tech.type === 'glossary') {
      renderGlossary(tech, targetItemId);
      return;
    }

    if (tech.type === 'tools' && window.MANUAL_TOOLS) {
      elBreadcrumb.textContent = tech.name;
      renderRightPanel();
      window.MANUAL_TOOLS.render(elContent, tech, targetItemId, {
        escapeHtml,
        normalizeText,
        copyToClipboard
      });
      if (!targetItemId) updateScrollSpy(true);
      return;
    }

    elBreadcrumb.textContent = tech.name;
    renderRightPanel();

    let html = '';
    html += '<header class="tech-header">';
    html += '<div>';
    html +=
      '<h1><span class="tech-dot" style="width:11px;height:11px;background:' +
      escapeHtml(tech.color || '#0284c7') +
      '"></span>' +
      escapeHtml(tech.name) +
      '</h1>';
    html += '<p>' + escapeHtml(tech.shortDesc || '') + '</p>';
    html += '</div>';
    html += '<div class="tech-actions">';
    html += '<button type="button" class="btn-secondary" id="toggle-all-cards" data-collapsed="false">Sbalit karty</button>';
    html += '</div>';
    html += '</header>';

    html += '<div class="toc-bar">';
    for (const section of tech.sections || []) {
      html +=
        '<a href="#section-' +
        escapeHtml(section.id) +
        '" class="toc-link" data-scroll-section="section-' +
        escapeHtml(section.id) +
        '">' +
        escapeHtml(section.title) +
        '</a>';
    }
    html += '</div>';

    for (const section of tech.sections || []) {
      html += '<section class="manual-section">';
      html +=
        '<h2 class="section-heading" id="section-' +
        escapeHtml(section.id) +
        '">' +
        escapeHtml(section.title) +
        '</h2>';

      for (const item of section.items || []) {
        const key = tech.id + '/' + item.id;
        const pinned = isPinned(key);

        html += '<article class="item-card" id="card-' + escapeHtml(item.id) + '" data-item-key="' + escapeHtml(key) + '">';
        html += '<div class="item-header">';
        html += '<div class="item-title-wrap">';
        html += '<h3 class="item-title">' + escapeHtml(item.title) + '</h3>';
        if (item.summary) {
          html += '<p class="item-summary">' + renderInlineText(item.summary) + '</p>';
        }
        html += '</div>';

        html += '<div class="item-controls">';
        html +=
          '<button type="button" class="item-btn' +
          (pinned ? ' pinned' : '') +
          '" data-pin-key="' +
          escapeHtml(key) +
          '" title="Připnout kartu do levého panelu">' +
          (pinned ? '★ Připnuto' : '☆ Připnout') +
          '</button>';
        html +=
          '<button type="button" class="item-btn" data-collapse-card="card-' +
          escapeHtml(item.id) +
          '" aria-expanded="true">Sbalit</button>';
        html += '</div>';
        html += '</div>';

        html += '<div class="item-body">';
        if (item.explanation) {
          html += '<p class="item-explanation">' + renderInlineText(item.explanation) + '</p>';
        }

        if (item.visual) {
          html += renderVisual(item.visual);
        }

        if (Array.isArray(item.codeTabs) && item.codeTabs.length) {
          const activeLang = item.codeTabs.some((t) => t.lang === state.preferredCodeLang)
            ? state.preferredCodeLang
            : item.codeTabs[0].lang;
          html += '<div class="code-block code-block-tabbed">';
          html += '<div class="code-header">';
          html += '<div class="code-tabs" role="tablist" aria-label="Výběr programovacího jazyka">';
          for (const tab of item.codeTabs) {
            const isAct = tab.lang === activeLang;
            html +=
              '<button type="button" role="tab" class="code-tab-btn' +
              (isAct ? ' active' : '') +
              '" data-code-tab="' +
              escapeHtml(tab.lang) +
              '" aria-selected="' +
              (isAct ? 'true' : 'false') +
              '">' +
              escapeHtml(tab.label || tab.lang) +
              '</button>';
          }
          html += '</div>';
          html += '<button type="button" class="copy-btn" data-copy-code>Kopírovat</button>';
          html += '</div>';
          for (const tab of item.codeTabs) {
            const isAct = tab.lang === activeLang;
            html +=
              '<pre class="code-tab-pane' +
              (isAct ? ' active' : '') +
              '" data-tab-pane="' +
              escapeHtml(tab.lang) +
              '"' +
              (isAct ? '' : ' hidden') +
              '><code>' +
              highlightCode(tab.code, tab.lang) +
              '</code></pre>';
          }
          html += '</div>';
        } else if (item.code) {
          const lang = item.lang || tech.id;
          html += '<div class="code-block">';
          html += '<div class="code-header">';
          html += '<span class="code-lang">' + escapeHtml(lang) + '</span>';
          html += '<button type="button" class="copy-btn" data-copy-code>Kopírovat</button>';
          html += '</div>';
          html += '<pre><code>' + highlightCode(item.code, lang) + '</code></pre>';
          html += '</div>';
        }

        if (item.output) {
          html += '<div class="output-block">';
          html += '<div class="output-label">Ukázkový výstup</div>';
          html += '<pre>' + escapeHtml(item.output) + '</pre>';
          html += '</div>';
        }

        if (item.table && item.table.headers && item.table.rows) {
          html += '<div class="table-wrap"><table class="ref-table"><thead><tr>';
          for (const h of item.table.headers) {
            html += '<th>' + renderInlineText(h) + '</th>';
          }
          html += '</tr></thead><tbody>';
          for (const row of item.table.rows) {
            html += '<tr>';
            for (const cell of row) {
              html += '<td>' + renderInlineText(cell) + '</td>';
            }
            html += '</tr>';
          }
          html += '</tbody></table></div>';
        }

        if (item.tip) {
          html +=
            '<div class="callout callout-tip"><strong>Tip:</strong> ' +
            renderInlineText(item.tip) +
            '</div>';
        }

        if (item.warning) {
          html +=
            '<div class="callout callout-warning"><strong>Pozor:</strong> ' +
            renderInlineText(item.warning) +
            '</div>';
        }

        html += '</div></article>';
      }
      html += '</section>';
    }

    elContent.innerHTML = html;

    if (targetItemId) {
      scrollToCard(targetItemId);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
      updateScrollSpy(true);
    }
  }

  function setActiveNavItem(techId, itemId) {
    if (!techId || !itemId) return;
    if (state.activeVisibleItemId === itemId) return;
    state.activeVisibleItemId = itemId;

    elNav.querySelectorAll('.nav-item-link.active').forEach((el) => {
      el.classList.remove('active');
    });
    elNav.querySelectorAll('.nav-tech-link.active').forEach((el) => {
      el.classList.remove('active');
    });

    const targetLink = elNav.querySelector('[data-nav-item="' + techId + '/' + itemId + '"]');
    if (targetLink) {
      targetLink.classList.add('active');
      if (elNav.scrollHeight > elNav.clientHeight) {
        targetLink.scrollIntoView({ block: 'nearest' });
      }
    }
  }

  let scrollSpyRaf = 0;
  function updateScrollSpy(force) {
    if (!state.currentTechId) return;
    if (!force && Date.now() < state.scrollSpyLockUntil) return;

    const cards = elContent.querySelectorAll('.item-card');
    if (!cards.length) return;

    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    let chosenCard = cards[0];

    if (atBottom) {
      chosenCard = cards[cards.length - 1];
    } else {
      const threshold = 150;
      for (let i = 0; i < cards.length; i++) {
        if (cards[i].getBoundingClientRect().top <= threshold) {
          chosenCard = cards[i];
        } else {
          break;
        }
      }
    }

    const key = chosenCard.getAttribute('data-item-key') || '';
    const itemId = key.split('/')[1];
    if (itemId) {
      setActiveNavItem(state.currentTechId, itemId);
    }
  }

  function scrollToCard(itemId) {
    const targetEl = document.getElementById('card-' + itemId);
    if (!targetEl) return;
    state.scrollSpyLockUntil = Date.now() + 650;
    setActiveNavItem(state.currentTechId, itemId);
    targetEl.classList.remove('collapsed');
    const collapseBtn = targetEl.querySelector('[data-collapse-card]');
    if (collapseBtn) {
      collapseBtn.textContent = 'Sbalit';
      collapseBtn.setAttribute('aria-expanded', 'true');
    }
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    targetEl.classList.add('highlight-flash');
    setTimeout(() => targetEl.classList.remove('highlight-flash'), 1600);
  }

  /* ==========================================================================
     10b. Vykreslení a filtrace IT/DEV slovníku
     ========================================================================== */
  const glossaryState = {
    query: '',
    letter: 'ALL',
    category: 'ALL'
  };

  function getTermLetter(term) {
    const ch = normalizeText(term).trim().charAt(0).toUpperCase();
    return /[A-Z]/.test(ch) ? ch : '#';
  }

  function renderGlossary(tech, targetTermId) {
    elBreadcrumb.textContent = tech.name;
    renderRightPanel();

    const terms = tech.terms || [];
    const categories = [];
    const lettersSet = new Set();
    for (const t of terms) {
      lettersSet.add(getTermLetter(t.term));
      if (t.category && categories.indexOf(t.category) === -1) {
        categories.push(t.category);
      }
    }
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

    if (targetTermId) {
      glossaryState.query = '';
      glossaryState.letter = 'ALL';
      glossaryState.category = 'ALL';
    }

    let html = '';
    html += '<header class="tech-header">';
    html += '<div>';
    html +=
      '<h1><span class="tech-dot" style="width:11px;height:11px;background:' +
      escapeHtml(tech.gradient || tech.color || '#f59e0b') +
      '"></span>' +
      escapeHtml(tech.name) +
      '</h1>';
    html += '<p>' + escapeHtml(tech.shortDesc || '') + '</p>';
    html += '</div>';
    html += '<div class="glossary-counter" id="glossary-counter"></div>';
    html += '</header>';

    html += '<div class="glossary-toolbar">';
    html += '<div class="glossary-search-wrap">';
    html +=
      '<input type="search" id="glossary-filter-input" class="glossary-search-input" placeholder="Filtrovat pojem nebo zkratku (např. CRUD, XSS, API, relace)…" value="' +
      escapeHtml(glossaryState.query) +
      '" autocomplete="off" spellcheck="false">';
    html += '<button type="button" class="glossary-reset-btn" id="glossary-reset-btn" hidden>Resetovat filtr</button>';
    html += '</div>';

    html += '<div class="glossary-cats" id="glossary-cats">';
    html +=
      '<button type="button" class="scope-pill' +
      (glossaryState.category === 'ALL' ? ' active' : '') +
      '" data-g-cat="ALL">Vše</button>';
    for (const cat of categories) {
      html +=
        '<button type="button" class="scope-pill' +
        (glossaryState.category === cat ? ' active' : '') +
        '" data-g-cat="' +
        escapeHtml(cat) +
        '">' +
        escapeHtml(cat) +
        '</button>';
    }
    html += '</div>';

    html += '<div class="glossary-alpha" id="glossary-alpha">';
    html +=
      '<button type="button" class="alpha-btn' +
      (glossaryState.letter === 'ALL' ? ' active' : '') +
      '" data-g-letter="ALL">Vše</button>';
    for (const l of alphabet) {
      const hasTerms = lettersSet.has(l);
      html +=
        '<button type="button" class="alpha-btn' +
        (glossaryState.letter === l ? ' active' : '') +
        '" data-g-letter="' +
        l +
        '"' +
        (hasTerms ? '' : ' disabled') +
        '>' +
        l +
        '</button>';
    }
    html += '</div>';
    html += '</div>';

    html += '<div id="glossary-list-root"></div>';

    elContent.innerHTML = html;
    renderGlossaryList(tech);

    if (targetTermId) {
      const targetEl = document.getElementById('term-' + targetTermId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetEl.classList.add('highlight-flash');
        setTimeout(() => targetEl.classList.remove('highlight-flash'), 1800);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function renderGlossaryList(tech) {
    const listRoot = document.getElementById('glossary-list-root');
    const counterEl = document.getElementById('glossary-counter');
    const resetBtn = document.getElementById('glossary-reset-btn');
    if (!listRoot) return;

    const allTerms = tech.terms || [];
    const normQuery = normalizeText(glossaryState.query.trim());
    const qTerms = normQuery ? normQuery.split(/\s+/).filter(Boolean) : [];

    const filtered = allTerms.filter((t) => {
      if (glossaryState.category !== 'ALL' && t.category !== glossaryState.category) return false;
      if (glossaryState.letter !== 'ALL' && getTermLetter(t.term) !== glossaryState.letter) return false;
      if (qTerms.length) {
        const hay = normalizeText(
          t.term + ' ' + (t.full || '') + ' ' + t.desc + ' ' + (t.keywords || []).join(' ')
        );
        if (!qTerms.every((w) => hay.indexOf(w) !== -1)) return false;
      }
      return true;
    });

    if (counterEl) {
      counterEl.textContent = 'Zobrazeno ' + filtered.length + ' z ' + allTerms.length + ' pojmů';
    }
    if (resetBtn) {
      resetBtn.hidden =
        !glossaryState.query.trim() &&
        glossaryState.letter === 'ALL' &&
        glossaryState.category === 'ALL';
    }

    if (!filtered.length) {
      listRoot.innerHTML =
        '<div class="empty-state"><h2>Žádný pojem neodpovídá filtru</h2><p>Zkuste jiný výraz nebo klikněte na „Resetovat filtr“.</p></div>';
      return;
    }

    let html = '';
    let currentLetter = '';
    for (const entry of filtered) {
      const letter = getTermLetter(entry.term);
      if (letter !== currentLetter) {
        if (currentLetter) html += '</div>';
        currentLetter = letter;
        html += '<div class="glossary-letter-heading">' + escapeHtml(letter) + '</div>';
        html += '<div class="glossary-group">';
      }

      html += '<article class="glossary-card" id="term-' + escapeHtml(entry.id) + '">';
      html += '<div class="glossary-card-head">';
      html += '<div class="glossary-term-wrap">';
      html +=
        '<strong class="glossary-term">' +
        (qTerms.length ? highlightSearchTerms(entry.term, qTerms) : escapeHtml(entry.term)) +
        '</strong>';
      if (entry.full) {
        html +=
          '<span class="glossary-full">' +
          (qTerms.length ? highlightSearchTerms(entry.full, qTerms) : escapeHtml(entry.full)) +
          '</span>';
      }
      html += '</div>';
      if (entry.category) {
        html += '<span class="glossary-cat-badge">' + escapeHtml(entry.category) + '</span>';
      }
      html += '</div>';
      html +=
        '<p class="glossary-desc">' +
        (qTerms.length ? highlightSearchTerms(entry.desc, qTerms) : renderInlineText(entry.desc)) +
        '</p>';
      if (entry.link) {
        html +=
          '<div class="glossary-more"><a href="' +
          escapeHtml(entry.link) +
          '">→ Otevřít v příručce</a></div>';
      }
      html += '</article>';
    }
    if (currentLetter) html += '</div>';

    listRoot.innerHTML = html;
  }

  /* ==========================================================================
     11. Command Palette – modální vyhledávání
     ========================================================================== */
  function updateSearchScopeUI() {
    if (state.currentTechId && techMap[state.currentTechId]) {
      elSearchScope.hidden = false;
      elScopeCurrentBtn.textContent = 'Jen ' + techMap[state.currentTechId].name;
    } else {
      elSearchScope.hidden = true;
      state.searchScope = 'all';
    }
    elSearchScope.querySelectorAll('.scope-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.scope === state.searchScope);
    });
  }

  function openSearchModal() {
    state.searchOpen = true;
    elSearchModal.hidden = false;
    document.body.classList.add('modal-open');
    updateSearchScopeUI();
    runSearch(elSearchInput.value);
    setTimeout(() => {
      elSearchInput.focus();
      elSearchInput.select();
    }, 10);
  }

  function closeSearchModal() {
    state.searchOpen = false;
    elSearchModal.hidden = true;
    document.body.classList.remove('modal-open');
  }

  function findCodeMatchLine(code, terms) {
    if (!code) return '';
    const lines = code.split('\n');
    for (const line of lines) {
      const normLine = normalizeText(line);
      if (terms.some((t) => normLine.indexOf(t) !== -1)) {
        return line.trim();
      }
    }
    return '';
  }

  function runSearch(query) {
    const trimmed = query.trim();
    state.searchQuery = trimmed;
    state.searchSelectedIndex = -1;
    elSearchClear.hidden = !trimmed;

    if (!trimmed) {
      const recentEntries = state.recent.map(findFlatItem).filter(Boolean);
      state.lastSearchResults = recentEntries;
      renderSearchEmptyState(recentEntries);
      return;
    }

    const terms = normalizeText(trimmed).split(/\s+/).filter(Boolean);
    const pool =
      state.searchScope === 'current' && state.currentTechId
        ? flatItems.filter((e) => e.techId === state.currentTechId)
        : flatItems;

    const scored = [];
    for (const entry of pool) {
      const combined =
        entry._normTitle + ' ' + entry._normKeywords + ' ' + entry._normSummary + ' ' + entry._normExtra;
      let allMatch = true;
      let score = 0;

      for (const term of terms) {
        if (combined.indexOf(term) === -1) {
          allMatch = false;
          break;
        }
        if (entry._normTitle.indexOf(term) !== -1) {
          score += 100;
          if (entry._normTitle.indexOf(term) === 0) score += 40;
        }
        if (entry._normKeywords.indexOf(term) !== -1) score += 60;
        if (entry._normSummary.indexOf(term) !== -1) score += 30;
        if (entry._normExtra.indexOf(term) !== -1) score += 15;
      }

      if (allMatch) scored.push({ entry, score });
    }

    scored.sort((a, b) => b.score - a.score);
    state.lastSearchResults = scored.map((s) => s.entry);
    if (state.lastSearchResults.length) {
      state.searchSelectedIndex = 0;
    }
    renderSearchResults(terms, state.lastSearchResults);
  }

  function renderSearchEmptyState(recentEntries) {
    if (!recentEntries.length) {
      elSearchResultsBody.innerHTML =
        '<div class="search-hint-empty">Začněte psát název příkazu, klíčové slovo nebo téma (např. <code>join</code>, <code>cizi klic</code>, <code>null</code>).</div>';
      return;
    }

    let html = '<div class="nav-group-head" style="padding:4px 8px 8px;"><span class="nav-group-title">Naposledy zobrazené</span></div>';
    recentEntries.forEach((entry, idx) => {
      html +=
        '<a href="#' +
        escapeHtml(entry.key) +
        '" class="search-result-card" data-result-index="' +
        idx +
        '">' +
        '<div class="search-result-top">' +
        '<span class="tech-dot" style="background:' +
        escapeHtml(entry.techColor) +
        '"></span><strong>' +
        escapeHtml(entry.techName) +
        '</strong><span>›</span><span>' +
        escapeHtml(entry.sectionTitle) +
        '</span></div>' +
        '<div class="search-result-title">' +
        escapeHtml(entry.item.title) +
        '</div></a>';
    });
    elSearchResultsBody.innerHTML = html;
  }

  function renderSearchResults(terms, results) {
    if (!results.length) {
      elSearchResultsBody.innerHTML =
        '<div class="search-hint-empty">Nic nebylo nalezeno. Zkuste kratší výraz nebo přepněte filtr na „Všechny jazyky“.</div>';
      return;
    }

    let html = '';
    results.forEach((entry, idx) => {
      const searchableCode =
        entry.item.code ||
        (Array.isArray(entry.item.codeTabs)
          ? entry.item.codeTabs.map((t) => t.code).join('\n')
          : '');
      const codeLine = findCodeMatchLine(searchableCode, terms);
      html +=
        '<a href="#' +
        escapeHtml(entry.key) +
        '" class="search-result-card' +
        (idx === state.searchSelectedIndex ? ' selected' : '') +
        '" data-result-index="' +
        idx +
        '">';
      html += '<div class="search-result-top">';
      html +=
        '<span class="tech-dot" style="background:' +
        escapeHtml(entry.techColor) +
        '"></span>';
      html += '<strong>' + escapeHtml(entry.techName) + '</strong>';
      html += '<span>›</span>';
      html += '<span>' + escapeHtml(entry.sectionTitle) + '</span>';
      html += '</div>';
      html +=
        '<div class="search-result-title">' +
        highlightSearchTerms(entry.item.title, terms) +
        '</div>';
      html +=
        '<p class="search-result-snippet">' +
        highlightSearchTerms(entry.item.summary || entry.item.explanation || '', terms) +
        '</p>';
      if (codeLine) {
        html +=
          '<div class="search-result-code">' +
          highlightSearchTerms(codeLine, terms) +
          '</div>';
      }
      html += '</a>';
    });

    elSearchResultsBody.innerHTML = html;
  }

  function updateSearchSelection() {
    const cards = elSearchResultsBody.querySelectorAll('.search-result-card');
    cards.forEach((card, i) => {
      const isSelected = i === state.searchSelectedIndex;
      card.classList.toggle('selected', isSelected);
      if (isSelected) card.scrollIntoView({ block: 'nearest' });
    });
  }

  function navigateToKey(key) {
    closeSearchModal();
    const nextHash = '#' + key;
    if (window.location.hash === nextHash) {
      renderCurrentRoute();
    } else {
      window.location.hash = nextHash;
    }
  }

  /* ==========================================================================
     12. Routing (location.hash)
     ========================================================================== */
  function parseHash() {
    const raw = (window.location.hash || '').replace(/^#/, '').trim();
    if (!raw || raw === 'home') return { techId: null, itemId: null };
    const parts = raw.split('/');
    const techId = parts[0] && techMap[parts[0]] ? parts[0] : null;
    const itemId = techId && parts[1] ? parts[1] : null;
    return { techId, itemId };
  }

  function renderCurrentRoute() {
    const { techId, itemId } = parseHash();
    state.currentTechId = techId;
    state.currentItemId = itemId;
    state.activeVisibleItemId = itemId || null;

    if (techId) {
      state.openTechs.add(techId);
      if (itemId) recordRecent(techId + '/' + itemId);
    }

    renderSidebar();

    if (techId) {
      renderTechnology(techId, itemId);
    } else {
      renderHome();
    }
    closeMobileSidebar();
  }

  /* ==========================================================================
     13. Obsluha událostí
     ========================================================================== */
  elSidebarToggle.addEventListener('click', () => {
    if (isMobileView()) {
      if (elSidebar.classList.contains('mobile-open')) closeMobileSidebar();
      else openMobileSidebar();
    } else {
      applyDesktopSidebar(!state.sidebarCollapsed);
    }
  });

  elBackdrop.addEventListener('click', closeMobileSidebar);

  elThemeToggle.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  if (elBackToTop) {
    elBackToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Flexi posunovátko pro ruční změnu šířky levého panelu
  elSidebarResizer.addEventListener('mousedown', (event) => {
    if (isMobileView()) return;
    event.preventDefault();
    document.body.classList.add('is-resizing');

    const onMouseMove = (moveEvent) => {
      applySidebarWidth(moveEvent.clientX, false);
    };

    const onMouseUp = () => {
      document.body.classList.remove('is-resizing');
      applySidebarWidth(state.sidebarWidth, true);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  });

  elSidebarResizer.addEventListener('dblclick', () => {
    applySidebarWidth(DEFAULT_SIDEBAR_WIDTH, true);
  });

  // Pravý panel: odepínání záložek a vymazání
  elRightPanel.addEventListener('click', (event) => {
    const unpinBtn = event.target.closest('[data-unpin-key]');
    if (unpinBtn) {
      event.preventDefault();
      event.stopPropagation();
      unpinKey(unpinBtn.getAttribute('data-unpin-key'));
      return;
    }

    const clearPinsBtn = event.target.closest('[data-clear-pins]');
    if (clearPinsBtn) {
      event.preventDefault();
      clearAllPins();
    }
  });

  elSearchTrigger.addEventListener('click', openSearchModal);
  elSearchBackdrop.addEventListener('click', closeSearchModal);
  elSearchCloseBtn.addEventListener('click', closeSearchModal);

  elSearchInput.addEventListener('input', (event) => {
    runSearch(event.target.value);
  });

  elSearchClear.addEventListener('click', () => {
    elSearchInput.value = '';
    runSearch('');
    elSearchInput.focus();
  });

  elSearchScope.addEventListener('click', (event) => {
    const btn = event.target.closest('.scope-pill');
    if (!btn) return;
    state.searchScope = btn.dataset.scope;
    updateSearchScopeUI();
    runSearch(elSearchInput.value);
  });

  elSearchResultsBody.addEventListener('click', (event) => {
    const card = event.target.closest('.search-result-card');
    if (!card) return;
    event.preventDefault();
    const href = card.getAttribute('href') || '';
    navigateToKey(href.replace(/^#/, ''));
  });

  // Levý panel: rozbalování technologií + přímé odepínání záložek
  elNav.addEventListener('click', (event) => {
    const unpinBtn = event.target.closest('[data-unpin-key]');
    if (unpinBtn) {
      event.preventDefault();
      event.stopPropagation();
      unpinKey(unpinBtn.getAttribute('data-unpin-key'));
      return;
    }

    const clearPinsBtn = event.target.closest('[data-clear-pins]');
    if (clearPinsBtn) {
      event.preventDefault();
      clearAllPins();
      return;
    }

    const toggleBtn = event.target.closest('[data-toggle-tech]');
    if (toggleBtn) {
      const id = toggleBtn.getAttribute('data-toggle-tech');
      if (state.openTechs.has(id)) state.openTechs.delete(id);
      else state.openTechs.add(id);
      renderSidebar();
    }
  });

  // Hlavní čtecí plocha: kopírování, přepínání jazyků kódu, připínání, sbalování, mini-obsah
  elContent.addEventListener('click', (event) => {
    const tabBtn = event.target.closest('[data-code-tab]');
    if (tabBtn) {
      const lang = tabBtn.getAttribute('data-code-tab');
      state.preferredCodeLang = lang;
      storage.set('manual_code_lang', lang);
      // Synchronizace všech přepínatelných karet na stránce
      elContent.querySelectorAll('.code-block-tabbed').forEach((block) => {
        const hasLang = block.querySelector('[data-code-tab="' + lang + '"]');
        if (!hasLang) return;
        block.querySelectorAll('[data-code-tab]').forEach((b) => {
          const isAct = b.getAttribute('data-code-tab') === lang;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-selected', String(isAct));
        });
        block.querySelectorAll('[data-tab-pane]').forEach((pane) => {
          const isAct = pane.getAttribute('data-tab-pane') === lang;
          pane.classList.toggle('active', isAct);
          pane.hidden = !isAct;
        });
      });
      return;
    }

    const copyBtn = event.target.closest('[data-copy-code]');
    if (copyBtn) {
      const block = copyBtn.closest('.code-block');
      const codeEl =
        block.querySelector('pre.code-tab-pane.active code') ||
        block.querySelector('pre code');
      if (!codeEl) return;
      copyToClipboard(codeEl.textContent).then(() => {
        copyBtn.textContent = 'Zkopírováno!';
        copyBtn.classList.add('copied');
        clearTimeout(copyBtn._timer);
        copyBtn._timer = setTimeout(() => {
          copyBtn.textContent = 'Kopírovat';
          copyBtn.classList.remove('copied');
        }, 1800);
      });
      return;
    }

    const pinBtn = event.target.closest('[data-pin-key]');
    if (pinBtn) {
      togglePin(pinBtn.getAttribute('data-pin-key'));
      return;
    }

    const collapseBtn = event.target.closest('[data-collapse-card]');
    if (collapseBtn) {
      const card = document.getElementById(collapseBtn.getAttribute('data-collapse-card'));
      if (!card) return;
      const collapsed = card.classList.toggle('collapsed');
      collapseBtn.textContent = collapsed ? 'Rozbalit' : 'Sbalit';
      collapseBtn.setAttribute('aria-expanded', String(!collapsed));
      return;
    }

    const toggleAllBtn = event.target.closest('#toggle-all-cards');
    if (toggleAllBtn) {
      const collapseAll = toggleAllBtn.getAttribute('data-collapsed') !== 'true';
      toggleAllBtn.setAttribute('data-collapsed', String(collapseAll));
      toggleAllBtn.textContent = collapseAll ? 'Rozbalit karty' : 'Sbalit karty';
      elContent.querySelectorAll('.item-card').forEach((card) => {
        card.classList.toggle('collapsed', collapseAll);
        const btn = card.querySelector('[data-collapse-card]');
        if (btn) {
          btn.textContent = collapseAll ? 'Rozbalit' : 'Sbalit';
          btn.setAttribute('aria-expanded', String(!collapseAll));
        }
      });
      return;
    }

    const tocLink = event.target.closest('[data-scroll-section]');
    if (tocLink) {
      event.preventDefault();
      const target = document.getElementById(tocLink.getAttribute('data-scroll-section'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    // Filtrace ve slovníku (písmena, kategorie, reset)
    const gCatBtn = event.target.closest('[data-g-cat]');
    if (gCatBtn && state.currentTechId && techMap[state.currentTechId].type === 'glossary') {
      glossaryState.category = gCatBtn.getAttribute('data-g-cat');
      elContent.querySelectorAll('[data-g-cat]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-g-cat') === glossaryState.category);
      });
      renderGlossaryList(techMap[state.currentTechId]);
      return;
    }

    const gLetterBtn = event.target.closest('[data-g-letter]');
    if (gLetterBtn && state.currentTechId && techMap[state.currentTechId].type === 'glossary') {
      glossaryState.letter = gLetterBtn.getAttribute('data-g-letter');
      elContent.querySelectorAll('[data-g-letter]').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-g-letter') === glossaryState.letter);
      });
      renderGlossaryList(techMap[state.currentTechId]);
      return;
    }

    if (event.target.closest('#glossary-reset-btn') && state.currentTechId) {
      glossaryState.query = '';
      glossaryState.letter = 'ALL';
      glossaryState.category = 'ALL';
      renderGlossary(techMap[state.currentTechId], null);
      return;
    }

    const inlineAnchor = event.target.closest('a.inline-anchor');
    if (inlineAnchor) {
      const href = inlineAnchor.getAttribute('href') || '';
      if (window.location.hash === href) {
        event.preventDefault();
        const parts = href.replace(/^#/, '').split('/');
        if (parts[1]) scrollToCard(parts[1]);
      }
    }
  });

  elContent.addEventListener('input', (event) => {
    if (event.target && event.target.id === 'glossary-filter-input' && state.currentTechId) {
      const tech = techMap[state.currentTechId];
      if (tech && tech.type === 'glossary') {
        glossaryState.query = event.target.value;
        renderGlossaryList(tech);
      }
    }
  });

  // Klávesové zkratky
  document.addEventListener('keydown', (event) => {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (state.searchOpen) closeSearchModal();
      else openSearchModal();
      return;
    }

    if (event.key === '/' && !inInput && !state.searchOpen && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      openSearchModal();
      return;
    }

    if (event.key.toLowerCase() === 'b' && !inInput && !state.searchOpen && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      if (isMobileView()) {
        if (elSidebar.classList.contains('mobile-open')) closeMobileSidebar();
        else openMobileSidebar();
      } else {
        applyDesktopSidebar(!state.sidebarCollapsed);
      }
      return;
    }

    if (event.key === 'Escape') {
      if (state.searchOpen) {
        event.preventDefault();
        closeSearchModal();
      } else if (elSidebar.classList.contains('mobile-open')) {
        closeMobileSidebar();
      }
      return;
    }

    if (state.searchOpen && state.lastSearchResults.length) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        state.searchSelectedIndex =
          (state.searchSelectedIndex + 1) % state.lastSearchResults.length;
        updateSearchSelection();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        state.searchSelectedIndex =
          state.searchSelectedIndex <= 0
            ? state.lastSearchResults.length - 1
            : state.searchSelectedIndex - 1;
        updateSearchSelection();
      } else if (event.key === 'Enter' && state.searchSelectedIndex >= 0) {
        event.preventDefault();
        const chosen = state.lastSearchResults[state.searchSelectedIndex];
        if (chosen) navigateToKey(chosen.key);
      }
    }
  });

  window.addEventListener('hashchange', renderCurrentRoute);

  window.addEventListener(
    'scroll',
    () => {
      if (elBackToTop) {
        elBackToTop.hidden = window.scrollY < 420;
      }
      if (scrollSpyRaf) return;
      scrollSpyRaf = window.requestAnimationFrame(() => {
        scrollSpyRaf = 0;
        updateScrollSpy(false);
      });
    },
    { passive: true }
  );

  /* ==========================================================================
     14. Spuštění aplikace
     ========================================================================== */
  initTheme();
  applySidebarWidth(state.sidebarWidth, false);
  applyDesktopSidebar(state.sidebarCollapsed);
  renderCurrentRoute();
})();
