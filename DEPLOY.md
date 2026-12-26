# 部署说明（tizivip.blog）与上线前资料清单

本站点为纯 HTML + 原生 CSS 静态目录，**不需要任何构建命令**，直接上传根目录文件即可上线。

## 一、部署方式

### 方式 A：Cloudflare Pages（推荐）

1. 将项目文件夹推送到 GitHub / GitLab，或在 Cloudflare Dashboard 选择 **Direct Upload** 直接上传整个目录；
2. 如果使用 Git 连接：
   - **Framework preset**: `None`
   - **Build command**: *留空*
   - **Build output directory**: `.`（根目录）
3. 绑定自定义域名 `tizivip.blog`（并按需将 `www.tizivip.blog` 301 重定向到 `https://tizivip.blog`）；
4. 项目自带 `_headers` 会自动配置基础安全头与缓存策略。

### 方式 B：Vercel / Netlify / GitHub Pages

- 无需构建命令，发布目录设为 `.`（根目录），绑定 `tizivip.blog` 并开启 HTTPS 即可。

### 方式 C：自有服务器（Nginx / 宝塔面板）

将整个目录（排除 `templates/` 亦可）上传至站点根目录 `/var/www/tizivip.blog`：

```nginx
server {
    listen 443 ssl http2;
    server_name tizivip.blog;

    root /var/www/tizivip.blog;
    index index.html;

    error_page 404 /404.html;

    location /images/ {
        expires 30d;
        add_header Cache-Control "public";
    }

    location / {
        try_files $uri $uri/ =404;
    }
}
```

## 二、上线后提交搜索引擎

1. 在 Google Search Console 与 Bing Webmaster Tools 验证 `tizivip.blog`；
2. 提交站点地图：`https://tizivip.blog/sitemap.xml`；
3. 抽检首页、测评页、教程页的 JSON-LD 结构化数据是否解析正常。

> 说明：收录、排名与生成式搜索引用受多种外部因素影响，不对具体结果作保证。

## 三、正式运营前需补充 / 替换的清单

- [ ] 将 `index.html`、`recommendations/index.html`、`rankings/index.html`、`reviews/` 及 `js/search-data.js` 中的「示例数据」替换为真实核对的服务名称、价格、流量倍率、协议、状态与复核日期。
- [ ] 在 `contact/index.html` 中将占位邮箱 `contact@tizivip.blog` 替换为实际可收信的联系方式。
- [ ] 若添加推广返佣外链，请在 `about/index.html` 与推荐页明确标注披露声明，并加上 `rel="sponsored noopener noreferrer"`。
- [ ] 建议将 `images/og-default.svg` 额外导出一份 `1200×630` PNG 以提升部分社交平台预览兼容性。
- [ ] 如后续接入网站统计工具，请同步更新 `privacy/index.html`。
