import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(
  defineConfig({
    lang: 'zh-CN',
    title: 'AetherBay',
    description: '以太港湾 — 私有组网、AI 驱动基础设施蓝图与有趣工程实验的博客站',
    head: [
      ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
      ['meta', { name: 'theme-color', content: '#0ea5e9' }],
    ],
    lastUpdated: true,
    cleanUrls: true,
    themeConfig: {
      logo: '/logo.png',
      siteTitle: 'AetherBay',
      nav: [
        { text: '首页', link: '/' },
        { text: '博客', link: '/posts/' },
        { text: 'EasyMesh 蓝图', link: '/easymesh/' },
        { text: 'GitHub', link: 'https://github.com/aetherbay' },
      ],
      sidebar: {
        '/easymesh/': [
          {
            text: 'EasyMesh 基础设施蓝图',
            items: [
              { text: '架构总览与 AI 快速开始', link: '/easymesh/' },
              { text: 'Phase 1 · EasyTier 组网与内网域名', link: '/easymesh/phase-1-mesh' },
              { text: 'Phase 2 · 手机端 WireGuard 无缝接入', link: '/easymesh/phase-2-wireguard' },
              { text: 'Phase 3 · Sub-Store 聚合与 Mihomo 分流', link: '/easymesh/phase-3-proxy' },
              { text: 'Phase 4 · 导航门户与可观测性', link: '/easymesh/phase-4-portal' },
              { text: '实战避坑清单 & AI Skill', link: '/easymesh/gotchas' },
            ],
          },
        ],
        '/posts/': [
          {
            text: '全部文章',
            items: [
              { text: '博客目录', link: '/posts/' },
              { text: '我是如何用 EasyTier + WireGuard + Sub-Store 打造全端无感网络的', link: '/posts/easymesh-story' },
            ],
          },
        ],
      },
      socialLinks: [
        { icon: 'github', link: 'https://github.com/aetherbay' },
      ],
      search: {
        provider: 'local',
      },
      outline: {
        label: '本页目录',
      },
      docFooter: {
        prev: '上一篇',
        next: '下一篇',
      },
      footer: {
        message: 'Built with VitePress · Open blueprints under MIT License',
        copyright: 'Copyright © 2026 AetherBay',
      },
    },
    mermaid: {
      theme: 'neutral',
    },
  })
)
