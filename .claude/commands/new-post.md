---
description: 新建一篇博客文章：套用模板、填好 frontmatter、起本地预览
argument-hint: 文章标题（可留空）
---

你要在 `d:\cpfbutoutu` 这个 AstroPaper 博客里新建一篇文章。用户不熟悉 Markdown，所以格式和文件结构全部由你负责，只向他索取内容。

## 1. 收集信息

先从 `$ARGUMENTS` 里取标题。如果参数是英文 kebab-case（如 `why-i-quit-xxx`），同时把它当作文件名 slug。

还缺的信息用**一条消息**一次性问清，不要一项一项来回问：

- 文章标题
- 一句话摘要（显示在列表页和搜索结果）
- 标签（可多个，如 技术、随笔、读书笔记）
- 正文：请用户直接把草稿、大纲或要点贴进来，说明"有多少贴多少，排版我来处理"
- 是否先存草稿（默认直接发布）

如果用户直接贴了整篇文字，不要再追问摘要和标签——自己按内容拟一个摘要和 1–2 个标签，在回复里说明你填了什么，让他确认即可。

## 2. 定文件名

- 文件名就是网址的一部分：`src/content/posts/<slug>.md` → `/posts/<slug>/`
- 必须用英文小写 kebab-case，例如 `why-i-quit-xxx`
- 用户没给就根据标题拟一个简短英文 slug，并在回复里告诉他最终网址

## 3. 写文件

先读 `src/content/posts/_template.md` 对齐格式，再创建文章文件。frontmatter 中 `title`、`description`、`pubDatetime`、`tags` 必填（缺 `description` 或 `pubDatetime` 会构建失败）：

```yaml
---
title: 标题
description: 一句话摘要
pubDatetime: 2026-12-04T14:30:00+08:00
tags:
  - 标签
---
```

规则：

- `pubDatetime` 取当前本地时间，时区用 `+08:00`（用 `Get-Date -Format "yyyy-MM-ddTHH:mm:ss+08:00"` 取）
- 用户要求草稿就加 `draft: true`（本地和线上都不构建）；要求首页置顶就加 `featured: true`
- 正文用小标题一律 `##` / `###`，**不要用 `#`**（文章标题已由 frontmatter 生成）
- 段落之间空一行；列表每行以 `- ` 开头；强调用 `**文字**`
- 用户给的图片：提醒放到文章同级 `assets/` 目录，用 `![说明](./assets/文件名.png)` 引用
- 保留用户的语气和措辞，只做结构化和排版，不要替他扩写、润色或删减
- 如果开头第一段适合当摘要，可以在它后面加一行 `<!-- more -->`，列表页只显示它上面的内容（可选）

## 4. 预览

- 按 AGENTS.md 用 `astro dev --background` 起后台服务，再用 `astro dev status` 确认在运行（已在运行就跳过）
- 告诉用户打开 `http://localhost:4321/posts/<slug>/` 查看

## 5. 收尾

用两三句话回报：文件路径、访问地址、你替他填的摘要和标签，最后加一句"确认没问题就说『发布』，我来提交推送"。
