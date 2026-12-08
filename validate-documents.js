/* 资料完整性回归检查。运行：node scripts/validate-documents.js */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');

const site = path.resolve(__dirname, '..');
const sourceRoots = {
  'physics-final': path.resolve(site, '..', '大学基础物理期末冲刺'),
  'probability-final': path.resolve(site, '..', '概率论与数理统计期末冲刺')
};
const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');

function loadScript(relativePath, globalName) {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(site, relativePath), 'utf8'), sandbox, { filename: relativePath });
  return sandbox.window[globalName];
}

const documents = loadScript('data/documents.js', 'REVIEW_DOCUMENTS');
assert.equal(documents.length, 6, '必须恰好有六份资料');
assert.deepEqual(Array.from(documents, document => document.id), ['knowledge', 'plan', 'bilingual', 'probability-knowledge', 'probability-plan', 'probability-review']);
assert.deepEqual(Array.from(documents, document => document.subjectId), ['physics-final', 'physics-final', 'physics-final', 'probability-final', 'probability-final', 'probability-final']);

const allIDOwners = new Map();
function checkIDs(html, owner) {
  for (const match of html.matchAll(/\bid="([^"]+)"/g)) {
    assert(!allIDOwners.has(match[1]), `HTML ID 重复：${match[1]}（${owner} 与 ${allIDOwners.get(match[1])}）`);
    allIDOwners.set(match[1], owner);
  }
}
checkIDs(fs.readFileSync(path.join(site, 'index.html'), 'utf8'), 'index.html');

const reports = documents.map(document => {
  const sourceRoot = sourceRoots[document.subjectId];
  assert(sourceRoot, `${document.title} 缺少有效的学科来源目录`);
  assert(document.subjectName, `${document.title} 缺少所属学科名称`);
  const markdownRoot = path.join(sourceRoot, '源文件');
  const sourceBuffer = fs.readFileSync(path.join(markdownRoot, document.sourceFile));
  const source = sourceBuffer.toString('utf8').replace(/^\uFEFF/, '');
  assert.equal(document.source, source, `${document.title} 原始全文不一致`);
  assert.equal(document.sourceChars, source.length, `${document.title} 字符数不一致`);
  assert.equal(document.sourceBytes, sourceBuffer.length, `${document.title} 字节数不一致`);
  assert.equal(document.sourceSha256, sha256(sourceBuffer), `${document.title} 源哈希不一致`);
  assert(document.html.length > source.length * 0.8, `${document.title} HTML 内容异常偏少`);
  assert(document.headings.length > 0, `${document.title} 缺少标题目录`);
  document.headings.forEach(heading => assert(document.html.includes(`id="${heading.id}"`), `${document.title} 缺少标题锚点 ${heading.id}`));
  checkIDs(document.html, `data/documents.js:${document.id}`);

  const pdf = fs.readFileSync(path.join(site, document.pdf));
  assert.equal(pdf.subarray(0, 5).toString('ascii'), '%PDF-', `${document.title} PDF 文件头无效`);
  assert.equal(pdf.length, document.pdfBytes, `${document.title} PDF 字节数不一致`);
  assert.equal(sha256(pdf), document.pdfSha256, `${document.title} PDF 哈希不一致`);
  return { title: document.title, characters: source.length, bytes: sourceBuffer.length, headings: document.headings.length, pdf: document.pdf, pdfBytes: pdf.length, pdfHeader: '%PDF-' };
});

const studyData = loadScript('data/physics.js', 'STUDY_DATA');
const questionCount = studyData.subjects.reduce((sum, subject) => sum + subject.chapters.reduce((chapterSum, chapter) => chapterSum + chapter.questions.length, 0), 0);
assert.equal(questionCount, 47, '原有题库必须保持 47 题');

const mathjax = fs.readFileSync(path.join(site, 'vendor', 'mathjax', 'tex-svg.js'));
assert(mathjax.length > 1000000, '本地 MathJax 文件不完整');
assert(fs.existsSync(path.join(site, 'vendor', 'mathjax', 'LICENSE.txt')), '缺少 MathJax 许可证');
assert(fs.existsSync(path.join(site, 'assets', 'images', 'wave-vibration-graph.jpg')), '缺少讲义振动曲线图');
assert(!/(?:src|href)=["']https?:\/\//i.test(fs.readFileSync(path.join(site, 'index.html'), 'utf8')), 'index.html 不应加载外部脚本或样式');

console.log(JSON.stringify({ ok: true, questionCount, uniqueHTMLIDs: allIDOwners.size, documents: reports }, null, 2));
