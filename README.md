# 巷陌无猫了的学习知识库

一个无依赖、无构建步骤、默认中文的离线学习网站。支持知识闪卡、中英对照、四题型刷题、错题与收藏、多学科 JSON 数据管理、学习统计、自定义静态/视频壁纸，以及可搜索的离线复习资料全文与 PDF。

## 启动方式

1. 保持本目录内的文件与相对目录结构不变。
2. **Windows 推荐：双击 `启动学习网站.bat`**。启动器调用本机 Python，在 `127.0.0.1:8765` 建立仅监听本机的静态服务，并自动打开浏览器；不需要联网或安装依赖。关闭命令行窗口即可停止服务。
3. 也可直接双击 **`index.html`**，推荐使用新版 Chrome、Edge 或 Firefox。部分浏览器会限制 `file://` 页面的 localStorage / IndexedDB，若记录无法保存，请改用上述启动器。
4. 页面依次读取两个内置学科文件：`data/physics.js` 设置 `window.STUDY_DATA = { subjects: [...] }`，包含“大学基础物理学（下）·期末冲刺”的 10 章、41 个知识点、47 道双语题；`data/probability.js` 设置 `window.PROBABILITY_DATA = { subjects: [...] }`，包含第二内置学科“概率论与数理统计”，复习范围为教材第 1 章至 7.2“单正态总体的假设检验”，不含 7.3 及以后。两个文件分别校验，缺少其中一个时另一个与数据导入功能仍可使用，也可通过数据管理导入其他 JSON 学科。
5. 所有界面资源均在本目录中，界面本身无 CDN 或构建依赖。网络壁纸仅在联网时可用。

> 若 8765 端口已被本网站占用，启动器中的新服务会提示端口占用，但浏览器仍会打开已运行的网站。请尽量用同一浏览器、同一地址打开，并定期导出学科备份。

## 使用功能

- **首页**：连续学习天数、知识自评掌握度、今日答题目标、题库统计和最近学习。
- **知识点学习**：学科与章节筛选、中英切换、点击或空格翻面、左右键切卡、会/模糊/不会自评。
- **复习资料**：大学物理与概率论各三份完整全文，可按“全部资料 / 大学物理 / 概率论”筛选，卡片与标签标明所属学科；支持当前资料搜索、高亮与前后定位、章节/标题目录、桌面侧栏与手机抽屉、本地 MathJax 公式，以及 PDF 预览/新页/下载。手机默认保留下载入口，筛选按钮自动换行，表格与长公式可在各自区域横向滚动。
- **刷题**：单选、多选、判断、数值填空（支持 `tolerance` 容差与 `unit` 单位），提示、收藏、提交后中英文解析、下一题和本轮总结。
- **错题与收藏**：答错自动进入错题本；重做答对后自动移出，也可手动移除或取消收藏。
- **数据管理**：粘贴或选择 JSON 文件导入，校验通过后保存；可导出当前所有内置与导入学科。
- **设置**：浅色/深色、每日目标、中英卡片、减少动态效果、清除学习记录。

## 复习资料与离线资源

六份资料中，大学物理三份来自相邻目录 `大学基础物理期末冲刺/源文件/` 的 `知识清单.md`、`备考计划.md`、`双语期末复习讲义.md`；概率论三份来自 `概率论与数理统计期末冲刺/源文件/` 的 `知识清单.md`、`备考计划.md`、`期末复习讲义.md`。对应 PDF 均取自各科目顶层同名文件并复制到 `assets/docs/`。页面加载的 `data/documents.js` 同时保存六份资料的所属学科、原始全文、预构建 HTML、标题目录、字符数和 SHA-256 校验值，不是外部链接或摘要。

- `vendor/mathjax/tex-svg.js` 是本地 MathJax 3.2.2，公式渲染无需 CDN；许可证见 `vendor/mathjax/LICENSE.txt`。
- 桌面可内嵌预览 PDF；若浏览器不支持内嵌，可新页打开或下载。手机工具栏以“下载 PDF”为主。
- 搜索只作用于当前标签资料，不改动六份原文；清空搜索即恢复完整正文。切换学科筛选时，若当前资料不属于该学科，会自动选中该学科的第一份资料。
- 若源 Markdown 更新，在本目录运行 `node scripts/build-documents.js`，会重新生成 `data/documents.js`、复制 PDF 和讲义配图。正常运行网站不需要执行构建，也不需要 Node.js。
- 部署时必须一并上传 `data/`、`assets/`、`vendor/`、`review-materials.js`，并保持相对路径。静态主机应为 `.pdf` 返回 `application/pdf`，为 `.js` 返回 JavaScript MIME；不要只上传 HTML/CSS。
- 可运行 `node scripts/validate-documents.js` 检查原文字符与哈希、PDF `%PDF-` 文件头、题库数量和 HTML ID 唯一性。

## 学科 JSON 格式

根节点必须为 `{ "subjects": [...] }`。完整可解析示例见 [`data/schema.example.json`](data/schema.example.json)。字段约定如下：

```text
subject
├─ id, name, nameEn, description, accent, icon
└─ chapters[]
   ├─ id, title, titleEn, summary, summaryEn
   ├─ keyPoints[]
   │  └─ id, title, titleEn, formula, explanation, explanationEn, mistake
   └─ questions[]
      ├─ id, type: single | multiple | boolean | numeric
      ├─ question, questionEn
      ├─ options[]: { id, text, textEn }     （numeric 不需要）
      ├─ answer: [optionId, ...]            （single / multiple / boolean）
      │  或数值字符串                        （numeric）
      ├─ tolerance, unit                    （numeric 可选；容差默认 0）
      ├─ hint, hintEn, explanation, explanationEn
      └─ difficulty: 1..3, tags[], source
```

注意：

- 学科、章节、知识点、题目都使用稳定且唯一的 ID；同学科内章节 ID、知识点 ID、题目 ID 不得重复。ID 可含字母、数字、点、下划线、冒号和连字符。
- 单选与判断题答案数组只能有一个选项 ID；多选题答案数组可以有多项。选项 ID 必须真实存在。
- 数值答案可写为 `"9.8"`；判分采用 `abs(输入值 - answer) <= tolerance`。需要科学计数法时，输入 `1.6e3` 这类 JavaScript 可解析的有限数值。
- `accent` 建议使用 `#80b89e` 这类十六进制颜色；`icon` 使用单个 Unicode 字符/emoji。公式直接写 Unicode 或普通文本，例如 `v = Δx / Δt`，不依赖公式渲染库。
- 导入时，相同学科 ID 会更新，新 ID 会追加。导入副本保存在浏览器 localStorage，**不会改写 `data/physics.js`**。导出会合并当前所有内置和导入学科。
- 导入前会校验字段类型、ID 重复、答案选项、数值答案和难度等；错误会标明 JSON 路径。单文件上限 10 MB。

## 本地记录与隐私

答题记录、每日统计、自评、错题、收藏和设置只保存在当前浏览器 localStorage；导入的学科副本也在本机。应用不主动上传学习数据。清除浏览器站点数据、更换路径或浏览器可能导致记录不可见，请自行备份重要数据。

## 壁纸与 Wallpaper Engine

### 在网页中使用

- 支持本地 JPG、PNG、WebP、GIF、MP4、WebM，单文件上限 150 MB。
- 本地图片和视频 Blob 均存入 **IndexedDB**，避免大型 Base64 内容挤爆 localStorage；刷新后自动恢复。若浏览器禁止 IndexedDB 或磁盘空间不足，会显示错误提示，可改用 URL。
- 支持 HTTP/HTTPS 图片或视频 URL，并可调整背景不透明度、模糊和遮罩。外链可能失效、需要联网，或被资源网站禁止外部引用；本地导入更可靠。
- 「恢复默认」会清除当前背景，并尝试删除 IndexedDB 中保存的壁纸 Blob。

### 在 Wallpaper Engine 中使用

本目录提供 `project.json`，页面提供 `window.wallpaperPropertyListener.applyUserProperties`，支持背景图片、背景视频、透明度、模糊、遮罩和主题色属性。在 Wallpaper Engine 编辑器中选择创建/打开 **Web 壁纸**，入口文件为 `index.html`。

**限制：浏览器不能直接读取 Wallpaper Engine 的 Scene、粒子或其他动态场景。** 若要复用已有动态壁纸，请先取得其源文件或合法导出为 MP4、WebM、图片，再在页面中导入；或者在 Wallpaper Engine Web 壁纸属性中选择对应本地文件。普通网页也无法替代 Wallpaper Engine 的场景渲染能力。

Wallpaper Engine 与双击浏览器页面可能使用不同的存储环境，学习记录和通过文件输入框导入的媒体不一定互通。大型视频优先通过 Wallpaper Engine 文件属性提供，并确保资源长期位于原路径。

## 文件说明

- `index.html`：语义化页面、SVG 图标库、各功能视图和模态框。
- `styles.css`：玻璃拟态视觉、深浅主题、响应式与减少动态效果。
- `app.js`：全部界面与学习交互。
- `storage.js`：JSON 校验、localStorage、IndexedDB。
- `project.json`：Wallpaper Engine Web 壁纸入口与用户属性。
- `data/schema.example.json`：完整学科数据示例，不会自动加载。
- `data/physics.js`：内置大学基础物理学（下）题库与双语知识点。
- `data/probability.js`：第二内置学科概率论与数理统计的数据，接口为 `window.PROBABILITY_DATA`。
- `data/documents.js`：六份复习资料的所属学科、原始全文、结构化 HTML 和标题目录（自动生成）。
- `review-materials.js`：资料学科筛选、标签、目录、搜索定位、高亮和 PDF 交互。
- `assets/docs/`：六份本地 PDF；`assets/images/`：讲义配图。
- `vendor/mathjax/`：本地 MathJax 公式渲染器及许可证。
- `scripts/build-documents.js` / `scripts/validate-documents.js`：资料重建与完整性校验脚本。
- `启动学习网站.bat`：Windows 一键打开入口。
