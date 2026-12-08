/* 数据校验、localStorage 与 IndexedDB。以经典脚本运行，兼容 file://。 */
(function (global) {
  'use strict';

  const KEYS = Object.freeze({
    progress: 'xiangmo-study.progress.v1',
    settings: 'xiangmo-study.settings.v1',
    imported: 'xiangmo-study.imported.v1'
  });
  const DB_NAME = 'xiangmo-study-media';
  const DB_VERSION = 1;
  const MEDIA_STORE = 'wallpapers';
  const ACTIVE_MEDIA = 'active-wallpaper';
  const QUESTION_TYPES = ['single', 'multiple', 'boolean', 'numeric'];

  const DEFAULT_SETTINGS = Object.freeze({
    theme: 'light',
    language: 'zh',
    dailyGoal: 20,
    reduceMotion: false,
    wallpaper: Object.freeze({
      kind: 'default',
      mediaType: 'image',
      url: '',
      opacity: 65,
      blur: 0,
      overlay: 35,
      accent: ''
    })
  });

  function freshProgress() {
    return { answers: {}, selfAssess: {}, favorites: [], wrong: [], recent: [], daily: {} };
  }

  function cloneDefaults() {
    return {
      theme: DEFAULT_SETTINGS.theme,
      language: DEFAULT_SETTINGS.language,
      dailyGoal: DEFAULT_SETTINGS.dailyGoal,
      reduceMotion: DEFAULT_SETTINGS.reduceMotion,
      wallpaper: { ...DEFAULT_SETTINGS.wallpaper }
    };
  }

  function storageGet(key) {
    try { return global.localStorage ? global.localStorage.getItem(key) : null; }
    catch (error) { console.warn('无法读取 localStorage：', error); return null; }
  }

  function storageSet(key, value) {
    try {
      if (!global.localStorage) return false;
      global.localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.warn('无法写入 localStorage：', error);
      return false;
    }
  }

  function parseStored(key, fallback) {
    const raw = storageGet(key);
    if (!raw) return fallback;
    try { return JSON.parse(raw); }
    catch (error) { console.warn(`本地数据 ${key} 已损坏，已使用默认值。`, error); return fallback; }
  }

  function objectOrEmpty(value) {
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  }

  function loadProgress() {
    const saved = objectOrEmpty(parseStored(KEYS.progress, {}));
    return {
      answers: objectOrEmpty(saved.answers),
      selfAssess: objectOrEmpty(saved.selfAssess),
      favorites: Array.isArray(saved.favorites) ? [...new Set(saved.favorites.filter(x => typeof x === 'string'))] : [],
      wrong: Array.isArray(saved.wrong) ? [...new Set(saved.wrong.filter(x => typeof x === 'string'))] : [],
      recent: Array.isArray(saved.recent) ? saved.recent.filter(x => x && typeof x === 'object').slice(0, 40) : [],
      daily: objectOrEmpty(saved.daily)
    };
  }

  function saveProgress(progress) {
    return storageSet(KEYS.progress, JSON.stringify(progress));
  }

  function loadSettings() {
    const defaults = cloneDefaults();
    const saved = objectOrEmpty(parseStored(KEYS.settings, {}));
    const wallpaper = objectOrEmpty(saved.wallpaper);
    const numberInRange = (value, fallback, min, max) => {
      const number = Number(value);
      return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
    };
    return {
      theme: saved.theme === 'dark' ? 'dark' : 'light',
      language: saved.language === 'both' ? 'both' : 'zh',
      dailyGoal: Math.round(numberInRange(saved.dailyGoal, defaults.dailyGoal, 1, 200)),
      reduceMotion: saved.reduceMotion === true,
      wallpaper: {
        kind: ['default', 'local', 'url', 'engine'].includes(wallpaper.kind) ? wallpaper.kind : 'default',
        mediaType: wallpaper.mediaType === 'video' ? 'video' : 'image',
        url: typeof wallpaper.url === 'string' ? wallpaper.url.slice(0, 3000) : '',
        opacity: numberInRange(wallpaper.opacity, 65, 10, 100),
        blur: numberInRange(wallpaper.blur, 0, 0, 24),
        overlay: numberInRange(wallpaper.overlay, 35, 0, 90),
        accent: typeof wallpaper.accent === 'string' ? wallpaper.accent.slice(0, 30) : ''
      }
    };
  }

  function saveSettings(settings) {
    return storageSet(KEYS.settings, JSON.stringify(settings));
  }

  function loadImported() {
    const saved = parseStored(KEYS.imported, { subjects: [] });
    if (!saved || !Array.isArray(saved.subjects)) return { subjects: [] };
    const result = validateStudyData(saved);
    if (!result.valid) {
      console.warn('本地导入学科数据未通过校验，已忽略。', result.errors);
      return { subjects: [] };
    }
    return saved;
  }

  function saveImported(data) {
    return storageSet(KEYS.imported, JSON.stringify({ subjects: data.subjects || [] }));
  }

  function clearProgress() {
    try {
      if (!global.localStorage) return false;
      global.localStorage.removeItem(KEYS.progress);
      return true;
    } catch (error) { console.warn('无法清除学习记录：', error); return false; }
  }

  function localDateKey(date) {
    const value = date || new Date();
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, '0');
    const day = String(value.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function validateStudyData(input) {
    const errors = [];
    const add = (path, message) => { if (errors.length < 80) errors.push(`${path}：${message}`); };
    const isObject = value => value && typeof value === 'object' && !Array.isArray(value);
    const requiredString = (value, path, allowEmpty) => {
      if (typeof value !== 'string' || (!allowEmpty && !value.trim())) add(path, '必须是非空字符串');
      return typeof value === 'string';
    };
    const optionalString = (value, path) => {
      if (value !== undefined && typeof value !== 'string') add(path, '必须是字符串');
    };
    const idPattern = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,119}$/;

    if (!isObject(input)) return { valid: false, errors: ['根节点：必须是包含 subjects 数组的 JSON 对象'] };
    if (!Array.isArray(input.subjects)) return { valid: false, errors: ['subjects：必须是学科数组'] };
    if (input.subjects.length === 0) add('subjects', '至少需要一个学科');
    if (input.subjects.length > 100) add('subjects', '单次最多导入 100 个学科');

    const subjectIds = new Set();
    input.subjects.forEach((subject, si) => {
      const sp = `subjects[${si}]`;
      if (!isObject(subject)) { add(sp, '必须是对象'); return; }
      if (requiredString(subject.id, `${sp}.id`)) {
        if (!idPattern.test(subject.id)) add(`${sp}.id`, '只能含字母、数字、点、下划线、冒号或连字符，最长 120 字符');
        if (subjectIds.has(subject.id)) add(`${sp}.id`, `学科 ID「${subject.id}」重复`);
        subjectIds.add(subject.id);
      }
      requiredString(subject.name, `${sp}.name`);
      ['nameEn', 'description', 'accent', 'icon'].forEach(key => optionalString(subject[key], `${sp}.${key}`));
      if (!Array.isArray(subject.chapters)) { add(`${sp}.chapters`, '必须是章节数组'); return; }
      if (subject.chapters.length > 500) add(`${sp}.chapters`, '章节数量过多（最多 500）');
      const chapterIds = new Set();
      const pointIds = new Set();
      const questionIds = new Set();

      subject.chapters.forEach((chapter, ci) => {
        const cp = `${sp}.chapters[${ci}]`;
        if (!isObject(chapter)) { add(cp, '必须是对象'); return; }
        if (requiredString(chapter.id, `${cp}.id`)) {
          if (!idPattern.test(chapter.id)) add(`${cp}.id`, 'ID 格式不正确');
          if (chapterIds.has(chapter.id)) add(`${cp}.id`, `同学科内章节 ID「${chapter.id}」重复`);
          chapterIds.add(chapter.id);
        }
        requiredString(chapter.title, `${cp}.title`);
        ['titleEn', 'summary', 'summaryEn'].forEach(key => optionalString(chapter[key], `${cp}.${key}`));
        if (!Array.isArray(chapter.keyPoints)) add(`${cp}.keyPoints`, '必须是知识点数组');
        if (!Array.isArray(chapter.questions)) add(`${cp}.questions`, '必须是题目数组');

        (Array.isArray(chapter.keyPoints) ? chapter.keyPoints : []).forEach((point, pi) => {
          const pp = `${cp}.keyPoints[${pi}]`;
          if (!isObject(point)) { add(pp, '必须是对象'); return; }
          if (requiredString(point.id, `${pp}.id`)) {
            if (!idPattern.test(point.id)) add(`${pp}.id`, 'ID 格式不正确');
            if (pointIds.has(point.id)) add(`${pp}.id`, `同学科内知识点 ID「${point.id}」重复`);
            pointIds.add(point.id);
          }
          requiredString(point.title, `${pp}.title`);
          ['titleEn', 'formula', 'explanation', 'explanationEn', 'mistake'].forEach(key => optionalString(point[key], `${pp}.${key}`));
        });

        (Array.isArray(chapter.questions) ? chapter.questions : []).forEach((question, qi) => {
          const qp = `${cp}.questions[${qi}]`;
          if (!isObject(question)) { add(qp, '必须是对象'); return; }
          if (requiredString(question.id, `${qp}.id`)) {
            if (!idPattern.test(question.id)) add(`${qp}.id`, 'ID 格式不正确');
            if (questionIds.has(question.id)) add(`${qp}.id`, `同学科内题目 ID「${question.id}」重复`);
            questionIds.add(question.id);
          }
          if (!QUESTION_TYPES.includes(question.type)) add(`${qp}.type`, '仅支持 single、multiple、boolean、numeric');
          requiredString(question.question, `${qp}.question`);
          ['questionEn', 'unit', 'hint', 'hintEn', 'explanation', 'explanationEn', 'source'].forEach(key => optionalString(question[key], `${qp}.${key}`));
          if (question.difficulty !== undefined && (!Number.isInteger(question.difficulty) || question.difficulty < 1 || question.difficulty > 3)) add(`${qp}.difficulty`, '必须是 1、2 或 3');
          if (question.tags !== undefined && (!Array.isArray(question.tags) || question.tags.some(tag => typeof tag !== 'string'))) add(`${qp}.tags`, '必须是字符串数组');

          if (question.type === 'numeric') {
            if (typeof question.answer !== 'string' && typeof question.answer !== 'number') add(`${qp}.answer`, '数值题 answer 必须是数值字符串或数字');
            else if (!Number.isFinite(Number(question.answer))) add(`${qp}.answer`, '数值题 answer 必须能转换为有限数字');
            if (question.tolerance !== undefined && (typeof question.tolerance !== 'number' || !Number.isFinite(question.tolerance) || question.tolerance < 0)) add(`${qp}.tolerance`, '必须是大于等于 0 的有限数字');
          } else {
            if (!Array.isArray(question.options) || question.options.length < 2) add(`${qp}.options`, '选择题与判断题至少需要 2 个选项');
            const optionIds = new Set();
            (Array.isArray(question.options) ? question.options : []).forEach((option, oi) => {
              const op = `${qp}.options[${oi}]`;
              if (!isObject(option)) { add(op, '必须是对象'); return; }
              requiredString(option.id, `${op}.id`);
              requiredString(option.text, `${op}.text`);
              optionalString(option.textEn, `${op}.textEn`);
              if (optionIds.has(option.id)) add(`${op}.id`, `选项 ID「${option.id}」重复`);
              optionIds.add(option.id);
            });
            if (!Array.isArray(question.answer) || question.answer.length === 0 || question.answer.some(id => typeof id !== 'string')) {
              add(`${qp}.answer`, '非数值题 answer 必须是至少含一个选项 ID 的数组');
            } else {
              const uniqueAnswers = new Set(question.answer);
              if (uniqueAnswers.size !== question.answer.length) add(`${qp}.answer`, '答案选项 ID 不能重复');
              question.answer.forEach(id => { if (!optionIds.has(id)) add(`${qp}.answer`, `答案 ID「${id}」不在 options 中`); });
              if (['single', 'boolean'].includes(question.type) && question.answer.length !== 1) add(`${qp}.answer`, '单选题与判断题只能有一个答案');
            }
          }
        });
      });
    });
    if (errors.length >= 80) errors.push('错误过多，仅显示前 80 条。');
    return { valid: errors.length === 0, errors };
  }

  let dbPromise = null;
  function openMediaDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!global.indexedDB) { reject(new Error('当前浏览器不支持 IndexedDB')); return; }
      const request = global.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(MEDIA_STORE)) db.createObjectStore(MEDIA_STORE);
      };
      request.onsuccess = () => {
        request.result.onversionchange = () => request.result.close();
        resolve(request.result);
      };
      request.onerror = () => reject(request.error || new Error('IndexedDB 打开失败'));
      request.onblocked = () => reject(new Error('IndexedDB 被其他页面阻塞，请关闭旧页面后重试'));
    });
    return dbPromise;
  }

  async function mediaTransaction(mode, action) {
    const db = await openMediaDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(MEDIA_STORE, mode);
      const store = transaction.objectStore(MEDIA_STORE);
      let request;
      try { request = action(store); }
      catch (error) { reject(error); return; }
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('媒体存储操作失败'));
      transaction.onabort = () => reject(transaction.error || new Error('媒体存储事务已中止'));
    });
  }

  async function saveWallpaperBlob(blob) {
    await mediaTransaction('readwrite', store => store.put(blob, ACTIVE_MEDIA));
    return ACTIVE_MEDIA;
  }
  async function loadWallpaperBlob() {
    return mediaTransaction('readonly', store => store.get(ACTIVE_MEDIA));
  }
  async function removeWallpaperBlob() {
    return mediaTransaction('readwrite', store => store.delete(ACTIVE_MEDIA));
  }

  global.StudyStore = Object.freeze({
    KEYS,
    QUESTION_TYPES,
    freshProgress,
    loadProgress,
    saveProgress,
    loadSettings,
    saveSettings,
    loadImported,
    saveImported,
    clearProgress,
    localDateKey,
    validateStudyData,
    saveWallpaperBlob,
    loadWallpaperBlob,
    removeWallpaperBlob
  });
})(window);
