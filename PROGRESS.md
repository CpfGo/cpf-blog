# 博客搭建计划与进度

> 最后更新：2026-12-03
>
> 技术栈：Astro 7 + AstroPaper 主题 + Tailwind CSS 4 + Pagefind 搜索 + Giscus 评论
> 部署：Cloudflare Workers（静态资源）+ 自定义域名
> 本地目录：`D:\cpfbutoutu`

状态说明：`✅ 已完成` / `🟡 进行中` / `⬜ 未开始`

---

## 总览

| 阶段 | 内容 | 状态 |
| --- | --- | --- |
| 0 | 仓库初始化 | ✅ 已完成 |
| 1 | 脚手架与依赖 | ✅ 已完成 |
| 2 | 品牌与中文适配 | ✅ 已完成 |
| 3 | 内容与页面结构 | ✅ 已完成 |
| 4 | 功能补齐与验收 | 🟡 进行中（评论已配置，待上线实测） |
| 5 | 部署 Cloudflare（Workers 静态资源）+ 域名 | ✅ 已完成 |
| 6 | 写作流程与维护文档 | ✅ 已完成（见 README.md） |

---

## 阶段 0：仓库初始化 ✅

- [x] 清理模板自带的 GitHub 协作文件、Docker、pnpm 锁文件
- [x] `README.md` 改为本项目中文文档
- [x] `.gitignore` 保留模板版本（node_modules / dist / .astro 等）
- [x] `git init` + 首次提交（署名：崔鹏飞 <1016417753@qq.com>）

## 阶段 1：脚手架与依赖 ✅

- [x] 以 AstroPaper v7.2.1 为模板初始化到当前目录
- [x] `npm install` 完成（Node 24 / npm 11）
- [x] `npm run build` 通过，生成 14 个静态页面
- [x] 干净克隆验证通过：`npm ci` + `npm run build`，`astro check` 0 错误、0 警告，产物齐全

## 阶段 2：品牌与中文适配 ✅

- [x] `astro-paper.config.ts`：站点标题、描述、作者、`Asia/Shanghai` 时区
- [x] `astro.config.ts`：i18n 默认语言改为 `zh`
- [x] 新增 `src/i18n/lang/zh.ts`，界面文案全部中文化
- [x] 中文日期格式 `YYYY年M月D日`、中文月份（归档页）
- [x] 中文字体回退（PingFang SC / Microsoft YaHei / Noto Sans SC）
- [x] 中文排版：行高 1.85、段间距、标题换行
- [x] 自定义 favicon 与默认社交分享图 `public/default-og.jpg`
- [x] 关闭动态 OG 图（内置 satori 无中文字体，中文标题会空白）
- [x] 站点名「cpfbutoutu的博客」、署名「cpfbutoutu」、邮箱、GitHub（CpfGo）、域名 cpfbutoutu.cn 已配置

## 阶段 3：内容与页面结构 ✅

- [x] 删除模板示例文章
- [x] 3 篇中文示例文章：开篇、建站笔记、读书笔记
- [x] `src/content/posts/_template.md` 写作模板（下划线开头不会被构建）
- [x] 首页 Hero、精选文章、最新文章、RSS 入口
- [x] 关于页 `src/content/pages/about.md` 中文内容
- [x] 标签页 / 归档页 / 分页 / TOC 中文化验证

## 阶段 4：功能补齐与验收 🟡

- [x] Pagefind 搜索索引生成（构建日志：zh 语言、3 篇文章）
- [x] 搜索界面文案中文化
- [x] Giscus 评论组件 `src/components/Comments.astro`，挂载于 `src/custom/PostEnd.astro`
- [x] 评论区跟随站点明暗主题切换
- [x] RSS / sitemap / robots / canonical / OG meta
- [x] 暗色模式、代码高亮、复制按钮、图片灯箱、阅读进度、返回顶部
- [x] 中文搜索实测通过：关键词「博客」返回 2 条结果
- [x] Giscus 参数已填入（仓库 CpfGo/cpf-blog），本地已渲染出正确的评论 iframe，待上线后实测发评论
- [x] 移动端 390px 模拟实测：正文宽 358px，无横向溢出
- [ ] Lighthouse 评分（上线后可选复查）

## 阶段 5：部署 Cloudflare（Workers 静态资源）✅

- [x] 推送到 GitHub 仓库：https://github.com/CpfGo/cpf-blog
- [x] 在 Cloudflare 创建 Worker 项目 `cpf-blog` 并连接 GitHub 仓库
- [x] 添加 `wrangler.jsonc`，声明 `assets.directory: ./dist`（静态资源模式）
- [x] 首次部署失败已定位并修复：缺少 wrangler 配置时自动执行 `astro add cloudflare`，SSR 打包 sharp 失败；补 `wrangler.jsonc` 后重试成功
- [x] 部署成功：https://cpf-blog.1016417753.workers.dev（105 个文件；首页/文章/RSS/sitemap/搜索资源/404 线上验证通过）
- [x] Cloudflare 构建配置确认
  - Build command：`npm run build`
  - Deploy command：`npx wrangler deploy`
  - 环境变量：`NODE_VERSION=22.23.4`（不要设 `NODE_ENV=production`）
- [x] `cpfbutoutu.cn` 的 NS 已从 DNSPod 改为 Cloudflare（art/raegan.ns.cloudflare.com），域名 Active
- [x] 绑定自定义域名 `cpfbutoutu.cn` + `www.cpfbutoutu.cn`；Workers 自动管理 AAAA `100::` 占位记录，Google Trust Services 证书已签发（至 2027-03-03）
- [x] 正式域名已写入 `site.url`：https://cpfbutoutu.cn（canonical/RSS/sitemap 已验证）
- [x] 线上验收通过：`https://cpfbutoutu.cn` 首页 200、`www` 200、RSS 200、sitemap 200、Pagefind 资源 200、404 自定义页正常

## 阶段 6：写作流程与维护 ✅

- [x] `README.md` 说明写作、图片、个性化、评论、部署流程
- [x] 发布流程：新建 Markdown → `npm run dev` 预览 → commit → push 自动部署

---

## 需要用户提供 / 操作

1. **博客真实信息**：标题、署名、邮箱、GitHub（CpfGo）、域名均已配置
2. **GitHub 仓库**：`CpfGo/cpf-blog` 已创建、public、已开启 Discussions，代码已推送
3. **Cloudflare 账号**：已确认绑定 GitHub（CpfGo / 1016417753@qq.com），Pages 免费计划即可
4. **域名**：`cpfbutoutu.cn` 已注册，当前 NS 为 DNSPod（oleander/bernie.dnspod.net），绑定 Cloudflare Workers 自定义域名前需迁移 NS 或改用 CNAME 接入
5. **Giscus 参数**：已填入 `CpfGo/cpf-blog` 的 `Announcements` 分类，评论区可正常加载

## 继续开发时的入口

```bash
npm install        # 如 node_modules 不存在
npm run dev        # http://localhost:4321
npm run build      # 构建 + 生成 Pagefind 搜索索引
npm run preview    # 预览 dist
```

关键文件：

- `astro-paper.config.ts`：站点信息、功能开关、Giscus、社交链接
- `astro.config.ts`：i18n、sitemap、Markdown、字体
- `src/i18n/lang/zh.ts`：界面文案
- `src/styles/theme.css` / `src/styles/typography.css`：配色、字体、排版
- `src/content/posts/`：文章
- `src/custom/PostEnd.astro`：评论挂载点（升级主题不会被覆盖）

## 可选后续增强

- [ ] 阅读统计（Cloudflare Web Analytics 或 Umami）
- [ ] 文章封面图与列表中显示缩略图
- [ ] 中文字体子集化（自托管 Noto Sans SC）提升视觉一致性
- [ ] 评论数展示 / 热门文章
- [ ] 多语言（如需要）
