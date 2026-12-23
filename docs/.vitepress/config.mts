import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'AetherBay',
  description: '模块化个人网络、远程 AI 开发与代理基础设施开源蓝图（7 个解耦模块包 · 按需拼装 · AI 协同部署）',
  lang: 'zh-CN',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#0ea5e9' }],
  ],

  themeConfig: {
    logo: '/logo.png',
    siteTitle: 'AetherBay',

    nav: [
      { text: '首页', link: '/' },
      { text: '选型与模块', link: '/easymesh/' },
      { text: '机场聚合', link: '/easymesh/proxy-hub' },
      { text: '远程 T3 Code', link: '/easymesh/remote-dev' },
      { text: '实战笔记', link: '/posts/' },
      { text: 'GitHub', link: 'https://github.com/aetherbay/easymesh' },
    ],

    sidebar: {
      '/easymesh/': [
        {
          text: '开始与选型',
          items: [
            { text: '从已有设备选方案', link: '/easymesh/' },
            { text: '五条部署路线', link: '/easymesh/start' },
            { text: 'Aether 案例与维护', link: '/easymesh/operations' },
            { text: '六种功能组合', link: '/easymesh/presets' },
          ],
        },
        {
          text: '独立基础模块（零前置依赖）',
          items: [
            { text: '01 · proxy-hub（机场聚合与 AI 分流）', link: '/easymesh/proxy-hub' },
            { text: '02 · rustdesk-relay（私有远控中继）', link: '/easymesh/rustdesk-relay' },
            { text: '03 · mesh-core（EasyTier 加密组网）', link: '/easymesh/mesh-core' },
          ],
        },
        {
          text: '网格增强与场景应用',
          items: [
            { text: '04 · mobile-tunnel（手机单隧道）', link: '/easymesh/mobile-tunnel' },
            { text: '05 · private-https（内网真绿锁）', link: '/easymesh/private-https' },
            { text: '06 · remote-dev（T3 Code 远程工作站）', link: '/easymesh/remote-dev' },
            { text: '07 · control-portal（统一总控台）', link: '/easymesh/control-portal' },
          ],
        },
        {
          text: '排错与沉淀',
          items: [
            { text: '全模块实战避坑百科', link: '/easymesh/gotchas' },
          ],
        },
      ],
      '/posts/': [
        {
          text: '工程实战笔记',
          items: [
            { text: '全部文章', link: '/posts/' },
            { text: '用 AI 从零搭建 EasyMesh', link: '/posts/building-easymesh-with-ai' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/aetherbay' },
    ],

    footer: {
      message: 'Released under the MIT License · Built for AI-assisted self-hosting.',
      copyright: 'Copyright © 2026 AetherBay',
    },

    outline: {
      label: '本页目录',
      level: [2, 3],
    },

    search: {
      provider: 'local',
    },
  },
})
