# 纯 HTML 内容维护指南

本站点无需任何构建工具，用任意文本编辑器（记事本、VS Code、Sublime Text 等）直接修改 HTML 文件即可更新。

## 1. 相对路径规则（必看）

为保证本地双击（`file://`）和线上均正常加载跳转，请始终遵守：

- **根目录文件**（`index.html`、`404.html`）：
  - 样式与脚本：`css/style.css`、`js/main.js`
  - 图片与图标：`images/xxx.svg`、`favicon.svg`
  - 跳转栏目：`recommendations/index.html`、`rankings/index.html` 等
- **一级子目录文件**（如 `blog/xxx.html`、`reviews/index.html`、`about/index.html`）：
  - 样式与脚本：`../css/style.css`、`../js/main.js`
  - 图片与图标：`../images/xxx.svg`、`../favicon.svg`
  - 跳转其他栏目：`../index.html`、`../recommendations/index.html`、`../rankings/index.html`
- **禁止**在 `href`、`src`、`action` 或 CSS `url()` 中使用以 `/` 开头的路径。
- **例外**：`<link rel="canonical">`、`og:url`、`og:image`、JSON-LD、`sitemap.xml`、`rss.xml`、`llms.txt` 必须保留完整的 `https://tizivip.blog/...` 正式域名地址（这是搜索引擎规范要求）。

## 2. 新增一篇文章

1. 复制 `templates/article-template.html` 到对应栏目目录，例如 `blog/my-new-post.html`；
2. 修改 `<title>`、`meta description`、`canonical`、`og:url`、`<h1>`、日期、图片说明与正文；
3. 在对应栏目列表页（如 `blog/index.html`）复制一张 `<article class="card">` 卡片并改好相对链接；
4. 在 `js/search-data.js` 数组里追加一条记录，这样本地离线搜索就能立刻搜到新文章；
5. 在 `sitemap.xml` 中追加一条 `<url>` 记录。

## 3. 更新价格、套餐或服务状态

替换示例数据时，请同步检查以下文件：

- `index.html`（首页排行快照表）
- `recommendations/index.html`（机场推荐卡片与套餐明细）
- `rankings/index.html`（机场排行榜与排序 `data-*` 属性）
- `reviews/sample-*.html`（对应测评页正文、评分与优缺点）
- `js/search-data.js`（离线搜索摘要）

## 4. 图片与 SEO 规范

- 新图片放入 `images/` 目录，使用小写英文 kebab-case 文件名；
- 每张 `<img>` 填写清晰的 `alt`、`width` 和 `height`；
- 文章修改后同步更新页面里的 `<time datetime="...">` 和 `sitemap.xml` 中的 `<lastmod>`。
