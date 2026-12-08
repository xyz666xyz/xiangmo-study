/* 复习资料：离线全文、目录、当前文档搜索与本地 PDF。 */
(function () {
  'use strict';

  const documents = Array.isArray(window.REVIEW_DOCUMENTS) ? window.REVIEW_DOCUMENTS : [];
  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const escapeHTML = value => String(value == null ? '' : value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));
  const icon = name => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const mobileToc = () => window.matchMedia('(max-width: 960px)').matches;

  const state = {
    documentId: documents[0]?.id || '',
    subjectId: 'all',
    query: '',
    hits: [],
    activeHit: -1,
    searchTimer: 0,
    mathToken: 0,
    scrollFrame: 0,
    initialized: false
  };

  function visibleDocuments() {
    return state.subjectId === 'all' ? documents : documents.filter(item => item.subjectId === state.subjectId);
  }

  function currentDocument() {
    return visibleDocuments().find(item => item.id === state.documentId) || visibleDocuments()[0] || null;
  }

  function subjectShortName(document) {
    return document.subjectId === 'physics-final' ? '大学物理' : document.subjectId === 'probability-final' ? '概率论' : (document.subjectName || '复习资料');
  }

  function renderSubjectFilters() {
    $$('[data-materials-subject]', $('#materials-subject-filters')).forEach(button => {
      const active = button.dataset.materialsSubject === state.subjectId;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function renderCards() {
    $('#materials-doc-cards').innerHTML = visibleDocuments().map(document => `
      <button class="materials-doc-card${document.id === state.documentId ? ' active' : ''}" type="button" data-document-select="${escapeHTML(document.id)}" aria-pressed="${document.id === state.documentId}">
        <span class="materials-doc-card-icon">${icon(document.icon || 'book')}</span>
        <span class="materials-doc-card-copy"><small>${escapeHTML(document.subjectName || '复习资料')} · ${escapeHTML(document.eyebrow)}</small><strong>${escapeHTML(document.title)}</strong><span>${escapeHTML(document.description)}</span></span>
        <span class="materials-doc-card-meta">${Number(document.sourceChars).toLocaleString('zh-CN')} 字符 · ${document.headings.length} 节 ${icon('arrow')}</span>
      </button>`).join('');
  }

  function renderTabs() {
    $('#materials-tabs').innerHTML = visibleDocuments().map(document => `
      <button id="materials-tab-${escapeHTML(document.id)}" type="button" role="tab" data-document-tab="${escapeHTML(document.id)}" aria-controls="materials-article" aria-selected="${document.id === state.documentId}" tabindex="${document.id === state.documentId ? '0' : '-1'}" class="${document.id === state.documentId ? 'active' : ''}">${escapeHTML(subjectShortName(document))} · ${escapeHTML(document.title)}</button>`).join('');
    $('#materials-article').setAttribute('aria-labelledby', `materials-tab-${state.documentId}`);
  }

  function updatePDFActions() {
    const document = currentDocument();
    if (!document) return;
    ['#materials-pdf-download', '#materials-pdf-new', '#materials-pdf-dialog-download'].forEach(selector => {
      const anchor = $(selector);
      anchor.href = document.pdf;
      if (selector !== '#materials-pdf-new') anchor.setAttribute('download', document.pdfName);
      anchor.setAttribute('aria-label', `${document.title}：${selector === '#materials-pdf-new' ? '在新页打开' : '下载'} PDF`);
    });
  }

  function renderDocumentHeader() {
    const document = currentDocument();
    if (!document) return;
    $('#materials-document-kicker').textContent = document.eyebrow;
    $('#materials-document-title').textContent = document.fullTitle;
    $('#materials-document-description').textContent = document.description;
    $('#materials-document-meta').innerHTML = `<span>${escapeHTML(document.subjectName || '复习资料')}</span><span>${Number(document.sourceChars).toLocaleString('zh-CN')} 字符完整全文</span><span>${document.headings.length} 个标题</span><span>本地 MathJax 公式</span>`;
    $('#materials-heading-count').textContent = `${document.headings.length} 节`;
  }

  function renderTOC() {
    const document = currentDocument();
    if (!document) return;
    $('#materials-toc-list').innerHTML = document.headings.map((heading, index) => `
      <button type="button" class="materials-toc-link level-${Math.min(heading.level, 4)}${index === 0 ? ' active' : ''}" data-materials-heading="${escapeHTML(heading.id)}" title="${escapeHTML(heading.title)}"><span>${escapeHTML(heading.title)}</span></button>`).join('');
  }

  function clearMath() {
    const content = $('#materials-document-content');
    if (window.MathJax?.typesetClear && content.querySelector('mjx-container')) {
      try { window.MathJax.typesetClear([content]); } catch (_) { /* 文档已替换时无需额外清理 */ }
    }
  }

  function typesetMath() {
    const content = $('#materials-document-content');
    const token = ++state.mathToken;
    if (!window.MathJax?.typesetPromise || !content.querySelector('.document-math')) return;
    window.MathJax.typesetPromise([content]).then(() => {
      if (token !== state.mathToken) return;
      content.classList.add('math-ready');
      if (state.activeHit >= 0 && state.hits[state.activeHit]) updateSearchStatus();
    }).catch(error => {
      console.warn('本地 MathJax 公式渲染未完成，已保留原始 TeX 文本：', error);
    });
  }

  function updateSearchStatus() {
    const hasQuery = !!state.query.trim();
    $('#materials-search-clear').hidden = !hasQuery;
    $('#materials-search-controls').hidden = !hasQuery;
    if (!hasQuery) return;
    const status = state.hits.length ? `${state.activeHit + 1} / ${state.hits.length} 处` : '0 处';
    $('#materials-search-status').textContent = status;
    $('#materials-search-prev').disabled = state.hits.length < 2;
    $('#materials-search-next').disabled = state.hits.length < 2;
  }

  function activateHit(index, shouldScroll) {
    state.hits.forEach(hit => hit.classList.remove('active'));
    if (!state.hits.length) {
      state.activeHit = -1;
      updateSearchStatus();
      return;
    }
    state.activeHit = (index + state.hits.length) % state.hits.length;
    const hit = state.hits[state.activeHit];
    hit.classList.add('active');
    updateSearchStatus();
    if (shouldScroll !== false) {
      hit.scrollIntoView({ behavior: document.documentElement.dataset.reduceMotion === 'true' ? 'auto' : 'smooth', block: 'center', inline: 'nearest' });
      const heading = $$('[data-document-heading]', $('#materials-document-content')).filter(item => item.getBoundingClientRect().top <= hit.getBoundingClientRect().top + 5).pop();
      if (heading) setActiveTOCLink(heading.id);
    }
  }

  function highlightSearch() {
    state.hits = [];
    state.activeHit = -1;
    const query = state.query.trim().toLocaleLowerCase();
    if (!query) { updateSearchStatus(); return; }

    const content = $('#materials-document-content');
    const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (node.parentElement.closest('.document-math, script, style')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach(node => {
      const text = node.nodeValue;
      const lower = text.toLocaleLowerCase();
      let cursor = 0;
      let match = lower.indexOf(query, cursor);
      if (match < 0) return;
      const fragment = document.createDocumentFragment();
      while (match >= 0) {
        if (match > cursor) fragment.appendChild(document.createTextNode(text.slice(cursor, match)));
        const mark = document.createElement('mark');
        mark.className = 'materials-search-hit';
        mark.dataset.materialsSearchHit = '';
        mark.textContent = text.slice(match, match + query.length);
        fragment.appendChild(mark);
        state.hits.push(mark);
        cursor = match + query.length;
        match = lower.indexOf(query, cursor);
      }
      if (cursor < text.length) fragment.appendChild(document.createTextNode(text.slice(cursor)));
      node.replaceWith(fragment);
    });
    updateSearchStatus();
    if (state.hits.length) activateHit(0, true);
  }

  function renderContent() {
    const document = currentDocument();
    if (!document) return;
    clearMath();
    const content = $('#materials-document-content');
    content.classList.remove('math-ready');
    content.innerHTML = document.html;
    highlightSearch();
    typesetMath();
    requestAnimationFrame(updateActiveTOC);
  }

  function selectDocument(id, options) {
    if (!documents.some(document => document.id === id)) return;
    clearTimeout(state.searchTimer);
    state.documentId = id;
    state.query = '';
    state.hits = [];
    state.activeHit = -1;
    $('#materials-search-input').value = '';
    closeTOC(false);
    renderSubjectFilters();
    renderCards();
    renderTabs();
    renderDocumentHeader();
    renderTOC();
    updatePDFActions();
    renderContent();
    updateSearchStatus();
    if (options?.scroll) {
      $('#materials-workspace').scrollIntoView({ behavior: document.documentElement.dataset.reduceMotion === 'true' ? 'auto' : 'smooth', block: 'start' });
    }
    if (options?.focus) $('#materials-article').focus({ preventScroll: true });
  }

  function setSubjectFilter(subjectId) {
    if (!['all', 'physics-final', 'probability-final'].includes(subjectId)) return;
    state.subjectId = subjectId;
    const visible = visibleDocuments();
    if (!visible.some(document => document.id === state.documentId) && visible[0]) {
      selectDocument(visible[0].id);
      return;
    }
    renderSubjectFilters();
    renderCards();
    renderTabs();
  }

  function runSearch(immediate) {
    clearTimeout(state.searchTimer);
    state.query = $('#materials-search-input').value;
    if (immediate) renderContent();
    else state.searchTimer = window.setTimeout(() => { state.searchTimer = 0; renderContent(); }, 180);
  }

  function setActiveTOCLink(id) {
    $$('[data-materials-heading]', $('#materials-toc-list')).forEach(button => {
      const active = button.dataset.materialsHeading === id;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'location');
      else button.removeAttribute('aria-current');
    });
  }

  function updateActiveTOC() {
    state.scrollFrame = 0;
    if ($('#view-materials').hidden) return;
    const headings = $$('[data-document-heading]', $('#materials-document-content'));
    if (!headings.length) return;
    let active = headings[0];
    headings.forEach(heading => { if (heading.getBoundingClientRect().top <= 190) active = heading; });
    setActiveTOCLink(active.id);
  }

  function openTOC() {
    if (!mobileToc()) return;
    $('#materials-toc').classList.add('open');
    $('#materials-toc-scrim').hidden = false;
    $('#materials-toc-open').setAttribute('aria-expanded', 'true');
    document.body.classList.add('materials-drawer-open');
    $('#materials-toc-close').focus();
  }

  function closeTOC(restoreFocus) {
    $('#materials-toc').classList.remove('open');
    $('#materials-toc-scrim').hidden = true;
    $('#materials-toc-open').setAttribute('aria-expanded', 'false');
    document.body.classList.remove('materials-drawer-open');
    if (restoreFocus && mobileToc()) $('#materials-toc-open').focus();
  }

  function openPDF() {
    const document = currentDocument();
    if (!document) return;
    $('#materials-pdf-title').textContent = `${document.title} · PDF 预览`;
    $('#materials-pdf-frame').src = `${document.pdf}#view=FitH`;
    const dialog = $('#materials-pdf-dialog');
    if (!dialog.open) dialog.showModal();
  }

  function bindEvents() {
    $('#materials-subject-filters').addEventListener('click', event => {
      const button = event.target.closest('[data-materials-subject]');
      if (button) setSubjectFilter(button.dataset.materialsSubject);
    });
    $('#materials-doc-cards').addEventListener('click', event => {
      const button = event.target.closest('[data-document-select]');
      if (button) selectDocument(button.dataset.documentSelect, { scroll: true });
    });
    $('#materials-tabs').addEventListener('click', event => {
      const tab = event.target.closest('[data-document-tab]');
      if (tab) selectDocument(tab.dataset.documentTab);
    });
    $('#materials-tabs').addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const tabs = $$('[role="tab"]', $('#materials-tabs'));
      const current = tabs.findIndex(tab => tab.dataset.documentTab === state.documentId);
      const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[nextIndex].focus();
      selectDocument(tabs[nextIndex].dataset.documentTab);
    });

    $('#materials-search-input').addEventListener('input', () => runSearch(false));
    $('#materials-search-input').addEventListener('keydown', event => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      if (state.searchTimer) {
        clearTimeout(state.searchTimer);
        state.searchTimer = 0;
        runSearch(true);
      } else if (state.hits.length) activateHit(state.activeHit + (event.shiftKey ? -1 : 1), true);
    });
    $('#materials-search-clear').addEventListener('click', () => {
      $('#materials-search-input').value = '';
      runSearch(true);
      $('#materials-search-input').focus();
    });
    $('#materials-search-prev').addEventListener('click', () => activateHit(state.activeHit - 1, true));
    $('#materials-search-next').addEventListener('click', () => activateHit(state.activeHit + 1, true));

    $('#materials-toc-open').addEventListener('click', openTOC);
    $('#materials-toc-close').addEventListener('click', () => closeTOC(true));
    $('#materials-toc-scrim').addEventListener('click', () => closeTOC(true));
    $('#materials-toc-list').addEventListener('click', event => {
      const button = event.target.closest('[data-materials-heading]');
      if (!button) return;
      const heading = document.getElementById(button.dataset.materialsHeading);
      if (!heading) return;
      setActiveTOCLink(heading.id);
      heading.scrollIntoView({ behavior: document.documentElement.dataset.reduceMotion === 'true' ? 'auto' : 'smooth', block: 'start' });
      if (mobileToc()) closeTOC(false);
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    });

    $('#materials-pdf-preview').addEventListener('click', openPDF);
    $('#materials-pdf-close').addEventListener('click', () => $('#materials-pdf-dialog').close());
    $('#materials-pdf-dialog').addEventListener('close', () => { $('#materials-pdf-frame').src = 'about:blank'; });
    $('#materials-pdf-dialog').addEventListener('click', event => {
      if (event.target !== event.currentTarget) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close();
    });

    window.addEventListener('scroll', () => {
      if (state.scrollFrame || $('#view-materials').hidden) return;
      state.scrollFrame = requestAnimationFrame(updateActiveTOC);
    }, { passive: true });
    window.addEventListener('resize', () => { if (!mobileToc()) closeTOC(false); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && $('#materials-toc').classList.contains('open')) {
        event.preventDefault();
        closeTOC(true);
      }
    });
  }

  function render() {
    if (!state.initialized) return;
    updatePDFActions();
    requestAnimationFrame(updateActiveTOC);
  }

  function init() {
    if (!documents.length) {
      $('#materials-workspace').hidden = true;
      $('#materials-subject-filters').hidden = true;
      $('#materials-doc-cards').hidden = true;
      $('#materials-load-error').hidden = false;
      $('#materials-load-error').innerHTML = '<div class="empty-state-inner"><h2>复习资料未能加载</h2><p>请确认 data/documents.js 与 assets/docs/ 已随网站一起部署。</p></div>';
      return;
    }
    bindEvents();
    selectDocument(state.documentId);
    state.initialized = true;
  }

  window.ReviewMaterials = Object.freeze({ render, closeTOC, getCurrentDocument: currentDocument });
  init();
})();
