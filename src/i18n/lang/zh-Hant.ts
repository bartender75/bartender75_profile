import type { UIStrings } from "../types";

export default {
  nav: {
    home: "首頁",
    posts: "文章",
    tags: "標籤",
    about: "關於",
    archives: "封存",
    search: "搜尋",
  },
  post: {
    publishedAt: "發布於",
    updatedAt: "更新於",
    sharePostIntro: "分享這篇文章：",
    sharePostOn: "分享到 {{platform}}",
    sharePostViaEmail: "透過 Email 分享",
    tagLabel: "標籤",
    backToTop: "回到頂端",
    goBack: "返回",
    editPage: "編輯此頁",
    previousPost: "上一篇",
    nextPost: "下一篇",
  },
  pagination: {
    prev: "上一頁",
    next: "下一頁",
    page: "頁",
  },
  home: {
    socialLinks: "聯絡方式",
    featured: "精選文章",
    recentPosts: "近期文章",
    allPosts: "全部文章",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "All rights reserved.",
  },
  pages: {
    tagTitle: "標籤",
    tagDesc: "此標籤下的所有文章",

    tagsTitle: "標籤列表",
    tagsDesc: "所有文章使用的標籤。",

    postsTitle: "文章",
    postsDesc: "我發布的所有文章。",

    archivesTitle: "封存",
    archivesDesc: "封存的所有文章。",

    searchTitle: "搜尋",
    searchDesc: "搜尋任何文章…",
  },
  a11y: {
    skipToContent: "跳到主要內容",
    openMenu: "開啟選單",
    closeMenu: "關閉選單",
    toggleTheme: "切換主題",
    searchPlaceholder: "搜尋文章…",
    noResults: "查無結果",
    goToPreviousPage: "上一頁",
    goToNextPage: "下一頁",
  },
  notFound: {
    title: "404 找不到頁面",
    message: "頁面不存在",
    goHome: "回到首頁",
  },
} satisfies UIStrings;
