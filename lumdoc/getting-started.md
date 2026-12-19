# 服主手册

Luminara 为模组服务端提供 Bukkit、Spigot 和 Paper 插件兼容层，以服务端 Mod 形式运行。本手册介绍部署新服、迁移世界和日常维护。

## 按任务阅读

- [安装、升级与迁移](./server/installation.md)：选择分支、安装服务端、首次启动、迁移现有世界。
- [配置](./server/configuration.md)：配置文件、常用选项及生效方式。
- [插件和权限](./server/plugins-and-permissions.md)：放置插件、确认加载、理解权限转发。
- [Velocity 代理](./server/velocity.md)：配置 Modern Forwarding。
- [日常运维](./server/operations.md)：备份、更新、停服、回滚和发布变更。
- [故障排查](./server/troubleshooting.md)：按启动、插件、登录等现象检查。

## 版本矩阵

| 分支 | Minecraft | Loader | Java | Fabric 额外依赖 |
| --- | --- | --- | --- | --- |
| `stable/Trials` | 1.20.1 | Forge 47.4.0+ 或 Fabric Loader 0.16.9+ | 17 | Fabric API 0.92.1+1.20.1 |
| `stable/FeudalKings` | 1.21.1 | NeoForge 21.1.248 或 Fabric Loader 0.19.3 | 21 | Fabric API 0.116.15+1.21.1、`fabric-permissions-api` 0.3.1 |

NeoForge 对应 FeudalKings，Forge 对应 Trials。Minecraft、loader、Java、存档、Mod 和 Luminara 文件都应匹配同一分支。版本兼容性和发布文件见[下载页](https://craftamethyst.github.io/lumdl/)与[仓库](https://github.com/CraftAmethyst/Luminara)。

## 开服前

1. 新建专用服务端目录，确认启动日志中的 Minecraft、loader 和 Java 版本。
2. 先仅运行 loader 与 Luminara，确认服务器可以启动和进服。
3. 再分批添加 Mod 和插件。每批启动并检查日志，便于定位不兼容组件。
4. 正式开放前测试登录、权限、核心插件、世界生成、重启和存档写入。
5. 升级前停服，备份整个服务端目录；先在副本验证升级。

::: warning Paper API
Luminara 2.0.0-alpha.4 的完整 Paper API 支持仍为实验功能，不建议用于生产服。Bukkit/Spigot 插件也需要与所用 Minecraft、loader 和 Luminara 版本兼容。
:::
