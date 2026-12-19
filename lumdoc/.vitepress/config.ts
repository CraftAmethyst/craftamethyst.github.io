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
          items: [
            { text: '服主手册', link: '/getting-started' },
            { text: '安装、升级与迁移', link: '/server/installation' },
            { text: '服务端配置', link: '/server/configuration' },
            { text: '插件和权限', link: '/server/plugins-and-permissions' },
            { text: 'Velocity 代理', link: '/server/velocity' },
            { text: '日常运维', link: '/server/operations' },
            { text: '故障排查', link: '/server/troubleshooting' },
          ],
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
          items: [
            { text: 'Server owner guide', link: '/en/getting-started' },
            { text: 'Install, update, migrate', link: '/en/server/installation' },
            { text: 'Server configuration', link: '/en/server/configuration' },
            { text: 'Plugins and permissions', link: '/en/server/plugins-and-permissions' },
            { text: 'Velocity proxy', link: '/en/server/velocity' },
            { text: 'Routine operations', link: '/en/server/operations' },
            { text: 'Troubleshooting', link: '/en/server/troubleshooting' },
          ],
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
