---
title: 用 Astro 和 Cloudflare Pages 搭一个博客
description: 记录这个站点从零到上线的过程：技术选型、中文适配与部署要点。
pubDatetime: 2026-12-02T15:30:00+08:00
modDatetime: 2026-12-03T09:00:00+08:00
tags:
  - Astro
  - 建站
---

这个博客是用 [Astro](https://astro.build/) 搭建的静态站点，主题基于 AstroPaper 改造，托管在 Cloudflare Pages 上。这篇文章记录选型过程和几个值得注意的细节。

## 为什么是静态站点

个人博客的内容更新频率低、读者少、几乎没有交互，这正好是静态站点最擅长的场景：

- 构建产物是纯 HTML/CSS/JS，可以直接丢到全球 CDN
- 没有数据库和服务器需要维护，也就不存在被攻击、被打挂的问题
- 写作就是编辑 Markdown 文件，用 Git 管理版本

代价是评论、搜索这类「动态」功能需要借助外部服务，下面会分别说明。

## 技术选型

| 方案 | 优点 | 不适合的地方 |
| --- | --- | --- |
| Astro | 默认零 JS、内容集合类型安全 | 需要一点前端基础 |
| Hugo | 构建极快、单二进制 | Go 模板改动门槛高 |
| VitePress | 配置少、上手快 | 偏文档风格，博客感弱 |

最终选择 Astro，是因为它的内容集合（Content Collections）在构建时校验 frontmatter，写错字段会直接报错，这对长期维护很友好。

## 关键配置

站点的信息集中在 `astro-paper.config.ts`：

```ts
export default defineAstroPaperConfig({
  site: {
    url: "https://cpfbutoutu.cn",
    title: "cpfbutoutu的博客",
    author: "cpfbutoutu",
    lang: "zh",
    timezone: "Asia/Shanghai",
  },
  features: {
    search: "pagefind",
    toc: true,
  },
});
```

### 搜索是怎么工作的

[Pagefind](https://pagefind.app/) 在构建完成后扫描 `dist` 目录，生成一份可以完全在浏览器里运行的索引。它不需要后端，也不会把搜索请求发到任何服务器。

```bash
npm run build   # astro build + pagefind --site dist
```

> [!NOTE]
> 搜索索引是构建产物，开发模式下搜索页会提示先执行一次构建。

### 评论用 Giscus

评论数据存在 GitHub Discussions 里，通过 Giscus 嵌入页面。好处是不用自己维护数据库，坏处是评论者需要一个 GitHub 账号。

配置流程不复杂：

1. 把博客仓库设为公开，并打开 Discussions
2. 安装 [Giscus App](https://github.com/apps/giscus)
3. 在 [giscus.app](https://giscus.app) 填好仓库和分类，得到 `repo`、`repoId`、`category`、`categoryId`
4. 把四个值写进 `astro-paper.config.ts` 的 `comments.giscus`

## 部署

Cloudflare Pages 连接 GitHub 仓库后，每次 push 都会自动构建：

- 构建命令：`npm run build`
- 输出目录：`dist`
- 环境变量：`NODE_VERSION=22`

自定义域名在 Pages 项目的 Custom domains 里绑定，HTTPS 证书会自动签发。

## 踩过的坑

1. **动态 OG 图不支持中文**：主题内置的 satori 渲染只加载了西文字体，中文标题会变成空白，所以改用一张静态的默认 OG 图。
2. **中文字体回退**：主题默认使用 Google Sans Code，需要在字体栈里补上 `PingFang SC`、`Microsoft YaHei`，否则中文会显得突兀。
3. **日期格式**：`D MMM, YYYY` 对中文读者不友好，改成 `YYYY年M月D日`。

这些改动都不大，但决定了站点用起来是否顺手。
