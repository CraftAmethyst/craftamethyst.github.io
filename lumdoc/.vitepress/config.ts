import { defineConfig } from 'vitepress'
import type { DefaultTheme } from 'vitepress/theme'

export interface LuminaraThemeConfig extends DefaultTheme.Config {
  footerNav?: {
    label: string
    links: { text: string; link: string }[]
  }
}

const download = 'https://craftamethyst.github.io/lumdl/'
const github = 'https://github.com/CraftAmethyst/Luminara'
const license = 'https://www.gnu.org/licenses/gpl-3.0.html'

export default defineConfig<LuminaraThemeConfig>({
  base: '/lumdoc/',
  title: 'Luminara',
  head: [['link', { rel: 'icon', type: 'image/png', href: '/lumdoc/logo-rounded.png' }]],
  themeConfig: {
    logo: '/logo-rounded.png',
  },
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      description: '为 Forge 与 Fabric 服务端提供 Bukkit、Spigot、Paper 插件兼容支持。',
      themeConfig: {
        nav: [
          { text: '开始阅读', link: '/getting-started' },
          { text: '下载', link: download },
          { text: 'GitHub', link: github },
        ],
        sidebar: [{
          text: '指南',
          items: [{ text: '开始阅读', link: '/getting-started' }],
        }],
        langMenuLabel: '切换语言',
        sidebarMenuLabel: '文档导航',
        returnToTopLabel: '返回顶部',
        skipToContentLabel: '跳转到正文',
        darkModeSwitchLabel: '外观',
        lightModeSwitchTitle: '切换到浅色主题',
        darkModeSwitchTitle: '切换到深色主题',
        outline: { label: '本页目录' },
        docFooter: { prev: '上一篇', next: '下一篇' },
        footerNav: {
          label: '页脚导航',
          links: [
            { text: 'GitHub', link: github },
            { text: '下载', link: download },
            { text: 'GPL-3.0', link: license },
          ],
        },
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      description: 'Bukkit, Spigot, and Paper plugin compatibility for Forge and Fabric servers.',
      themeConfig: {
        nav: [
          { text: 'Get started', link: '/en/getting-started' },
          { text: 'Download', link: download },
          { text: 'GitHub', link: github },
        ],
        sidebar: [{
          text: 'Guide',
          items: [{ text: 'Get started', link: '/en/getting-started' }],
        }],
        langMenuLabel: 'Change language',
        footerNav: {
          label: 'Footer navigation',
          links: [
            { text: 'GitHub', link: github },
            { text: 'Download', link: download },
            { text: 'GPL-3.0', link: license },
          ],
        },
      },
    },
  },
})
