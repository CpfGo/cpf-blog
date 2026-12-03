import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    // 部署后改成你的正式域名（Cloudflare Pages 自定义域名或 *.pages.dev）
    url: "https://cpfbutoutu.cn",
    title: "cpfbutoutu的博客",
    description: "记录技术、阅读与生活的个人空间。",
    author: "cpfbutoutu",
    profile: "",
    ogImage: "default-og.jpg",
    lang: "zh",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 5,
  },
  features: {
    lightAndDarkMode: true,
    // 内置动态 OG 图只带有西文字体，中文标题会显示为空白，故关闭，
    // 统一使用 public/default-og.jpg。若以后换用中文字体可改回 true。
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  comments: {
    // 在 https://giscus.app 填好仓库后，把生成的 4 个值复制到这里即可开启评论。
    giscus: {
      repo: "CpfGo/cpf-blog",
      repoId: "R_kgDOWFIk5Q",
      category: "Announcements",
      categoryId: "DIC_kwDOWFIk5c4DMjI-",
      mapping: "pathname",
      reactionsEnabled: true,
      inputPosition: "bottom",
      lang: "zh-CN",
    },
  },
  socials: [
    {
      name: "github",
      url: "https://github.com/CpfGo",
      linkTitle: "GitHub @CpfGo",
    },
    {
      name: "mail",
      url: "mailto:1016417753@qq.com",
      linkTitle: "发邮件给 cpfbutoutu",
    },
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "mail", url: "mailto:?subject=%E6%8E%A8%E8%8D%90%E4%B8%80%E7%AF%87%E6%96%87%E7%AB%A0&body=" },
  ],
});
