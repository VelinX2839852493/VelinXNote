import { defineUserConfig } from "vuepress";

import theme from "./theme.js";

export default defineUserConfig({
  base: "/VelinXNote/",

  lang: "zh-CN",
  // title: "文档演示",
  // description: "vuepress-theme-hope 的文档演示",
  title: "VelinXNote",
  description: "个人学习笔记",
  
  theme,

  // 和 PWA 一起启用
  // shouldPrefetch: false,
});
