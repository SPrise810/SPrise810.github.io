/**
 * pippen 个人主页配置文件
 * 修改这里的内容即可快速更新页面上的文字、链接、标签和作品展示。
 */
window.SITE_CONFIG = {
  domain: "spriseee.ggff.net",
  siteUrl: "https://spriseee.ggff.net",
  pageTitle: "pippen · 个人主页",
  footerRight: "Built with minimalism · Hosted on GitHub Pages",

  profile: {
    name: "pippen",
    monogram: "PP",
    // 如果以后想换成真实头像图片，把图片路径填到这里，例如 "./avatar.jpg"
    avatarImage: "",
    status: "在线 · 上海",
    subtitle: "学生 · 保持好奇的探索者",
    bio: "欢迎来到我的个人主页。这里记录我的学习过程、日常折腾的小作品、常用网站收藏，以及一些随时冒出来的灵感。希望这个极简的小角落能陪着我一起慢慢成长。",
    actions: [
      {
        label: "访问我的 GitHub",
        href: "https://github.com/SPrise810",
        variant: "primary",
        arrow: "→"
      },
      {
        label: "给我发邮件",
        action: "copy-email",
        variant: "outline",
        arrow: "✉"
      }
    ],
    highlights: [
      { label: "当前坐标", value: "上海 · 浦东新区" },
      { label: "目前身份", value: "学生 · 探索学习中" },
      { label: "小站年份", value: "Since 2026" }
    ]
  },

  email: "sprise810@gmail.com",

  socials: [
    {
      name: "GitHub",
      desc: "@SPrise810",
      href: "https://github.com/SPrise810",
      badge: "GH",
      color: "#111827",
      darkColor: "#334155"
    },
    {
      name: "小红书",
      desc: "小红书官网（待换个人页）",
      href: "https://www.xiaohongshu.com",
      badge: "红",
      color: "#ef4444",
      darkColor: "#dc2626"
    },
    {
      name: "Bilibili",
      desc: "B站官网（待换个人空间）",
      href: "https://www.bilibili.com",
      badge: "B",
      color: "#00a1d6",
      darkColor: "#0284c7"
    },
    {
      name: "知乎",
      desc: "知乎官网（待换个人主页）",
      href: "https://www.zhihu.com",
      badge: "知",
      color: "#2563eb",
      darkColor: "#2563eb"
    },
    {
      name: "电子邮箱",
      desc: "sprise810@gmail.com",
      type: "copy-email",
      badge: "@",
      color: "#0d9488",
      darkColor: "#0f766e"
    }
  ],

  skills: [
    { label: "AI 工具应用", dot: "#2563eb" },
    { label: "网页搭建入门", dot: "#10b981" },
    { label: "效率工作流", dot: "#8b5cf6" },
    { label: "信息整理", dot: "#f59e0b" },
    { label: "Markdown 写作", dot: "#06b6d4" }
  ],

  hobbies: [
    "📚 阅读与笔记",
    "🎧 听歌放空",
    "📷 随手记录生活",
    "☕ 城市漫步",
    "🛠️ 折腾新奇软件",
    "🎬 看电影与纪录片"
  ],

  bookmarks: [
    {
      title: "GitHub",
      tag: "代码",
      desc: "代码托管、开源项目与版本协作平台",
      href: "https://github.com"
    },
    {
      title: "Notion",
      tag: "效率",
      desc: "整理学习笔记、待办与个人知识库",
      href: "https://www.notion.so"
    },
    {
      title: "Bilibili",
      tag: "学习",
      desc: "课程教程、技术科普与日常放松",
      href: "https://www.bilibili.com"
    },
    {
      title: "MDN Web Docs",
      tag: "文档",
      desc: "查询 HTML / CSS / JS 最靠谱的前端文档",
      href: "https://developer.mozilla.org"
    },
    {
      title: "Unsplash",
      tag: "素材",
      desc: "高质量免费无版权摄影与配图素材",
      href: "https://unsplash.com"
    },
    {
      title: "Google Gemini",
      tag: "AI",
      desc: "日常学习问答、写代码与灵感助手",
      href: "https://gemini.google.com"
    }
  ],

  showcaseCategories: ["全部", "作品项目", "学习记录"],

  showcase: [
    {
      category: "作品项目",
      date: "2026.11",
      title: "我的第一个个人主页",
      summary: "采用极简 Apple / Bento 卡片风格，支持自动跟随系统深浅色切换，配置文件驱动，方便持续更新。",
      tags: ["HTML/CSS", "Bento", "GitHub Pages"],
      href: "https://spriseee.ggff.net"
    },
    {
      category: "作品项目",
      date: "2026.11",
      title: "GitHub 开源与代码仓库",
      summary: "存放日常学习练习、小工具脚本和个人项目的代码仓库，欢迎随时来看看。",
      tags: ["GitHub", "开源", "练习"],
      href: "https://github.com/SPrise810"
    },
    {
      category: "学习记录",
      date: "2026.11",
      title: "从零搞懂域名解析与网站上线",
      summary: "记录如何申请免费域名、配置 DNS 解析，并将静态网页通过 GitHub Pages 免费部署上线。",
      tags: ["域名", "DNS", "部署"],
      href: "https://docs.github.com/zh/pages"
    },
    {
      category: "学习记录",
      date: "2026.11",
      title: "前端基础与现代 CSS 布局笔记",
      summary: "整理 Grid 网格布局、Flexbox、CSS 变量以及 prefers-color-scheme 自动暗黑模式的核心用法。",
      tags: ["CSS Grid", "响应式", "暗黑模式"],
      href: "https://developer.mozilla.org/zh-CN/docs/Web/CSS"
    }
  ]
};
