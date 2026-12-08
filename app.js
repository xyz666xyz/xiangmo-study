/* 巷陌无猫了的学习知识库 · 主应用（无框架、无网络依赖） */
(function () {
  'use strict';

  const Store = window.StudyStore;
  if (!Store) {
    document.body.innerHTML = '<main style="padding:40px;font-family:sans-serif"><h1>应用未能启动</h1><p>storage.js 缺失或加载失败，请确认它与 index.html 位于同一目录。</p></main>';
    return;
  }

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const icon = (name, className) => `<svg${className ? ` class="${className}"` : ''} aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const escapeHTML = value => String(value == null ? '' : value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const clamp = (number, min, max) => Math.min(max, Math.max(min, number));
  const unique = values => [...new Set(values)];
  const questionKey = (subjectId, questionId) => `${subjectId}::${questionId}`;
  const pointKey = (subjectId, pointId) => `${subjectId}::${pointId}`;
  const typeNames = { single: '单选题', multiple: '多选题', boolean: '判断题', numeric: '数值填空' };
  const assessNames = { known: '会了', fuzzy: '有点模糊', unknown: '还不会' };
  const allowedViews = ['dashboard', 'learn', 'materials', 'practice', 'review', 'settings'];

  const baseSubjects = [];
  const dataLoadWarnings = [];
  [
    { globalName: 'STUDY_DATA', file: 'data/physics.js' },
    { globalName: 'PROBABILITY_DATA', file: 'data/probability.js' }
  ].forEach(({ globalName, file }) => {
    const data = window[globalName];
    if (!data) {
      console.info(`未检测到 ${file}，其余内置学科与数据导入功能仍可使用。`);
      return;
    }
    const result = Store.validateStudyData(data);
    if (result.valid) baseSubjects.push(...data.subjects);
    else {
      const warning = `${file} 数据格式有误：${result.errors[0]}`;
      dataLoadWarnings.push(warning);
      console.error(warning, result.errors);
    }
  });

  const state = {
    subjects: [],
    importedSubjects: Store.loadImported().subjects,
    settings: Store.loadSettings(),
    progress: Store.loadProgress(),
    view: 'dashboard',
    learnSubject: '',
    learnChapter: 'all',
    learnIndex: 0,
    flipped: false,
    practiceSubject: 'all',
    practiceChapter: 'all',
    practiceType: 'all',
    practiceQueue: [],
    practiceIndex: 0,
    selected: new Set(),
    numericAnswer: '',
    submitted: false,
    showHint: false,
    sessionResults: [],
    sessionComplete: false,
    reviewTab: 'wrong',
    wallpaperObjectUrl: '',
    wallpaperRenderToken: 0
  };

  let questionMap = new Map();
  let pointMap = new Map();
  let storageWarned = false;
  let confirmCallback = null;
  let wallpaperErrorShown = false;

  function mergeSubjects() {
    const merged = new Map();
    baseSubjects.forEach(subject => merged.set(subject.id, subject));
    state.importedSubjects.forEach(subject => merged.set(subject.id, subject));
    state.subjects = Array.from(merged.values());
    rebuildIndexes();
  }

  function rebuildIndexes() {
    questionMap = new Map();
    pointMap = new Map();
    state.subjects.forEach(subject => {
      subject.chapters.forEach(chapter => {
        chapter.keyPoints.forEach(point => pointMap.set(pointKey(subject.id, point.id), { ...point, subjectId: subject.id, chapterId: chapter.id, subjectName: subject.name, chapterTitle: chapter.title }));
        chapter.questions.forEach(question => questionMap.set(questionKey(subject.id, question.id), { ...question, subjectId: subject.id, chapterId: chapter.id, subjectName: subject.name, chapterTitle: chapter.title }));
      });
    });
  }

  function allQuestions() { return Array.from(questionMap.values()); }
  function allPoints() { return Array.from(pointMap.values()); }
  function getSubject(id) { return state.subjects.find(subject => subject.id === id); }
  function getQuestion(key) { return questionMap.get(key); }
  function todayRecord() {
    const key = Store.localDateKey();
    if (!state.progress.daily[key] || typeof state.progress.daily[key] !== 'object') state.progress.daily[key] = { answered: 0, correct: 0, studied: 0 };
    const record = state.progress.daily[key];
    record.answered = Number(record.answered) || 0;
    record.correct = Number(record.correct) || 0;
    record.studied = Number(record.studied) || 0;
    return record;
  }

  function persistProgress() {
    const saved = Store.saveProgress(state.progress);
    if (!saved && !storageWarned) {
      storageWarned = true;
      toast('浏览器阻止了本地存储，本次记录可能无法在关闭后保留。', 'error', 5000);
    }
  }

  function persistSettings() {
    const saved = Store.saveSettings(state.settings);
    if (!saved && !storageWarned) {
      storageWarned = true;
      toast('设置暂时无法持久保存，请检查浏览器存储权限。', 'error', 5000);
    }
  }

  function addRecent(entry) {
    state.progress.recent.unshift({ ...entry, at: new Date().toISOString() });
    state.progress.recent = state.progress.recent.slice(0, 40);
  }

  function toast(message, type, duration) {
    const region = $('#toast-region');
    const item = document.createElement('div');
    item.className = `toast${type === 'error' ? ' error' : ''}`;
    item.innerHTML = icon(type === 'error' ? 'info' : 'check');
    const text = document.createElement('span');
    text.textContent = message;
    item.appendChild(text);
    region.appendChild(item);
    while (region.children.length > 4) region.firstElementChild.remove();
    setTimeout(() => { item.style.opacity = '0'; item.style.transform = 'translateY(6px)'; }, duration || 2800);
    setTimeout(() => item.remove(), (duration || 2800) + 300);
  }

  function emptyState(title, description, withImport) {
    return `<div class="empty-state-inner"><span class="empty-icon">${icon('empty')}</span><h2>${escapeHTML(title)}</h2><p>${escapeHTML(description)}</p>${withImport ? `<div class="empty-actions"><button class="primary-button" data-action="open-data">${icon('upload')}导入学科数据</button><button class="secondary-button" data-action="export-data">${icon('download')}导出当前数据</button></div>` : ''}</div>`;
  }

  function safeColor(value) { return /^#[0-9a-f]{3,8}$/i.test(value || '') ? value : '#6fae94'; }

  function relativeTime(iso) {
    const time = new Date(iso).getTime();
    if (!Number.isFinite(time)) return '';
    const minutes = Math.max(0, Math.floor((Date.now() - time) / 60000));
    if (minutes < 1) return '刚刚';
    if (minutes < 60) return `${minutes} 分钟前`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} 小时前`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} 天前`;
    const date = new Date(time);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  }

  /* 视图与导航 */
  function navigate(view, options) {
    if (!allowedViews.includes(view)) view = 'dashboard';
    state.view = view;
    $$('.view').forEach(section => {
      const active = section.dataset.view === view;
      section.hidden = !active;
      section.classList.toggle('active', active);
    });
    $$('.nav-item').forEach(button => {
      const active = button.dataset.nav === view;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    closeMobileNav();
    if (window.ReviewMaterials) window.ReviewMaterials.closeTOC(false);
    try { history.replaceState(null, '', `#${view}`); } catch (_) { /* file:// 下某些浏览器可能限制 history */ }
    document.title = `${({ dashboard: '学习首页', learn: '知识点学习', materials: '复习资料', practice: '专注刷题', review: '错题与收藏', settings: '个性化设置' })[view]} · 巷陌无猫了的学习知识库`;
    renderView(view);
    window.scrollTo({ top: 0, behavior: state.settings.reduceMotion ? 'auto' : 'smooth' });
    if (options && options.focus) $('#main-content').focus({ preventScroll: true });
  }

  function renderView(view) {
    if (view === 'dashboard') renderDashboard();
    if (view === 'learn') renderLearn();
    if (view === 'materials' && window.ReviewMaterials) window.ReviewMaterials.render();
    if (view === 'practice') renderPractice();
    if (view === 'review') renderReview();
    if (view === 'settings') renderSettings();
  }

  function openMobileNav() {
    $('#sidebar').classList.add('open');
    $('#nav-scrim').hidden = false;
    $('#nav-scrim').classList.add('visible');
    $('#menu-button').setAttribute('aria-expanded', 'true');
  }
  function closeMobileNav() {
    $('#sidebar').classList.remove('open');
    $('#nav-scrim').classList.remove('visible');
    $('#nav-scrim').hidden = true;
    $('#menu-button').setAttribute('aria-expanded', 'false');
  }

  /* 首页 */
  function calculateStreak() {
    const active = date => {
      const record = state.progress.daily[Store.localDateKey(date)];
      return record && ((Number(record.answered) || 0) > 0 || (Number(record.studied) || 0) > 0);
    };
    const cursor = new Date();
    if (!active(cursor)) cursor.setDate(cursor.getDate() - 1);
    let count = 0;
    while (active(cursor) && count < 3660) {
      count += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }

  function renderDashboard() {
    const questions = allQuestions();
    const points = allPoints();
    const today = todayRecord();
    const streak = calculateStreak();
    const known = points.filter(point => state.progress.selfAssess[pointKey(point.subjectId, point.id)]?.level === 'known').length;
    const mastery = points.length ? Math.round(known / points.length * 100) : 0;
    const goal = state.settings.dailyGoal;
    const hour = new Date().getHours();
    $('#greeting').textContent = hour < 6 ? '夜深了' : hour < 11 ? '早上好' : hour < 14 ? '中午好' : hour < 18 ? '下午好' : '晚上好';
    $('#stat-streak').textContent = streak;
    $('#streak-caption').textContent = streak ? '小小的坚持，正在发生' : '今天，从一道题开始';
    $('#stat-mastery').textContent = mastery;
    $('#mastery-bar').style.width = `${mastery}%`;
    $('#stat-today').textContent = today.answered;
    $('#stat-goal').textContent = `/ ${goal} 题`;
    $('#goal-bar').style.width = `${Math.min(100, today.answered / goal * 100)}%`;
    $('#stat-questions').textContent = questions.length;
    $('#stat-library').textContent = `${state.subjects.length} 个学科 · ${points.length} 个知识点`;
    $('#subject-count').textContent = `${state.subjects.length} 个学科`;

    const subjectsContainer = $('#dashboard-subjects');
    if (!state.subjects.length) subjectsContainer.innerHTML = emptyState('知识库还是空的', '导入 JSON 学科数据，或由主程序提供 data/physics.js 后即可开始学习。', true);
    else subjectsContainer.innerHTML = state.subjects.map(subject => {
      const chapterCount = subject.chapters.length;
      const pointCount = subject.chapters.reduce((sum, chapter) => sum + chapter.keyPoints.length, 0);
      const questionCount = subject.chapters.reduce((sum, chapter) => sum + chapter.questions.length, 0);
      return `<article class="subject-card" style="--subject-accent:${safeColor(subject.accent)}"><div class="subject-card-top"><span class="subject-icon" aria-hidden="true">${escapeHTML(subject.icon || '✦')}</span><div><h3>${escapeHTML(subject.name)}</h3><span class="subject-en">${escapeHTML(subject.nameEn || 'MY STUDY SUBJECT')}</span></div></div><p>${escapeHTML(subject.description || `${chapterCount} 个章节，等待你来探索。`)}</p><div class="subject-card-bottom"><span>${pointCount} 知识点 · ${questionCount} 题</span><button data-subject-learn="${escapeHTML(subject.id)}" aria-label="学习${escapeHTML(subject.name)}">开始学习 ${icon('arrow')}</button></div></article>`;
    }).join('');

    const recentContainer = $('#recent-list');
    if (!state.progress.recent.length) recentContainer.innerHTML = '<div class="recent-empty"><span>☁</span>还没有学习足迹<br>今天的第一小步，随时开始。</div>';
    else recentContainer.innerHTML = state.progress.recent.slice(0, 6).map(item => `<div class="recent-item"><span class="recent-symbol">${icon(item.type === 'question' ? 'pen' : 'book')}</span><div><strong>${escapeHTML(item.title || '学习记录')}</strong><small>${escapeHTML(item.subjectName || '知识库')} · ${item.type === 'question' ? (item.correct ? '回答正确' : '需要复习') : (assessNames[item.level] || '知识卡片')}</small></div><span class="recent-time">${relativeTime(item.at)}</span></div>`).join('');
    updateReviewBadges();
  }

  /* 知识卡片 */
  function currentLearnPoints() {
    const subject = getSubject(state.learnSubject);
    if (!subject) return [];
    const chapters = state.learnChapter === 'all' ? subject.chapters : subject.chapters.filter(chapter => chapter.id === state.learnChapter);
    return chapters.flatMap(chapter => chapter.keyPoints.map(point => pointMap.get(pointKey(subject.id, point.id))).filter(Boolean));
  }

  function ensureLearnSelection() {
    if (!getSubject(state.learnSubject)) state.learnSubject = state.subjects[0]?.id || '';
    const subject = getSubject(state.learnSubject);
    if (subject && state.learnChapter !== 'all' && !subject.chapters.some(chapter => chapter.id === state.learnChapter)) state.learnChapter = 'all';
  }

  function renderLearn() {
    ensureLearnSelection();
    const subject = getSubject(state.learnSubject);
    $('#learn-subject').innerHTML = state.subjects.map(item => `<option value="${escapeHTML(item.id)}"${item.id === state.learnSubject ? ' selected' : ''}>${escapeHTML(item.name)}</option>`).join('');
    if (!subject) {
      $('#learn-content').hidden = true;
      $('#learn-empty').hidden = false;
      $('#learn-empty').innerHTML = emptyState('还没有知识卡片', '先导入包含 chapters 与 keyPoints 的学科数据，再来翻卡片吧。', true);
      return;
    }
    $('#learn-content').hidden = false;
    $('#chapter-chips').innerHTML = [`<button data-chapter="all" class="${state.learnChapter === 'all' ? 'active' : ''}" aria-pressed="${state.learnChapter === 'all'}">全部章节</button>`, ...subject.chapters.map(chapter => `<button data-chapter="${escapeHTML(chapter.id)}" class="${state.learnChapter === chapter.id ? 'active' : ''}" aria-pressed="${state.learnChapter === chapter.id}">${escapeHTML(chapter.title)}</button>`)].join('');
    const points = currentLearnPoints();
    state.learnIndex = clamp(state.learnIndex, 0, Math.max(0, points.length - 1));
    $('#learn-position').textContent = points.length ? `${state.learnIndex + 1} / ${points.length}` : '0 / 0';
    const chapter = state.learnChapter === 'all' ? null : subject.chapters.find(item => item.id === state.learnChapter);
    const chapterPoints = chapter ? chapter.keyPoints : subject.chapters.flatMap(item => item.keyPoints);
    const known = chapterPoints.filter(point => state.progress.selfAssess[pointKey(subject.id, point.id)]?.level === 'known').length;
    const percent = chapterPoints.length ? Math.round(known / chapterPoints.length * 100) : 0;
    $('#learn-chapter-info').innerHTML = `<h2>${escapeHTML(chapter?.title || subject.name)}</h2><h3>${escapeHTML(chapter?.titleEn || subject.nameEn || '')}</h3><p>${escapeHTML(chapter?.summary || subject.description || '一张一张，慢慢建立属于自己的知识地图。')}</p>${state.settings.language === 'both' && chapter?.summaryEn ? `<p class="chapter-summary-en">${escapeHTML(chapter.summaryEn)}</p>` : ''}`;
    $('#chapter-known').textContent = `${percent}%`;
    $('#chapter-progress-bar').style.width = `${percent}%`;

    const layout = $('.flashcard-layout');
    if (!points.length) {
      layout.hidden = true;
      $('#learn-empty').hidden = false;
      $('#learn-empty').innerHTML = emptyState('这一章还没有知识点', '可以切换上方章节，或导入包含 keyPoints 的数据。', false);
      return;
    }
    layout.hidden = false;
    $('#learn-empty').hidden = true;
    renderFlashcard(points[state.learnIndex]);
  }

  function renderFlashcard(point) {
    state.flipped = false;
    $('#flashcard').classList.remove('flipped');
    $('#flashcard').setAttribute('aria-pressed', 'false');
    $('#card-category').textContent = point.chapterTitle;
    $('#card-title').textContent = point.title;
    $('#card-title-en').textContent = point.titleEn || '';
    $('#card-title-en').hidden = state.settings.language !== 'both';
    $('#card-formula').textContent = point.formula || '理解 · 联想 · 归纳';
    $('#card-back-title').textContent = point.title;
    $('#card-explanation').textContent = point.explanation || '这个知识点还没有中文解释。';
    $('#card-explanation-en').textContent = point.explanationEn || '';
    $('#card-explanation-en').hidden = state.settings.language !== 'both' || !point.explanationEn;
    $('#card-mistake').textContent = point.mistake || '注意理解公式的适用条件，而不只是记住形式。';
    $('#card-mistake').hidden = !point.mistake;
    const key = pointKey(point.subjectId, point.id);
    $$('.self-assess button').forEach(button => {
      const active = state.progress.selfAssess[key]?.level === button.dataset.assess;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const points = currentLearnPoints();
    $('#card-prev').disabled = points.length <= 1;
    $('#card-next').disabled = points.length <= 1;
    const start = Math.max(0, Math.min(points.length - 7, state.learnIndex - 3));
    $('#card-dots').innerHTML = points.slice(start, start + 7).map((_, index) => `<i class="${start + index === state.learnIndex ? 'active' : ''}"></i>`).join('');
  }

  function flipCard() {
    if (!currentLearnPoints().length) return;
    state.flipped = !state.flipped;
    $('#flashcard').classList.toggle('flipped', state.flipped);
    $('#flashcard').setAttribute('aria-pressed', String(state.flipped));
  }

  function moveCard(direction) {
    const points = currentLearnPoints();
    if (!points.length) return;
    state.learnIndex = (state.learnIndex + direction + points.length) % points.length;
    $('#learn-position').textContent = `${state.learnIndex + 1} / ${points.length}`;
    renderFlashcard(points[state.learnIndex]);
  }

  function assessCurrent(level) {
    const point = currentLearnPoints()[state.learnIndex];
    if (!point || !assessNames[level]) return;
    const key = pointKey(point.subjectId, point.id);
    state.progress.selfAssess[key] = { level, subjectId: point.subjectId, chapterId: point.chapterId, updatedAt: new Date().toISOString() };
    todayRecord().studied += 1;
    addRecent({ type: 'point', subjectId: point.subjectId, chapterId: point.chapterId, itemId: point.id, title: point.title, subjectName: point.subjectName, level });
    persistProgress();
    $$('.self-assess button').forEach(button => {
      const active = button.dataset.assess === level;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    toast(`已记录为「${assessNames[level]}」`);
    const chapter = getSubject(point.subjectId)?.chapters.find(item => item.id === point.chapterId);
    const relevant = state.learnChapter === 'all' ? getSubject(point.subjectId).chapters.flatMap(item => item.keyPoints) : chapter?.keyPoints || [];
    const known = relevant.filter(item => state.progress.selfAssess[pointKey(point.subjectId, item.id)]?.level === 'known').length;
    const percent = relevant.length ? Math.round(known / relevant.length * 100) : 0;
    $('#chapter-known').textContent = `${percent}%`;
    $('#chapter-progress-bar').style.width = `${percent}%`;
  }

  /* 刷题 */
  function populatePracticeFilters() {
    $('#practice-subject').innerHTML = `<option value="all">全部学科</option>${state.subjects.map(subject => `<option value="${escapeHTML(subject.id)}">${escapeHTML(subject.name)}</option>`).join('')}`;
    if (state.practiceSubject !== 'all' && !getSubject(state.practiceSubject)) state.practiceSubject = 'all';
    $('#practice-subject').value = state.practiceSubject;
    const subject = getSubject(state.practiceSubject);
    $('#practice-chapter').innerHTML = `<option value="all">全部章节</option>${(subject?.chapters || []).map(chapter => `<option value="${escapeHTML(chapter.id)}">${escapeHTML(chapter.title)}</option>`).join('')}`;
    if (state.practiceChapter !== 'all' && !subject?.chapters.some(chapter => chapter.id === state.practiceChapter)) state.practiceChapter = 'all';
    $('#practice-chapter').value = state.practiceChapter;
    $('#practice-type').value = state.practiceType;
  }

  function shuffled(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function startPractice(options) {
    if (options) {
      if (options.subjectId !== undefined) state.practiceSubject = options.subjectId || 'all';
      if (options.chapterId !== undefined) state.practiceChapter = options.chapterId;
      if (options.type !== undefined) state.practiceType = options.type;
    }
    const filtered = allQuestions().filter(question =>
      (state.practiceSubject === 'all' || question.subjectId === state.practiceSubject) &&
      (state.practiceChapter === 'all' || question.chapterId === state.practiceChapter) &&
      (state.practiceType === 'all' || question.type === state.practiceType)
    );
    state.practiceQueue = shuffled(filtered);
    state.practiceIndex = 0;
    state.sessionResults = [];
    state.sessionComplete = false;
    prepareQuestion();
  }

  function startSingleQuestion(key) {
    const question = getQuestion(key);
    if (!question) { toast('这道题已不在当前题库中。', 'error'); return; }
    state.practiceSubject = question.subjectId;
    state.practiceChapter = 'all';
    state.practiceType = 'all';
    state.practiceQueue = [question];
    state.practiceIndex = 0;
    state.sessionResults = [];
    state.sessionComplete = false;
    prepareQuestion();
    navigate('practice');
  }

  function prepareQuestion() {
    state.selected = new Set();
    state.numericAnswer = '';
    state.submitted = false;
    state.showHint = false;
  }

  function currentQuestion() { return state.practiceQueue[state.practiceIndex] || null; }

  function renderPractice() {
    populatePracticeFilters();
    $('#practice-content').hidden = false;
    if (!allQuestions().length) {
      $('.practice-filter').hidden = true;
      $('#question-card').hidden = true;
      $('#practice-empty').hidden = false;
      $('#practice-empty').innerHTML = emptyState('题库还没有题目', '导入包含 questions 的学科 JSON，或等待 data/physics.js 提供题库。', true);
      $('#practice-progress').textContent = '0 / 0';
      return;
    }
    $('.practice-filter').hidden = false;
    if (!state.practiceQueue.length && !state.sessionComplete) startPractice();
    if (!state.practiceQueue.length) {
      $('#question-card').hidden = true;
      $('#practice-empty').hidden = false;
      $('#practice-empty').innerHTML = emptyState('没有符合条件的题目', '试试更换学科、章节或题型筛选。', false);
      $('#practice-progress').textContent = '0 / 0';
      return;
    }
    $('#practice-empty').hidden = true;
    $('#question-card').hidden = false;
    $('#practice-progress').textContent = `${Math.min(state.practiceIndex + 1, state.practiceQueue.length)} / ${state.practiceQueue.length}`;
    if (state.sessionComplete) renderPracticeSummary();
    else renderQuestion();
  }

  function correctAnswerText(question) {
    if (question.type === 'numeric') return `${question.answer}${question.unit ? ` ${question.unit}` : ''}${question.tolerance ? `（容差 ±${question.tolerance}）` : ''}`;
    return question.answer.map(id => {
      const index = question.options.findIndex(option => option.id === id);
      const option = question.options[index];
      return `${index >= 0 ? String.fromCharCode(65 + index) : id}. ${option?.text || id}`;
    }).join('；');
  }

  function renderQuestion() {
    const question = currentQuestion();
    if (!question) return;
    const key = questionKey(question.subjectId, question.id);
    const favorite = state.progress.favorites.includes(key);
    const difficulty = clamp(Number(question.difficulty) || 1, 1, 3);
    const answerSet = new Set(question.answer);
    let answerArea = '';
    if (question.type === 'numeric') {
      answerArea = `<label class="numeric-answer"><span class="sr-only">数值答案</span><input id="numeric-answer" type="text" inputmode="decimal" autocomplete="off" placeholder="输入数值" value="${escapeHTML(state.numericAnswer)}"${state.submitted ? ' disabled' : ''}><span>${escapeHTML(question.unit || '')}</span></label>`;
    } else {
      answerArea = `<p class="question-instruction">${question.type === 'multiple' ? '请选择所有正确答案，多选或少选均不得分。' : question.type === 'boolean' ? '请判断下面的说法是否正确。' : '请选择一个正确答案。'}</p><div class="options-list" role="group" aria-label="题目选项">${question.options.map((option, index) => {
        const selected = state.selected.has(option.id);
        const isCorrect = answerSet.has(option.id);
        const isWrongSelection = state.submitted && selected && !isCorrect;
        const classes = ['option-item', selected ? 'selected' : '', state.submitted && isCorrect ? 'correct' : '', isWrongSelection ? 'incorrect' : ''].filter(Boolean).join(' ');
        const letter = question.type === 'boolean' ? (index === 0 ? '✓' : '×') : String.fromCharCode(65 + index);
        return `<label class="${classes}"><input type="${question.type === 'multiple' ? 'checkbox' : 'radio'}" name="answer-option" value="${escapeHTML(option.id)}"${selected ? ' checked' : ''}${state.submitted ? ' disabled' : ''}><span class="option-letter">${letter}</span><span class="option-copy">${escapeHTML(option.text)}${state.settings.language === 'both' && option.textEn ? `<small>${escapeHTML(option.textEn)}</small>` : ''}</span>${state.submitted && isCorrect ? '<span class="option-state" aria-label="正确答案">✓</span>' : isWrongSelection ? '<span class="option-state" aria-label="你的选择">×</span>' : ''}</label>`;
      }).join('')}</div>`;
    }

    const result = state.submitted ? state.sessionResults[state.sessionResults.length - 1] : null;
    const resultCorrect = result?.key === key && result.correct;
    const analysis = state.submitted ? `<div class="answer-analysis"><div class="result-banner ${resultCorrect ? 'correct' : 'wrong'}">${icon(resultCorrect ? 'check' : 'close')}${resultCorrect ? '回答正确，很棒！' : '这次没答对，看看解析吧'}</div><div class="correct-answer"><strong>正确答案：</strong>${escapeHTML(correctAnswerText(question))}</div><div class="analysis-copy"><strong>解析：</strong>${escapeHTML(question.explanation || '暂无中文解析。')}</div>${question.explanationEn ? `<div class="analysis-en"><strong>Explanation:</strong> ${escapeHTML(question.explanationEn)}</div>` : ''}${question.source ? `<div class="source-note">来源 / Source：${escapeHTML(question.source)}</div>` : ''}</div>` : '';
    const hint = state.showHint ? `<div class="hint-box"><strong>☼ 解题提示</strong><p>${escapeHTML(question.hint || '暂无提示，试着从基本定义和公式入手。')}</p>${question.hintEn ? `<p class="hint-en">Hint: ${escapeHTML(question.hintEn)}</p>` : ''}</div>` : '';

    $('#question-card').innerHTML = `<div class="question-top"><span class="question-type">${typeNames[question.type]}</span><span class="difficulty" aria-label="难度 ${difficulty} 级">${'★'.repeat(difficulty)}${'☆'.repeat(3 - difficulty)}</span><div class="question-tags">${(question.tags || []).slice(0, 3).map(tag => `<span>${escapeHTML(tag)}</span>`).join('')}</div><button class="favorite-button${favorite ? ' active' : ''}" data-action="toggle-favorite" aria-label="${favorite ? '取消收藏' : '收藏本题'}" aria-pressed="${favorite}">${icon('star')}</button></div><h2 class="question-text">${escapeHTML(question.question)}</h2>${state.settings.language === 'both' && question.questionEn ? `<p class="question-en">${escapeHTML(question.questionEn)}</p>` : ''}<div class="review-card-meta"><span>${escapeHTML(question.subjectName)}</span><span>·</span><span>${escapeHTML(question.chapterTitle)}</span></div>${answerArea}${hint}${analysis}<div class="question-actions"><button class="secondary-button" data-action="show-hint"${state.submitted ? ' disabled' : ''}>${icon('light')}${state.showHint ? '收起提示' : '需要提示'}</button>${state.submitted ? `<button class="primary-button submit-answer" data-action="next-question">${state.practiceIndex >= state.practiceQueue.length - 1 ? '完成本轮' : '下一题'}${icon('arrow')}</button>` : `<button class="primary-button submit-answer" data-action="submit-answer">提交答案${icon('check')}</button>`}</div>`;
  }

  function submitAnswer() {
    const question = currentQuestion();
    if (!question || state.submitted) return;
    let correct = false;
    let answerValue;
    if (question.type === 'numeric') {
      answerValue = state.numericAnswer.trim();
      if (!answerValue) { toast('请先输入数值答案。', 'error'); $('#numeric-answer')?.focus(); return; }
      const numeric = Number(answerValue);
      if (!Number.isFinite(numeric)) { toast('请输入有效数字，例如 9.8 或 -1.6e3。', 'error'); $('#numeric-answer')?.focus(); return; }
      const target = Number(question.answer);
      const tolerance = Number(question.tolerance) || 0;
      correct = Math.abs(numeric - target) <= tolerance;
    } else {
      answerValue = Array.from(state.selected);
      if (!answerValue.length) { toast(question.type === 'multiple' ? '请至少选择一个选项。' : '请先选择答案。', 'error'); return; }
      const expected = [...question.answer].sort();
      const actual = [...answerValue].sort();
      correct = expected.length === actual.length && expected.every((value, index) => value === actual[index]);
    }
    state.submitted = true;
    const key = questionKey(question.subjectId, question.id);
    const previous = state.progress.answers[key] || { attempts: 0, correctCount: 0 };
    state.progress.answers[key] = {
      ...previous,
      subjectId: question.subjectId,
      chapterId: question.chapterId,
      questionId: question.id,
      attempts: (Number(previous.attempts) || 0) + 1,
      correctCount: (Number(previous.correctCount) || 0) + (correct ? 1 : 0),
      correct,
      lastAnswer: answerValue,
      lastAt: new Date().toISOString()
    };
    if (correct) state.progress.wrong = state.progress.wrong.filter(item => item !== key);
    else state.progress.wrong = unique([key, ...state.progress.wrong]);
    const today = todayRecord();
    today.answered += 1;
    if (correct) today.correct += 1;
    addRecent({ type: 'question', subjectId: question.subjectId, chapterId: question.chapterId, itemId: question.id, title: question.question, subjectName: question.subjectName, correct });
    state.sessionResults.push({ key, correct });
    persistProgress();
    updateReviewBadges();
    renderQuestion();
    $('.answer-analysis')?.scrollIntoView({ behavior: state.settings.reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
  }

  function nextQuestion() {
    if (!state.submitted) return;
    if (state.practiceIndex >= state.practiceQueue.length - 1) {
      state.sessionComplete = true;
      renderPracticeSummary();
      return;
    }
    state.practiceIndex += 1;
    prepareQuestion();
    renderPractice();
    $('#question-card').scrollIntoView({ behavior: state.settings.reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function renderPracticeSummary() {
    const correct = state.sessionResults.filter(result => result.correct).length;
    const total = state.sessionResults.length;
    const percent = total ? Math.round(correct / total * 100) : 0;
    $('#question-card').hidden = false;
    $('#question-card').innerHTML = `<div class="empty-state-inner" style="margin:auto;text-align:center;padding:25px 0"><span class="empty-icon" style="display:grid;place-items:center;width:70px;height:70px;margin:0 auto 18px;border-radius:24px;background:var(--mint-soft);color:var(--mint)">${icon('spark')}</span><span class="section-kicker">SESSION COMPLETE</span><h2 style="color:var(--text-strong);margin:5px 0">这一轮学习完成啦</h2><p style="color:var(--muted);font-size:13px">答对 ${correct} / ${total} 题 · 正确率 ${percent}%</p><div class="tiny-progress" style="max-width:330px;margin:20px auto;color:var(--mint)"><i style="width:${percent}%"></i></div><p style="color:var(--muted);font-size:11px">${percent >= 80 ? '状态很好，记得回头翻翻知识卡片。' : '不用着急，错题已经收好，理解后再试一次。'}</p><div class="empty-actions"><button class="primary-button" data-action="reset-practice">${icon('refresh')}再练一轮</button><button class="secondary-button" data-nav="review">查看错题与收藏</button></div></div>`;
  }

  function toggleFavorite() {
    const question = currentQuestion();
    if (!question) return;
    const key = questionKey(question.subjectId, question.id);
    const exists = state.progress.favorites.includes(key);
    state.progress.favorites = exists ? state.progress.favorites.filter(item => item !== key) : unique([key, ...state.progress.favorites]);
    persistProgress();
    updateReviewBadges();
    renderQuestion();
    toast(exists ? '已取消收藏' : '已加入收藏');
  }

  /* 错题与收藏 */
  function updateReviewBadges() {
    const wrong = state.progress.wrong.filter(key => questionMap.has(key)).length;
    const favorites = state.progress.favorites.filter(key => questionMap.has(key)).length;
    $('#wrong-count').textContent = wrong;
    $('#favorite-count').textContent = favorites;
    $('#review-count').textContent = wrong + favorites;
    $('#review-count').hidden = wrong + favorites === 0;
  }

  function renderReview() {
    const wrong = state.reviewTab === 'wrong';
    $$('.review-tabs [role="tab"]').forEach(tab => {
      const active = tab.dataset.reviewTab === state.reviewTab;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    $('#review-list').setAttribute('aria-labelledby', wrong ? 'wrong-tab' : 'favorite-tab');
    updateReviewBadges();
    const keys = (wrong ? state.progress.wrong : state.progress.favorites).filter(key => questionMap.has(key));
    if (!keys.length) {
      $('#review-list').innerHTML = `<div class="empty-state glass">${emptyState(wrong ? '错题本空空如也' : '还没有收藏题目', wrong ? '刷题时答错的题会自动来到这里；答对重做后会自动移出。' : '刷题时点击星标，把值得回看的题目留在这里。', false)}<button class="primary-button" data-nav="practice">${icon('pen')}去刷题</button></div>`;
      return;
    }
    $('#review-list').innerHTML = keys.map(key => {
      const question = getQuestion(key);
      const answer = state.progress.answers[key];
      return `<article class="review-card glass"><div><div class="review-card-meta"><span class="question-type">${typeNames[question.type]}</span><span>${escapeHTML(question.subjectName)} · ${escapeHTML(question.chapterTitle)}</span>${answer ? `<span>· 已练 ${Number(answer.attempts) || 0} 次</span>` : ''}</div><h3>${escapeHTML(question.question)}</h3><p>${wrong ? `正确答案：${escapeHTML(correctAnswerText(question))}` : escapeHTML(question.questionEn || (question.tags || []).join(' · ') || '值得再看一遍的好题')}</p></div><div class="review-card-actions"><button class="secondary-button" data-redo="${escapeHTML(key)}">${icon('refresh')}重做</button><button class="icon-button" data-remove-review="${escapeHTML(key)}" aria-label="${wrong ? '从错题本移除' : '取消收藏'}">${icon(wrong ? 'trash' : 'close')}</button></div></article>`;
    }).join('');
  }

  function removeFromReview(key) {
    if (!getQuestion(key)) return;
    if (state.reviewTab === 'wrong') state.progress.wrong = state.progress.wrong.filter(item => item !== key);
    else state.progress.favorites = state.progress.favorites.filter(item => item !== key);
    persistProgress();
    renderReview();
    toast(state.reviewTab === 'wrong' ? '已从错题本移除' : '已取消收藏');
  }

  /* 数据导入与导出 */
  function openDataDialog() {
    $('#import-feedback').hidden = true;
    $('#data-summary').textContent = `当前 ${state.subjects.length} 个学科 · ${allQuestions().length} 道题`;
    const dialog = $('#data-dialog');
    if (!dialog.open) dialog.showModal();
  }

  function showImportFeedback(message, success) {
    const feedback = $('#import-feedback');
    feedback.hidden = false;
    feedback.classList.toggle('success', !!success);
    feedback.textContent = message;
  }

  function importJSONText(text) {
    let data;
    try { data = JSON.parse(String(text || '').replace(/^\uFEFF/, '')); }
    catch (error) { showImportFeedback(`JSON 解析失败：${error.message}\n请检查引号、逗号与括号是否完整。`, false); return; }
    const result = Store.validateStudyData(data);
    if (!result.valid) {
      showImportFeedback(`数据校验未通过（共 ${result.errors.length} 条提示）：\n${result.errors.slice(0, 10).map((error, index) => `${index + 1}. ${error}`).join('\n')}${result.errors.length > 10 ? '\n……请修正后重试。' : ''}`, false);
      return;
    }
    const merged = new Map(state.importedSubjects.map(subject => [subject.id, subject]));
    data.subjects.forEach(subject => merged.set(subject.id, subject));
    const imported = { subjects: Array.from(merged.values()) };
    if (!Store.saveImported(imported)) {
      showImportFeedback('数据有效，但浏览器无法保存（可能是存储空间不足或隐私模式限制）。请导出备份后检查浏览器设置。', false);
      return;
    }
    state.importedSubjects = imported.subjects;
    mergeSubjects();
    ensureLearnSelection();
    showImportFeedback(`导入成功：新增或更新 ${data.subjects.length} 个学科。当前共 ${state.subjects.length} 个学科。`, true);
    $('#json-input').value = '';
    $('#data-summary').textContent = `当前 ${state.subjects.length} 个学科 · ${allQuestions().length} 道题`;
    startPractice();
    renderView(state.view);
    updateReviewBadges();
    toast('学科数据导入成功');
  }

  function exportData() {
    if (!state.subjects.length) { toast('当前没有可导出的学科数据。', 'error'); return; }
    const payload = { subjects: state.subjects };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `巷陌无猫了的学习知识库-${Store.localDateKey()}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(`已导出 ${state.subjects.length} 个学科`);
  }

  function showConfirm(title, message, callback) {
    $('#confirm-title').textContent = title;
    $('#confirm-message').textContent = message;
    confirmCallback = callback;
    $('#confirm-dialog').showModal();
  }

  /* 设置与壁纸 */
  function applySettings() {
    const root = document.documentElement;
    root.dataset.theme = state.settings.theme;
    root.dataset.reduceMotion = String(state.settings.reduceMotion);
    root.lang = 'zh-CN';
    const wallpaper = state.settings.wallpaper;
    root.style.setProperty('--wallpaper-opacity', String(wallpaper.opacity / 100));
    root.style.setProperty('--wallpaper-blur', `${wallpaper.blur}px`);
    root.style.setProperty('--overlay', state.settings.theme === 'dark' ? `rgba(15,27,22,${wallpaper.overlay / 100})` : `rgba(248,252,249,${wallpaper.overlay / 100})`);
    if (wallpaper.accent && safeColor(wallpaper.accent) !== '#6fae94') {
      root.style.setProperty('--mint', wallpaper.accent);
      root.style.setProperty('--mint-deep', wallpaper.accent);
    } else {
      root.style.removeProperty('--mint');
      root.style.removeProperty('--mint-deep');
    }
    $$('.segmented [data-language]').forEach(button => button.classList.toggle('active', button.dataset.language === state.settings.language));
  }

  function renderSettings() {
    $('#daily-goal').value = state.settings.dailyGoal;
    $('#language-toggle').setAttribute('aria-checked', String(state.settings.language === 'both'));
    $('#motion-toggle').setAttribute('aria-checked', String(state.settings.reduceMotion));
    $$('#theme-options button').forEach(button => button.classList.toggle('active', button.dataset.theme === state.settings.theme));
    const wallpaper = state.settings.wallpaper;
    $('#wallpaper-opacity').value = wallpaper.opacity;
    $('#wallpaper-blur').value = wallpaper.blur;
    $('#wallpaper-overlay').value = wallpaper.overlay;
    updateWallpaperOutputs();
  }

  function updateWallpaperOutputs() {
    $('#wallpaper-opacity-value').textContent = `${state.settings.wallpaper.opacity}%`;
    $('#wallpaper-blur-value').textContent = `${state.settings.wallpaper.blur} px`;
    $('#wallpaper-overlay-value').textContent = `${state.settings.wallpaper.overlay}%`;
  }

  function setLanguage(language) {
    state.settings.language = language === 'both' ? 'both' : 'zh';
    persistSettings();
    applySettings();
    renderView(state.view);
  }

  function clearWallpaperElement() {
    const container = $('#wallpaper');
    const video = $('video', container);
    if (video) { video.pause(); video.removeAttribute('src'); video.load(); }
    container.replaceChildren();
    container.style.backgroundImage = '';
    if (state.wallpaperObjectUrl) {
      URL.revokeObjectURL(state.wallpaperObjectUrl);
      state.wallpaperObjectUrl = '';
    }
  }

  function attachWallpaper(url, mediaType) {
    const container = $('#wallpaper');
    if (mediaType === 'video') {
      const video = document.createElement('video');
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = 'auto';
      video.setAttribute('aria-hidden', 'true');
      video.src = url;
      video.addEventListener('error', () => {
        if (!wallpaperErrorShown) {
          wallpaperErrorShown = true;
          toast('背景视频加载失败，请检查 URL、格式或跨域限制。', 'error', 4500);
        }
      }, { once: true });
      container.appendChild(video);
      video.play().catch(() => { /* 静音视频通常可播放；壁纸引擎可能自行控制 */ });
    } else {
      container.style.backgroundImage = `url(${JSON.stringify(url)})`;
    }
  }

  async function renderWallpaper() {
    const token = ++state.wallpaperRenderToken;
    const wallpaper = state.settings.wallpaper;
    clearWallpaperElement();
    wallpaperErrorShown = false;
    if (wallpaper.kind === 'default' || !wallpaper.url && wallpaper.kind !== 'local') return;
    if (wallpaper.kind === 'local') {
      try {
        const blob = await Store.loadWallpaperBlob();
        if (token !== state.wallpaperRenderToken) return;
        if (!blob) {
          state.settings.wallpaper.kind = 'default';
          persistSettings();
          toast('未找到已保存的本地壁纸，已恢复默认背景。', 'error');
          return;
        }
        state.wallpaperObjectUrl = URL.createObjectURL(blob);
        attachWallpaper(state.wallpaperObjectUrl, String(blob.type).startsWith('video/') ? 'video' : 'image');
      } catch (error) {
        console.error(error);
        toast('无法读取本地壁纸，IndexedDB 在当前环境不可用。可改用网络 URL。', 'error', 5000);
      }
      return;
    }
    attachWallpaper(wallpaper.url, wallpaper.mediaType);
  }

  async function importWallpaperFile(file) {
    if (!file) return;
    const extension = file.name.split('.').pop().toLowerCase();
    const imageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    const videoTypes = ['video/mp4', 'video/webm'];
    const inferredType = file.type || (['mp4'].includes(extension) ? 'video/mp4' : ['webm'].includes(extension) ? 'video/webm' : ['jpg', 'jpeg'].includes(extension) ? 'image/jpeg' : extension === 'png' ? 'image/png' : extension === 'webp' ? 'image/webp' : extension === 'gif' ? 'image/gif' : '');
    if (![...imageTypes, ...videoTypes].includes(inferredType)) { toast('仅支持 JPG、PNG、WebP、GIF、MP4 或 WebM 文件。', 'error'); return; }
    if (file.size > 150 * 1024 * 1024) { toast('文件超过 150 MB，请压缩后再导入。', 'error'); return; }
    const mediaType = videoTypes.includes(inferredType) ? 'video' : 'image';
    const blob = file.type ? file : file.slice(0, file.size, inferredType);
    try {
      await Store.saveWallpaperBlob(blob);
      state.settings.wallpaper.kind = 'local';
      state.settings.wallpaper.mediaType = mediaType;
      state.settings.wallpaper.url = '';
      persistSettings();
      await renderWallpaper();
      toast(`${mediaType === 'video' ? '视频' : '图片'}壁纸已保存并应用`);
    } catch (error) {
      console.error(error);
      toast('壁纸保存失败：当前环境无法使用 IndexedDB，或磁盘空间不足。', 'error', 5000);
    } finally {
      $('#wallpaper-file').value = '';
    }
  }

  function applyWallpaperURL() {
    const input = $('#wallpaper-url');
    const value = input.value.trim();
    let parsed;
    try {
      parsed = new URL(value);
      if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('protocol');
    } catch (_) { toast('请输入以 http:// 或 https:// 开头的有效 URL。', 'error'); input.focus(); return; }
    state.settings.wallpaper.kind = 'url';
    state.settings.wallpaper.mediaType = $('#wallpaper-url-type').value === 'video' ? 'video' : 'image';
    state.settings.wallpaper.url = parsed.href;
    persistSettings();
    renderWallpaper();
    input.value = '';
    toast('网络壁纸已应用；离线时将无法加载。');
  }

  async function restoreWallpaper() {
    state.settings.wallpaper.kind = 'default';
    state.settings.wallpaper.url = '';
    state.settings.wallpaper.mediaType = 'image';
    state.settings.wallpaper.accent = '';
    persistSettings();
    applySettings();
    renderWallpaper();
    try { await Store.removeWallpaperBlob(); }
    catch (error) { console.warn('本地壁纸 Blob 未能删除：', error); }
    toast('已恢复默认清新背景');
  }

  function normalizeEngineURL(value) {
    const text = String(value || '').trim();
    if (!text) return '';
    if (/^[a-z]+:\/\//i.test(text) || text.startsWith('blob:') || text.startsWith('data:')) return text;
    return `file:///${text.replace(/\\/g, '/').replace(/^\//, '')}`;
  }

  function engineColor(value) {
    const parts = String(value || '').trim().split(/\s+/).map(Number);
    if (parts.length < 3 || parts.some(number => !Number.isFinite(number))) return '';
    const scale = parts.slice(0, 3).some(number => number > 1) ? 1 : 255;
    return `#${parts.slice(0, 3).map(number => Math.round(clamp(number * scale, 0, 255)).toString(16).padStart(2, '0')).join('')}`;
  }

  function setupWallpaperEngine() {
    window.wallpaperPropertyListener = {
      applyUserProperties(properties) {
        const wallpaper = state.settings.wallpaper;
        let changed = false;
        if (properties.backgroundimage && properties.backgroundimage.value) {
          wallpaper.kind = 'engine'; wallpaper.mediaType = 'image'; wallpaper.url = normalizeEngineURL(properties.backgroundimage.value); changed = true;
        }
        if (properties.backgroundvideo && properties.backgroundvideo.value) {
          wallpaper.kind = 'engine'; wallpaper.mediaType = 'video'; wallpaper.url = normalizeEngineURL(properties.backgroundvideo.value); changed = true;
        }
        if (properties.backgroundopacity) { wallpaper.opacity = clamp(Number(properties.backgroundopacity.value) || 65, 10, 100); changed = true; }
        if (properties.backgroundblur) { wallpaper.blur = clamp(Number(properties.backgroundblur.value) || 0, 0, 24); changed = true; }
        if (properties.backgroundoverlay) { wallpaper.overlay = clamp(Number(properties.backgroundoverlay.value) || 0, 0, 90); changed = true; }
        if (properties.schemecolor) { wallpaper.accent = engineColor(properties.schemecolor.value); changed = true; }
        if (changed) {
          persistSettings(); applySettings(); renderWallpaper();
          if (state.view === 'settings') renderSettings();
        }
      }
    };
  }

  /* 事件绑定 */
  function bindEvents() {
    document.addEventListener('click', event => {
      const nav = event.target.closest('[data-nav]');
      if (nav) { event.preventDefault(); navigate(nav.dataset.nav, { focus: true }); return; }
      const action = event.target.closest('[data-action]');
      if (action) {
        const name = action.dataset.action;
        if (name === 'open-data') openDataDialog();
        if (name === 'export-data') exportData();
        if (name === 'quick-start') {
          if (allQuestions().length) { startPractice(); navigate('practice'); }
          else if (allPoints().length) navigate('learn');
          else openDataDialog();
        }
        if (name === 'reset-practice') { startPractice(); state.sessionComplete = false; renderPractice(); }
        if (name === 'submit-answer') submitAnswer();
        if (name === 'next-question') nextQuestion();
        if (name === 'toggle-favorite') toggleFavorite();
        if (name === 'show-hint') { state.showHint = !state.showHint; renderQuestion(); }
        return;
      }
      const subjectLearn = event.target.closest('[data-subject-learn]');
      if (subjectLearn) { state.learnSubject = subjectLearn.dataset.subjectLearn; state.learnChapter = 'all'; state.learnIndex = 0; navigate('learn'); return; }
      const chapter = event.target.closest('[data-chapter]');
      if (chapter) { state.learnChapter = chapter.dataset.chapter; state.learnIndex = 0; renderLearn(); return; }
      const language = event.target.closest('[data-language]');
      if (language) { setLanguage(language.dataset.language); return; }
      const assess = event.target.closest('[data-assess]');
      if (assess) { assessCurrent(assess.dataset.assess); return; }
      const redo = event.target.closest('[data-redo]');
      if (redo) { startSingleQuestion(redo.dataset.redo); return; }
      const remove = event.target.closest('[data-remove-review]');
      if (remove) { removeFromReview(remove.dataset.removeReview); return; }
      const reviewTab = event.target.closest('[data-review-tab]');
      if (reviewTab) { state.reviewTab = reviewTab.dataset.reviewTab; renderReview(); return; }
      const theme = event.target.closest('#theme-options [data-theme]');
      if (theme) { state.settings.theme = theme.dataset.theme; persistSettings(); applySettings(); renderSettings(); return; }
      if (event.target.closest('[data-close-dialog]')) event.target.closest('dialog').close();
    });

    $('#menu-button').addEventListener('click', () => $('#sidebar').classList.contains('open') ? closeMobileNav() : openMobileNav());
    $('#nav-scrim').addEventListener('click', closeMobileNav);
    $('#learn-subject').addEventListener('change', event => { state.learnSubject = event.target.value; state.learnChapter = 'all'; state.learnIndex = 0; renderLearn(); });
    $('#flashcard').addEventListener('click', flipCard);
    $('#card-prev').addEventListener('click', () => moveCard(-1));
    $('#card-next').addEventListener('click', () => moveCard(1));
    $('#practice-subject').addEventListener('change', event => { state.practiceSubject = event.target.value; state.practiceChapter = 'all'; startPractice(); renderPractice(); });
    $('#practice-chapter').addEventListener('change', event => { state.practiceChapter = event.target.value; startPractice(); renderPractice(); });
    $('#practice-type').addEventListener('change', event => { state.practiceType = event.target.value; startPractice(); renderPractice(); });

    $('#question-card').addEventListener('change', event => {
      if (!event.target.matches('input[name="answer-option"]') || state.submitted) return;
      const question = currentQuestion();
      if (!question) return;
      if (question.type === 'multiple') {
        if (event.target.checked) state.selected.add(event.target.value);
        else state.selected.delete(event.target.value);
      } else {
        state.selected = new Set([event.target.value]);
        $$('input[name="answer-option"]', $('#question-card')).forEach(input => { input.checked = input.value === event.target.value; });
      }
      $$('.option-item', $('#question-card')).forEach(label => {
        const input = $('input', label);
        label.classList.toggle('selected', state.selected.has(input.value));
      });
    });
    $('#question-card').addEventListener('input', event => { if (event.target.id === 'numeric-answer') state.numericAnswer = event.target.value; });
    $('#question-card').addEventListener('keydown', event => {
      if (event.target.id === 'numeric-answer' && event.key === 'Enter' && !state.submitted) { event.preventDefault(); submitAnswer(); }
    });

    $('#export-data').addEventListener('click', exportData);
    $('#import-json').addEventListener('click', () => {
      const text = $('#json-input').value.trim();
      if (!text) { showImportFeedback('请先选择 JSON 文件，或粘贴 JSON 内容。', false); return; }
      importJSONText(text);
    });
    $('#json-file').addEventListener('change', async event => {
      const file = event.target.files[0];
      if (!file) return;
      if (file.size > 10 * 1024 * 1024) { showImportFeedback('JSON 文件超过 10 MB，请拆分后再导入。', false); return; }
      try { $('#json-input').value = await file.text(); showImportFeedback('文件已读取，请点击「校验并导入」。', true); }
      catch (error) { showImportFeedback(`文件读取失败：${error.message}`, false); }
      finally { event.target.value = ''; }
    });
    $('#data-dialog').addEventListener('click', event => {
      if (event.target !== event.currentTarget) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close();
    });
    $('#confirm-cancel').addEventListener('click', () => { confirmCallback = null; $('#confirm-dialog').close(); });
    $('#confirm-ok').addEventListener('click', () => {
      const callback = confirmCallback;
      confirmCallback = null;
      $('#confirm-dialog').close();
      if (callback) callback();
    });
    $('#confirm-dialog').addEventListener('close', () => { confirmCallback = null; });

    $('#daily-goal').addEventListener('change', event => {
      const value = Math.round(Number(event.target.value));
      if (!Number.isFinite(value) || value < 1 || value > 200) { toast('每日目标需为 1–200 之间的整数。', 'error'); event.target.value = state.settings.dailyGoal; return; }
      state.settings.dailyGoal = value;
      persistSettings();
      event.target.value = value;
      toast('每日目标已更新');
    });
    $('#language-toggle').addEventListener('click', () => setLanguage(state.settings.language === 'both' ? 'zh' : 'both'));
    $('#motion-toggle').addEventListener('click', () => {
      state.settings.reduceMotion = !state.settings.reduceMotion;
      persistSettings(); applySettings(); renderSettings();
    });
    $('#reset-progress').addEventListener('click', () => showConfirm('清除全部学习记录？', '将删除答题统计、连续学习记录、知识自评、错题和收藏；学科数据与壁纸设置会保留。此操作不可撤销。', () => {
      state.progress = Store.freshProgress();
      Store.clearProgress();
      updateReviewBadges();
      toast('学习记录已清除');
    }));
    $('#wallpaper-file').addEventListener('change', event => importWallpaperFile(event.target.files[0]));
    $('#wallpaper-url-form').addEventListener('submit', event => { event.preventDefault(); applyWallpaperURL(); });
    $('#restore-wallpaper').addEventListener('click', restoreWallpaper);
    [['wallpaper-opacity', 'opacity'], ['wallpaper-blur', 'blur'], ['wallpaper-overlay', 'overlay']].forEach(([id, key]) => {
      $(`#${id}`).addEventListener('input', event => {
        state.settings.wallpaper[key] = Number(event.target.value);
        applySettings(); updateWallpaperOutputs(); persistSettings();
      });
    });

    $$('.review-tabs [role="tab"]').forEach((tab, index, tabs) => tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      next.focus(); next.click();
    }));

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMobileNav();
      if (state.view !== 'learn' || $('dialog[open]') || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (event.key === 'ArrowLeft') { event.preventDefault(); moveCard(-1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); moveCard(1); }
      if (event.code === 'Space' && (!event.target.closest('button') || event.target.id === 'flashcard')) { event.preventDefault(); flipCard(); }
    });
    window.addEventListener('hashchange', () => {
      const view = location.hash.slice(1);
      if (allowedViews.includes(view) && view !== state.view) navigate(view);
    });
    window.addEventListener('beforeunload', clearWallpaperElement);
  }

  function init() {
    mergeSubjects();
    applySettings();
    bindEvents();
    setupWallpaperEngine();
    renderWallpaper();
    updateReviewBadges();
    const initialView = location.hash.slice(1);
    navigate(allowedViews.includes(initialView) ? initialView : 'dashboard');
    dataLoadWarnings.forEach((warning, index) => setTimeout(() => toast(warning, 'error', 6500), 350 + index * 150));
    if (!window.STUDY_DATA && !window.PROBABILITY_DATA) console.info('未检测到内置学科数据，应用已进入空数据模式。可通过「数据管理」导入学科 JSON。');
  }

  init();
})();
