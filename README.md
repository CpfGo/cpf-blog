# cpfbutoutu的博客

个人博客，基于 [Astro](https://astro.build/) 与 [AstroPaper](https://github.com/satnaing/astro-paper) 主题，部署在 [Cloudflare Workers](https://workers.cloudflare.com/)（静态资源模式）。

## 特性

- Markdown / MDX 写作，内容集合在构建时校验 frontmatter
- 标签、归档、分页、RSS、sitemap
- [Pagefind](https://pagefind.app/) 静态全文搜索（无需后端）
- [Giscus](https://giscus.app/) 评论（基于 GitHub Discussions）
- 明暗主题、文章目录、代码高亮与复制、图片灯箱、阅读进度条
- 中文排版与日期本地化

## 本地开发

需要 Node.js 22.23.4 或更高版本。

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
# draft: true                             # 草稿：本地和线上都不构建（可选）
tags:
  - 标签
---
```

3. `npm run dev` 本地预览，确认无误后提交并推送，Cloudflare 会自动构建并发布（约 2 分钟）。

文章文件支持放在子目录中（URL 会带上目录名）。以 `_` 开头的**文件**会被构建忽略（目录不会），适合存放模板。

关于草稿：`draft: true` 的文章本地和线上都不会构建。想在本地预览还没到发布时间的文章，保持 `draft: false`，把 `pubDatetime` 设为未来时间——`npm run dev` 会显示，生产构建会等到该日期当天才发布。

标签不需要单独注册：在任意文章的 `tags` 里写一个新名字，构建时会自动生成 `/tags/<标签>/` 页面并加入 `/tags/` 索引。删掉所有文章里的该标签后，对应标签页也会消失。

### 图片

把图片放在文章同级目录的 `assets/` 下，用相对路径引用，Astro 会自动优化：

```md
![示意图](./assets/diagram.png)
```

## 个性化清单

- [x] `astro-paper.config.ts` → `site.url` 已设为 https://cpfbutoutu.cn
- [x] `site.title` / `site.author` 已设置（`site.profile` 头像可后续补）
- [x] `socials` 已填入 GitHub（CpfGo）与邮箱
- [x] `public/default-og.jpg` 已按站点信息生成
- [x] `public/favicon.svg` 已换成自定义图标
- [x] `comments.giscus` 已填入参数（见下），已随构建输出

## 开启评论（Giscus）

Giscus 把评论存进 GitHub Discussions，不需要服务器和数据库。前置条件：代码已推送到 GitHub 的 **public** 仓库。

1. **创建仓库**：在 GitHub 新建 public 仓库（例如 `cpf-blog`，不要勾选 Initialize with README），然后本地执行：
   ```bash
   git remote add origin https://github.com/CpfGo/cpf-blog.git
   git push -u origin main
   ```
2. **开启 Discussions**：仓库 → Settings → General → Features → 勾选 **Discussions**（开启后会自动生成 `Announcements` 分类）。
3. **安装 Giscus App**：打开 <https://github.com/apps/giscus> → Install → Only select repositories → 选择 `cpf-blog`。
4. **生成参数**：打开 <https://giscus.app/zh-CN>
   - 仓库：填 `CpfGo/cpf-blog`（填完按回车或点空白处，显示 ✓ 表示校验通过）
   - Discussion 映射：`pathname`
   - Discussion 分类：`Announcements`
   - 特性：勾选 reactions，输入框放在底部
   - 主题：默认即可（本站会自动跟随明暗模式）
   - 复制生成的 `data-repo`、`data-repo-id`、`data-category`、`data-category-id`
5. **填入配置** `astro-paper.config.ts`：
   ```ts
   comments: {
     giscus: {
       repo: "CpfGo/cpf-blog",
       repoId: "R_xxx",
       category: "Announcements",
       categoryId: "DIC_xxx",
       mapping: "pathname",
       reactionsEnabled: true,
       inputPosition: "bottom",
       lang: "zh-CN",
     },
   },
   ```
6. 重新构建并推送。评论区按文章路径创建 discussion，建议部署到正式域名后再测试；localhost 下的路径与线上不同。

未配置时文章底部不显示评论区（开发模式会给出提示）。

## 部署到 Cloudflare

站点是纯静态产物，`wrangler.jsonc` 已把 `dist` 声明为静态资源目录，不需要 SSR 适配器。

### 方式 A：Workers 静态资源（当前采用）

1. Cloudflare Dashboard → Workers & Pages → Create application → Workers → Connect to Git，选择 `CpfGo/cpf-blog`。
2. 构建配置：
   - Build command：`npm run build`
   - Deploy command：`npx wrangler deploy`
   - 环境变量：`NODE_VERSION=22.23.4`（不要设置 `NODE_ENV=production`，否则 devDependencies 不安装）
3. 构建成功后访问 `cpf-blog.<你的 workers.dev 子域>.workers.dev`。
4. 绑定域名：Worker → Settings → Domains & Routes → Add custom domain，添加 `cpfbutoutu.cn` 与 `www.cpfbutoutu.cn`。

> 关键：仓库根目录的 `wrangler.jsonc` 声明了 `assets.directory: ./dist`。缺少它时 `wrangler deploy` 会误判为 SSR 项目，自动执行 `astro add cloudflare` 并因 sharp 打包失败。

### 方式 B：Pages

1. Workers & Pages → Create → Pages → Connect to Git，选择仓库。
2. Build command `npm run build`，Build output directory `dist`，环境变量 `NODE_VERSION=22.23.4`。
3. 构建后访问 `<项目名>.pages.dev`，在 Custom domains 添加域名。

两种方式都需要先把 `cpfbutoutu.cn` 的 NS 托管到 Cloudflare，HTTPS 会随后自动签发。`site.url` 当前已是 `https://cpfbutoutu.cn`，推送后 canonical、sitemap、RSS 会使用该域名。

## 说明

- 主题内置的动态 OG 图只加载了西文字体，中文标题会显示为空白，因此 `features.dynamicOgImage` 已关闭，统一使用 `public/default-og.jpg`。
- 中文标签会被 `lodash.kebabcase` 保留，URL 中会出现百分号编码（如 `/tags/读书笔记`），属正常现象。
- `src/custom/` 与配置项是官方推荐的定制位置，升级主题时优先改这里，减少冲突。
- 主题基于 AstroPaper，遵循其 MIT 许可证，原版权声明见 `LICENSE`。
