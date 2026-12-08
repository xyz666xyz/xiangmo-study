/* 将六份 Markdown 原样归档并预构建为离线 HTML。运行：node scripts/build-documents.js */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const site = path.resolve(__dirname, '..');
const physicsSourceRoot = path.resolve(site, '..', '大学基础物理期末冲刺');
const probabilitySourceRoot = path.resolve(site, '..', '概率论与数理统计期末冲刺');

const definitions = [
  {
    id: 'knowledge',
    subjectId: 'physics-final',
    subjectName: '大学基础物理学（下）',
    title: '知识清单',
    fullTitle: '大学基础物理期末知识清单',
    eyebrow: 'KNOWLEDGE CHECKLIST',
    description: '静电场、磁场、振动波、光学与量子知识点，附优先级和逐项验证任务。',
    sourceRoot: physicsSourceRoot,
    source: '知识清单.md',
    pdfSource: '知识清单.pdf',
    pdf: 'assets/docs/knowledge-checklist.pdf',
    pdfName: '知识清单.pdf',
    icon: 'book'
  },
  {
    id: 'plan',
    subjectId: 'physics-final',
    subjectName: '大学基础物理学（下）',
    title: '备考计划',
    fullTitle: '大学基础物理期末备考计划',
    eyebrow: '14-DAY STUDY PLAN',
    description: '14 天核心复习轮、每日 120 分钟安排、验收产物与复盘调整规则。',
    sourceRoot: physicsSourceRoot,
    source: '备考计划.md',
    pdfSource: '备考计划.pdf',
    pdf: 'assets/docs/study-plan.pdf',
    pdfName: '备考计划.pdf',
    icon: 'clock'
  },
  {
    id: 'bilingual',
    subjectId: 'physics-final',
    subjectName: '大学基础物理学（下）',
    title: '双语期末复习讲义',
    fullTitle: '双语期末复习讲义',
    eyebrow: 'BILINGUAL REVIEW',
    description: '振动波、光学、电磁学与量子保分单元，含双语概念、完整解析和公式速查。',
    sourceRoot: physicsSourceRoot,
    source: '双语期末复习讲义.md',
    pdfSource: '双语期末复习讲义.pdf',
    pdf: 'assets/docs/bilingual-review.pdf',
    pdfName: '双语期末复习讲义.pdf',
    icon: 'spark'
  },
  {
    id: 'probability-knowledge',
    subjectId: 'probability-final',
    subjectName: '概率论与数理统计',
    title: '概率论知识清单',
    fullTitle: '概率论知识清单',
    eyebrow: 'PROBABILITY CHECKLIST',
    description: '随机事件、随机变量、数字特征、统计估计与假设检验知识清单。',
    sourceRoot: probabilitySourceRoot,
    source: '知识清单.md',
    pdfSource: '知识清单.pdf',
    pdf: 'assets/docs/probability-knowledge-checklist.pdf',
    pdfName: '概率论知识清单.pdf',
    icon: 'target'
  },
  {
    id: 'probability-plan',
    subjectId: 'probability-final',
    subjectName: '概率论与数理统计',
    title: '概率论备考计划',
    fullTitle: '概率论备考计划',
    eyebrow: 'PROBABILITY STUDY PLAN',
    description: '14 天核心复习安排，覆盖第 1 章至 7.2 的任务、练习与验收。',
    sourceRoot: probabilitySourceRoot,
    source: '备考计划.md',
    pdfSource: '备考计划.pdf',
    pdf: 'assets/docs/probability-study-plan.pdf',
    pdfName: '概率论备考计划.pdf',
    icon: 'clock'
  },
  {
    id: 'probability-review',
    subjectId: 'probability-final',
    subjectName: '概率论与数理统计',
    title: '概率论期末复习讲义',
    fullTitle: '概率论期末复习讲义',
    eyebrow: 'PROBABILITY REVIEW',
    description: '概率论与数理统计期末讲义，含概念、公式、例题解析与假设检验。',
    sourceRoot: probabilitySourceRoot,
    source: '期末复习讲义.md',
    pdfSource: '期末复习讲义.pdf',
    pdf: 'assets/docs/probability-review.pdf',
    pdfName: '概率论期末复习讲义.pdf',
    icon: 'spark'
  }
];

const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

function inlineMarkdown(text) {
  let output = '';
  let index = 0;
  while (index < text.length) {
    const rest = text.slice(index);
    if (text[index] === '\\' && index + 1 < text.length && /[\\`*_{}\[\]()#+.!|$-]/.test(text[index + 1])) {
      output += escapeHTML(text[index + 1]);
      index += 2;
      continue;
    }
    if (text[index] === '`') {
      const end = text.indexOf('`', index + 1);
      if (end > index) {
        output += `<code>${escapeHTML(text.slice(index + 1, end))}</code>`;
        index = end + 1;
        continue;
      }
    }
    if (text[index] === '$') {
      let end = index + 1;
      while (end < text.length) {
        if (text[end] === '$' && text[end - 1] !== '\\') break;
        end += 1;
      }
      if (end < text.length && end > index + 1) {
        const formula = text.slice(index + 1, end);
        output += `<span class="document-math document-math-inline">\\(${escapeHTML(formula)}\\)</span>`;
        index = end + 1;
        continue;
      }
    }
    if (rest.startsWith('**')) {
      const end = text.indexOf('**', index + 2);
      if (end > index + 2) {
        output += `<strong>${inlineMarkdown(text.slice(index + 2, end))}</strong>`;
        index = end + 2;
        continue;
      }
    }
    const link = rest.match(/^\[([^\]]+)\]\(\s*(?:<([^>]+)>|([^\s)]+))(?:\s+["'][^)]*)?\)/);
    if (link) {
      const target = link[2] || link[3] || '';
      output += `<span class="document-source-ref" title="源文件引用：${escapeHTML(target)}">${inlineMarkdown(link[1])}</span>`;
      index += link[0].length;
      continue;
    }
    output += escapeHTML(text[index]);
    index += 1;
  }
  return output;
}

function plainHeading(text) {
  return text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*]/g, '')
    .replace(/\$([^$]+)\$/g, '$1')
    .trim();
}

function splitTableRow(line) {
  const cells = [];
  let cell = '';
  let inMath = false;
  let inCode = false;
  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '\\' && index + 1 < line.length) {
      cell += character + line[index + 1];
      index += 1;
      continue;
    }
    if (character === '`') inCode = !inCode;
    if (character === '$' && !inCode) inMath = !inMath;
    if (character === '|' && !inMath && !inCode) {
      cells.push(cell.trim());
      cell = '';
    } else cell += character;
  }
  cells.push(cell.trim());
  if (cells[0] === '') cells.shift();
  if (cells[cells.length - 1] === '') cells.pop();
  return cells;
}

function isTableSeparator(line) {
  if (!line || !line.includes('|')) return false;
  const cells = splitTableRow(line);
  return cells.length > 0 && cells.every(cell => /^:?-{3,}:?$/.test(cell.replace(/\s/g, '')));
}

function markdownToDocument(markdown, id) {
  const headings = [];
  const normalized = markdown.replace(/\r\n?/g, '\n');

  function parseLines(lines) {
    const html = [];
    let index = 0;

    const startsBlock = line => {
      const trimmed = line.trim();
      return /^(#{1,6})\s+/.test(trimmed) || /^```/.test(trimmed) || /^\$\$/.test(trimmed) ||
        /^>\s?/.test(trimmed) || /^\s*([-+*]|\d+[.)])\s+/.test(line) || /^(-{3,}|\*{3,}|_{3,})$/.test(trimmed) ||
        trimmed === 'FIGURE_WAVE_GRAPH';
    };

    while (index < lines.length) {
      const line = lines[index];
      const trimmed = line.trim();
      if (!trimmed) { index += 1; continue; }

      const heading = trimmed.match(/^(#{1,6})\s+(.+?)\s*$/);
      if (heading) {
        const level = heading[1].length;
        const headingId = `materials-${id}-section-${headings.length + 1}`;
        const title = plainHeading(heading[2]);
        headings.push({ id: headingId, level, title });
        html.push(`<h${level} id="${headingId}" data-document-heading>${inlineMarkdown(heading[2])}</h${level}>`);
        index += 1;
        continue;
      }

      if (/^```/.test(trimmed)) {
        const language = trimmed.slice(3).trim();
        const code = [];
        index += 1;
        while (index < lines.length && !/^```/.test(lines[index].trim())) {
          code.push(lines[index]);
          index += 1;
        }
        if (index < lines.length) index += 1;
        html.push(`<pre class="document-code"${language ? ` data-language="${escapeHTML(language)}"` : ''}><code>${escapeHTML(code.join('\n'))}</code></pre>`);
        continue;
      }

      if (trimmed.startsWith('$$')) {
        let formula = trimmed.slice(2);
        if (formula.endsWith('$$')) {
          formula = formula.slice(0, -2);
          index += 1;
        } else {
          index += 1;
          while (index < lines.length) {
            const part = lines[index].trim();
            index += 1;
            if (part.endsWith('$$')) {
              formula += `\n${part.slice(0, -2)}`;
              break;
            }
            formula += `\n${part}`;
          }
        }
        html.push(`<div class="document-math document-math-display">\\[${escapeHTML(formula.trim())}\\]</div>`);
        continue;
      }

      if (trimmed === 'FIGURE_WAVE_GRAPH') {
        html.push('<figure class="document-figure"><img src="assets/images/wave-vibration-graph.jpg" alt="照片题 2 的原点振动曲线与题目图片" loading="lazy"><figcaption>FIGURE_WAVE_GRAPH · 原点振动曲线（源自讲义配套材料）</figcaption></figure>');
        index += 1;
        continue;
      }

      if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
        html.push('<hr>');
        index += 1;
        continue;
      }

      if (trimmed.startsWith('|') && isTableSeparator(lines[index + 1]?.trim())) {
        const headers = splitTableRow(trimmed);
        const alignments = splitTableRow(lines[index + 1].trim()).map(cell => cell.startsWith(':') && cell.endsWith(':') ? 'center' : cell.endsWith(':') ? 'right' : 'left');
        index += 2;
        const rows = [];
        while (index < lines.length && lines[index].trim().startsWith('|')) {
          rows.push(splitTableRow(lines[index].trim()));
          index += 1;
        }
        const headHTML = headers.map((cell, cellIndex) => `<th scope="col" style="text-align:${alignments[cellIndex] || 'left'}">${inlineMarkdown(cell)}</th>`).join('');
        const bodyHTML = rows.map(row => `<tr>${headers.map((_, cellIndex) => `<td style="text-align:${alignments[cellIndex] || 'left'}">${inlineMarkdown(row[cellIndex] || '')}</td>`).join('')}</tr>`).join('');
        html.push(`<div class="document-table-wrap" role="region" aria-label="可横向滚动的资料表格" tabindex="0"><table><thead><tr>${headHTML}</tr></thead><tbody>${bodyHTML}</tbody></table></div>`);
        continue;
      }

      if (/^>\s?/.test(trimmed)) {
        const quote = [];
        while (index < lines.length && /^>\s?/.test(lines[index].trim())) {
          quote.push(lines[index].trim().replace(/^>\s?/, ''));
          index += 1;
        }
        html.push(`<blockquote>${parseLines(quote)}</blockquote>`);
        continue;
      }

      const listStart = line.match(/^(\s*)([-+*]|\d+[.)])\s+(.*)$/);
      if (listStart) {
        const baseIndent = listStart[1].length;
        const ordered = /^\d/.test(listStart[2]);
        const items = [];
        let current = null;
        const finishItem = () => {
          if (current) items.push(`<li>${parseLines(current)}</li>`);
          current = null;
        };
        while (index < lines.length) {
          const itemMatch = lines[index].match(/^(\s*)([-+*]|\d+[.)])\s+(.*)$/);
          if (itemMatch && itemMatch[1].length === baseIndent && /^\d/.test(itemMatch[2]) === ordered) {
            finishItem();
            current = [itemMatch[3]];
            index += 1;
            continue;
          }
          if (!current) break;
          if (!lines[index].trim()) {
            let next = index + 1;
            while (next < lines.length && !lines[next].trim()) next += 1;
            const nextItem = lines[next]?.match(/^(\s*)([-+*]|\d+[.)])\s+/);
            if (nextItem && nextItem[1].length === baseIndent && /^\d/.test(nextItem[2]) === ordered) {
              index += 1;
              continue;
            }
            if (next < lines.length && (lines[next].match(/^\s*/)[0].length > baseIndent)) {
              current.push('');
              index += 1;
              continue;
            }
            break;
          }
          const indentation = lines[index].match(/^\s*/)[0].length;
          if (indentation > baseIndent) {
            current.push(lines[index]);
            index += 1;
            continue;
          }
          break;
        }
        finishItem();
        html.push(`<${ordered ? 'ol' : 'ul'}>${items.join('')}</${ordered ? 'ol' : 'ul'}>`);
        continue;
      }

      const paragraph = [line];
      index += 1;
      while (index < lines.length && lines[index].trim() && !startsBlock(lines[index])) {
        if (lines[index].trim().startsWith('|') && isTableSeparator(lines[index + 1]?.trim())) break;
        paragraph.push(lines[index]);
        index += 1;
      }
      const content = paragraph.map((part, partIndex) => {
        const hardBreak = / {2,}$/.test(part) && partIndex < paragraph.length - 1;
        return inlineMarkdown(part.trim()) + (hardBreak ? '<br>' : '');
      }).join(' ');
      html.push(`<p>${content}</p>`);
    }
    return html.join('\n');
  }

  return { html: parseLines(normalized.split('\n')), headings };
}

function sha256(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

fs.mkdirSync(path.join(site, 'assets', 'docs'), { recursive: true });
fs.mkdirSync(path.join(site, 'assets', 'images'), { recursive: true });
fs.mkdirSync(path.join(site, 'data'), { recursive: true });

const figureSource = path.join(physicsSourceRoot, '源文件', '参考教材', '例题照片', '机械波原题-振动曲线与波函数.jpg');
const figureDestination = path.join(site, 'assets', 'images', 'wave-vibration-graph.jpg');
if (!fs.existsSync(figureDestination) || !fs.readFileSync(figureSource).equals(fs.readFileSync(figureDestination))) {
  fs.copyFileSync(figureSource, figureDestination);
}

const documents = definitions.map(definition => {
  const markdownRoot = path.join(definition.sourceRoot, '源文件');
  const sourceBuffer = fs.readFileSync(path.join(markdownRoot, definition.source));
  const source = sourceBuffer.toString('utf8').replace(/^\uFEFF/, '');
  const converted = markdownToDocument(source, definition.id);
  const pdfBuffer = fs.readFileSync(path.join(definition.sourceRoot, definition.pdfSource));
  if (pdfBuffer.subarray(0, 5).toString('ascii') !== '%PDF-') throw new Error(`${definition.pdfSource} 不是有效 PDF`);
  fs.writeFileSync(path.join(site, definition.pdf), pdfBuffer);
  return {
    id: definition.id,
    subjectId: definition.subjectId,
    subjectName: definition.subjectName,
    title: definition.title,
    fullTitle: definition.fullTitle,
    eyebrow: definition.eyebrow,
    description: definition.description,
    icon: definition.icon,
    pdf: definition.pdf,
    pdfName: definition.pdfName,
    pdfBytes: pdfBuffer.length,
    pdfSha256: sha256(pdfBuffer),
    sourceFile: definition.source,
    sourceChars: source.length,
    sourceBytes: sourceBuffer.length,
    sourceSha256: sha256(sourceBuffer),
    source,
    html: converted.html,
    headings: converted.headings
  };
});

const banner = '/* 自动生成的离线复习资料；请勿手改。源全文、HTML、目录及 PDF 校验值均由 scripts/build-documents.js 生成。 */\n';
fs.writeFileSync(path.join(site, 'data', 'documents.js'), `${banner}window.REVIEW_DOCUMENTS = ${JSON.stringify(documents)};\n`, 'utf8');

documents.forEach(document => {
  console.log(`${document.title}: ${document.sourceChars} 字符，${document.headings.length} 个标题，PDF ${document.pdfBytes} 字节`);
});
console.log(`已生成 ${path.join(site, 'data', 'documents.js')}`);
