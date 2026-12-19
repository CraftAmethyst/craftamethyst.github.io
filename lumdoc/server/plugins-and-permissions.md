# 插件和权限

## 安装插件

1. 确认插件支持服务器的 Minecraft 版本以及其使用的 Bukkit、Spigot 或 Paper API。
2. 仅从插件作者或可信发布渠道取得服务端插件文件，并查阅其依赖和安装说明。
3. 停服，把插件 JAR 放入服务端根目录的 `plugins/`。插件依赖 Mod 时，将该 Mod 放入 `mods/`；Mod 与服务端必须使用同一 Minecraft 及 loader 版本。
4. 启动服务端。检查控制台的 `Discovered plugins` 列表及启动期报错，再用插件提供的命令或功能验证初始化。
5. 首次启动后按插件说明编辑它生成的配置；改启动时读取的配置后重启。

不要把客户端 Mod 当作 Bukkit 插件放进 `plugins/`，也不要把插件 JAR 放在 `mods/`。旧整合包若使用自定义 plugins 路径，确认启动参数是否传入 `--plugins <目录>`。

Luminara 2.0.0-alpha.4 开始提供完整 Paper API 支持，但仍属实验功能，不建议生产环境依赖 Paper 专属功能。Bukkit/Spigot 插件也可能调用未实现或版本不匹配的 API；以启动结果和实际功能测试为准。

## 权限来自哪里

服主通常会同时遇到两套权限：

- Bukkit 插件读取 Bukkit 权限，例如命令权限节点。通过插件的权限配置或权限管理插件配置这些节点。
- Forge Mod 使用 Forge Permission API。Trials 的 `compatibility.permission-forwarding` 可选择是否在两套 API 间转发权限。

Trials 支持三种取值：

| 值 | 行为 |
| --- | --- |
| `DISABLED` | 不转发。 |
| `FORGE_TO_BUKKIT` | 将 Forge 权限请求交给 Bukkit 权限系统处理；Trials 默认值。 |
| `BUKKIT_TO_FORGE` | 将 Bukkit 玩家权限请求交给 Forge 权限系统处理。 |

只在 Mod、插件确实需要两套系统互查时启用对应方向。改完停服再启动，并用非 OP 玩家验证权限允许与拒绝两条路径；不要只用 OP 测试，因为 OP 可能绕过权限节点。

FeudalKings 有自己的配置键和 Fabric 权限 API 依赖；先安装该分支要求的 `fabric-permissions-api`，并阅读当前配置文件注释。不要把 Trials 的配置段粘贴过去。

## Reload 命令

Trials 的 `compatibility.enable-bukkit-reload-command` 默认 `true`。设置为 `false` 会移除 Bukkit `/reload`。更改 Mod、loader 或 Luminara 后，务必停服并通过正常启动脚本完整重启。

## 常见插件启动失败线索

- `UnsupportedClassVersionError`：插件需要比当前 Java 更新的运行时；先确认对应 Luminara 分支要求的 Java，再查插件要求。
- `NoClassDefFoundError` / `ClassNotFoundException`：缺依赖、API 不匹配，或插件调用了当前环境没有的类。
- `NoSuchMethodError` / `NoSuchFieldError`：通常是插件所针对的服务端 API 与当前环境不匹配。
- 发现列表没有插件名：检查插件是否放进当前实例的 `plugins/`，启动参数是否改过目录，以及文件是否为服务端插件。

将完整错误栈和插件文件版本一并保留；单独一行错误文本通常不足以定位原因。
