# CPF 的博客

个人博客，基于 [Astro](https://astro.build/) 与 [AstroPaper](https://github.com/satnaing/astro-paper) 主题，部署在 [Cloudflare Pages](https://pages.cloudflare.com/)。

## 特性

- Markdown / MDX 写作，内容集合在构建时校验 frontmatter
- 标签、归档、分页、RSS、sitemap
- [Pagefind](https://pagefind.app/) 静态全文搜索（无需后端）
- [Giscus](https://giscus.app/) 评论（基于 GitHub Discussions）
- 明暗主题、文章目录、代码高亮与复制、图片灯箱、阅读进度条
- 中文排版与日期本地化

## 本地开发

需要 Node.js 22 或更高版本。

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # 类型检查 + 构建 + 生成搜索索引
npm run preview    # 预览构建结果
```

> 搜索索引在 `npm run build` 时生成。开发模式下想测试搜索，先跑一次构建。

## 目录结构

```text
astro-paper.config.ts    站点信息、导航功能、评论、社交链接（最常改的文件）
astro.config.ts          Astro 配置：i18n、sitemap、Markdown、字体
src/
├── content/
│   ├── posts/           所有文章（下划线开头的文件不会被打包）
│   └── pages/about.md   关于页
├── i18n/lang/zh.ts      界面文案（中文）
├── styles/              主题色、字体、排版
├── components/          页面组件（Comments.astro 为评论组件）
├── custom/              留给自己的扩展点，主题升级不会覆盖
└── pages/               路由
public/
├── default-og.jpg       默认社交分享图（1200×630）
└── favicon.svg          站点图标
```

## 写一篇新文章

1. 复制 `src/content/posts/_template.md`，重命名为有意义的英文 slug，例如 `my-first-post.md`。
2. 填写 frontmatter：

```yaml
---
title: 文章标题
description: 一句话摘要
pubDatetime: 2026-01-01T10:00:00+08:00   # 发布时间
# modDatetime: 2026-01-02T10:00:00+08:00 # 更新时间（可选）
# featured: true                          # 首页置顶（可选）
# draft: true                             # 草稿，不会出现在生产构建中（可选）
tags:
  - 标签
---
```

3. `npm run dev` 本地预览，确认无误后提交并推送，Cloudflare Pages 会自动发布。

文章文件支持放在子目录中（URL 会带上目录名），以 `_` 开头的文件/目录会被忽略，适合存放草稿或素材。

### 图片

把图片放在文章同级目录的 `assets/` 下，用相对路径引用，Astro 会自动优化：

```md
![示意图](./assets/diagram.png)
```

## 个性化清单

- [ ] `astro-paper.config.ts` → `site.url` 改成正式域名
- [ ] `site.title` / `site.description` / `site.author` / `site.profile`
- [ ] `socials` 填入 GitHub、邮箱等（图标名对应 `src/assets/icons/socials/` 下的文件名）
- [ ] `public/default-og.jpg` 换成自己的分享图（改文案后建议重新生成）
- [ ] `public/favicon.svg` 换成自己的图标
- [ ] 在 `comments.giscus` 填入 Giscus 参数（见下）

## 开启评论（Giscus）

1. 把博客仓库设为 **public**，并在仓库 Settings → General → Features 中开启 **Discussions**。
2. 在仓库安装 [Giscus App](https://github.com/apps/giscus)。
3. 打开 [giscus.app](https://giscus.app)，填入仓库地址，选择 Discussion 分类（推荐新建 `Announcements` 类型），界面语言选中文。
4. 把页面生成的 `data-repo`、`data-repo-id`、`data-category`、`data-category-id` 四个值填到 `astro-paper.config.ts` 的 `comments.giscus`：

```ts
comments: {
  giscus: {
    repo: "你的用户名/仓库名",
    repoId: "R_xxx",
    category: "Announcements",
    categoryId: "DIC_xxx",
    mapping: "pathname",
    lang: "zh-CN",
  },
},
```

未配置时文章底部不显示评论区（开发模式会给出提示）。

## 部署到 Cloudflare Pages

1. 把仓库推到 GitHub。
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git，选择仓库。
3. 构建设置：
   - Framework preset：`Astro`
   - Build command：`npm run build`
   - Build output directory：`dist`
   - 环境变量：`NODE_VERSION=22`
4. 首次构建完成后，可通过 `项目名.pages.dev` 访问。
5. 绑定自定义域名：Pages 项目 → Custom domains → 添加域名；域名 NS 托管到 Cloudflare 后会自动签发 HTTPS 证书。
6. 把正式域名写回 `astro-paper.config.ts` 的 `site.url` 并推送，重新构建后 canonical、sitemap、RSS 中的链接才会正确。

## 说明

- 主题内置的动态 OG 图只加载了西文字体，中文标题会显示为空白，因此 `features.dynamicOgImage` 已关闭，统一使用 `public/default-og.jpg`。
- 中文标签会被 `lodash.kebabcase` 保留，URL 中会出现百分号编码（如 `/tags/读书笔记`），属正常现象。
- `src/custom/` 与配置项是官方推荐的定制位置，升级主题时优先改这里，减少冲突。
- 主题基于 AstroPaper，遵循其 MIT 许可证，原版权声明见 `LICENSE`。
