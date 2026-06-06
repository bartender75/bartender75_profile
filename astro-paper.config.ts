import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://bartender75.github.io/",
    title: "Jimmy Lee · 李金武",
    description:
      "AI 應用工程師 / Forward Deployed Engineer · 專注於把 LLM 從 PoC 推到 Production",
    author: "Jimmy Lee",
    profile: "https://github.com/bartender75",
    ogImage: "default-og.jpg",
    lang: "zh-Hant",
    timezone: "Asia/Taipei",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: false,
    dynamicOgImage: true,
    showArchives: false,
    showBackButton: true,
    editPost: { enabled: false },
    search: false,
  },
  socials: [
    { name: "linkedin", url: "https://www.linkedin.com/in/%E9%87%91%E6%AD%A6-%E6%9D%8E-19821246/" },
  ],
  shareLinks: [
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
