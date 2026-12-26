# TiziVIP 机场指南（tizivip.blog）— 纯 HTML + 原生 CSS 版

本项目已完全移除所有构建器、Node 依赖与前端框架，仅使用 **纯 HTML5、原生 CSS3、极轻量原生 JS 与 SVG 图片** 构建。

**核心特性：**
- **零构建、零依赖**：无需 `npm install`、无需打包编译，编辑 `.html` / `.css` 保存即生效。
- **全站严格相对路径**：所有 CSS、JS、图片、favicon、表单与站内链接均严格使用相对路径（如 `css/style.css`、`../css/style.css`、`recommendations/index.html`、`../rankings/index.html`），**不含任何以 `/` 开头的根绝对路径**，且所有目录入口均显式指向 `index.html`。
- **双环境即开即用**：直接双击本地 `index.html`（`file://` 协议）即可完整浏览、切换栏目、排序排行榜和使用离线站内搜索；直接上传到服务器或静态托管平台即可上线 `https://tizivip.blog`。
- **完整 SEO / GEO 配置**：每页包含独立 `title`、`meta description`、基于 `https://tizivip.blog` 的 `canonical`、Open Graph、JSON-LD 结构化数据、面包屑，并附带 `sitemap.xml`、`robots.txt`、`rss.xml` 与 `llms.txt`。

## 目录结构

```text
tizivip.blog/
├── index.html                  # 首页（使用 css/style.css、images/...）
├── 404.html                    # 404 页面
├── css/
│   └── style.css               # 唯一全站原生 CSS（响应式 + 自动深色模式）
├── js/
│   ├── main.js                 # 移动端菜单 + 排行榜排序 + 离线搜索逻辑（无 fetch）
│   └── search-data.js          # 站内离线搜索索引（兼容 file:// 双击）
├── images/                     # 轻量语义 SVG 配图（可替换为实测截图）
├── templates/
│   └── article-template.html   # 新增文章可复制的纯 HTML 相对路径模板
├── favicon.svg
├── sitemap.xml                 # 站点地图（75 个页面）
├── robots.txt                  # 爬虫规则（指向 https://tizivip.blog/sitemap.xml）
├── rss.xml                     # RSS 订阅源
├── llms.txt                    # 生成式搜索纯文本索引
├── _headers                    # Cloudflare Pages / Netlify 安全与缓存响应头
├── recommendations/            # 机场推荐栏目及详情页
├── rankings/                   # 机场排行页面
├── reviews/                    # 机场测评栏目及详情页
├── knowledge/                  # 知识库栏目及词条页
├── tutorials/                  # 使用教程栏目及详情页
├── blog/                       # 博客文章栏目、分页（page-2.html）及详情页
├── categories/                 # 分类归档（ASCII 文件名，兼容 file:// 与各平台）
├── tags/                       # 标签归档
├── search/                     # 离线站内搜索页
├── about/                      # 关于页面
├── contact/                    # 联系与纠错页面
└── privacy/                    # 隐私说明页面
```

## 各栏目页面路径总览

| 栏目 / 页面 | 本地相对路径 | 线上 URL |
| --- | --- | --- |
| 首页 | `index.html` | `https://tizivip.blog/` |
| 机场推荐 | `recommendations/index.html` | `https://tizivip.blog/recommendations/index.html` |
| 机场排行 | `rankings/index.html` | `https://tizivip.blog/rankings/index.html` |
| 机场测评 | `reviews/index.html` | `https://tizivip.blog/reviews/index.html` |
| 知识库 | `knowledge/index.html` | `https://tizivip.blog/knowledge/index.html` |
| 使用教程 | `tutorials/index.html` | `https://tizivip.blog/tutorials/index.html` |
| 博客文章 | `blog/index.html`（第 2 页：`blog/page-2.html`） | `https://tizivip.blog/blog/index.html` |
| 分类归档 | `categories/index.html` | `https://tizivip.blog/categories/index.html` |
| 标签归档 | `tags/index.html` | `https://tizivip.blog/tags/index.html` |
| 站内搜索 | `search/index.html` | `https://tizivip.blog/search/index.html` |
| 关于页面 | `about/index.html` | `https://tizivip.blog/about/index.html` |
| 联系页面 | `contact/index.html` | `https://tizivip.blog/contact/index.html` |
| 隐私说明 | `privacy/index.html` | `https://tizivip.blog/privacy/index.html` |
| 404 页面 | `404.html` | `https://tizivip.blog/404.html` |

## 本地查看方式

直接双击根目录的 **`index.html`** 即可在浏览器中完整预览（支持 `file://` 协议），无需启动任何本地服务器或安装任何软件。
