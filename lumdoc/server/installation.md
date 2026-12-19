# 安装、升级与迁移

## 1. 选择兼容组合

| 分支 | Minecraft | 服务端 loader | Java | Fabric 依赖 |
| --- | --- | --- | --- | --- |
| `stable/Trials` | 1.20.1 | Forge 47.4.0+ / Fabric Loader 0.16.9+ | 17 | Fabric API 0.92.1+1.20.1 |
| `stable/FeudalKings` | 1.21.1 | NeoForge 21.1.248 / Fabric Loader 0.19.3 | 21 | Fabric API 0.116.15+1.21.1、`fabric-permissions-api` 0.3.1 |

NeoForge 版本仅对应 FeudalKings，Forge 版本仅对应 Trials。使用专用服务端，不要以客户端安装器或单人游戏目录代替。查看[下载页](https://craftamethyst.github.io/lumdl/)对应分支和 loader 的 Luminara 文件。

## 2. 建立空白服务端

1. 为服务端创建单独目录，并安装该 Minecraft 版本的 Forge、Fabric 或 NeoForge 专用服务端。
2. 使用对应 Java 主版本启动：Trials 用 Java 17，FeudalKings 用 Java 21。启动脚本应实际使用该 Java；仅在系统中安装 Java 不会自动切换脚本。
3. 首次运行 loader，让它生成服务端文件。按需同意 Minecraft EULA，并使用 loader 提供的启动命令继续运行。
4. 停止服务端，将匹配的 Luminara JAR 放入 `mods/`。Fabric 还需安装上表列出的 Fabric API；FeudalKings Fabric 另需 `fabric-permissions-api`。
5. 确认服务端能正常启动后停服，再放入 Bukkit、Spigot 或 Paper 插件 JAR：`plugins/`。
6. 再次启动，检查版本横幅、Mod 加载结果和插件发现列表；最后从客户端实际登录验证。

**文件名示例：** `luminara-forge-1.20.1-<版本>.jar`、`luminara-fabric-1.20.1-<版本>.jar`、`luminara-neoforge-1.21.1-<版本>.jar`。

## 3. 迁移已有世界或整合包

使用新服务端目录做一次演练，不要直接在唯一的正式存档上试升级：

1. 安排维护窗口，通知玩家并正常停服；确认 Java 进程已退出、世界已保存。
2. 备份服务器整个目录。至少要保留世界目录、`mods/`、`plugins/`、根目录配置、`config/`、`defaultconfigs/`、权限与经济数据及启动脚本。
3. 在新目录安装兼容矩阵中的 loader 和 Java，空启动一次后正常停服。逐一核对所有 Mod 的 Minecraft 版本及 loader 版本。
4. 查看旧 `server.properties` 的 `level-name`，将该名称对应的世界目录复制进新服目录。只复制目标版本兼容的 Mod、必要配置和插件数据，保留新 loader 生成的启动文件作比对。
5. 使用匹配的新 loader 和 Luminara 启动迁移副本。确认原有世界已载入且控制台没有 Mod、注册表或存档报错后，再加入插件。
6. 检查插件数据、维度、传送点、权限、世界生成和玩家实际进服。正常停服重启后，再次确认世界和插件数据仍存在。
7. 验收通过后，把维护窗口内的最终存档迁入新服并切换入口。保留停服前备份，直到新服运行稳定。

Luminara 不会替你把不同 Minecraft 版本的世界、Mod 内容或插件数据转换成目标版本。loader 或 Minecraft 跨版本升级前，先查相应 Mod、插件和 Minecraft 的迁移要求。

## 4. 升级 Luminara

1. 阅读[发布说明](https://github.com/CraftAmethyst/Luminara/releases)，确认 Minecraft、loader、Java 与目标文件相符。
2. 停止服务端并备份整个目录。
3. 在 `mods/` 中用新 JAR 替换旧 Luminara；不要同时放入多个 Luminara 版本。
4. 启动并检查日志、插件和存档。如有问题，停服并恢复整份备份；不要把新版本运行过的文件混回旧版本。

从 1.x 升到 2.x 时尤其先看该版本的迁移说明。Trials 2.x 改为分别发布 Forge 和 Fabric Mod，并使用 `config/luminara-common.toml`；旧的根目录 `luminara.yml` 在 TOML 缺失时可作为导入源。

## 5. 来源码构建（维护者）

Trials 的构建要求见仓库 [`CONTRIBUTING.md`](https://github.com/CraftAmethyst/Luminara/blob/stable/Trials/CONTRIBUTING.md)。在仓库根目录使用 Java 17：Windows 运行 `gradlew.bat build`；Linux、macOS 或 Git Bash 运行 `./gradlew build`。Forge、Fabric 的 JAR 分别写入 `forge/build/libs/` 与 `fabric/build/libs/`。
