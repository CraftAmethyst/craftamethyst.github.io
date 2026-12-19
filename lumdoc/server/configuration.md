# 服务端配置

## 配置文件在哪里

Trials 的 Forge 和 Fabric 共用：

```text
<服务端目录>/config/luminara-common.toml
```

第一次启动时，若该 TOML 尚不存在，Luminara 会将服务端根目录的 `luminara.yml` 导入 TOML，并保留 YAML 原文件。之后以 TOML 为当前配置。编辑正在运行的 TOML 通常不会立即生效；先正常停服、编辑、再启动。迁移旧配置时应对照新 TOML 核对，而不是把旧选项原样复制进去。

FeudalKings 使用该分支自己的配置格式和键名（默认是根目录的 `luminara.yml`）。不要把 Trials 的 TOML 示例复制到 FeudalKings。

## Minecraft 服务端设置

常规服务端设置在根目录的 `server.properties`，与 Luminara TOML 分开管理：

| 设置 | 服主用途 |
| --- | --- |
| `level-name` | 世界目录名称；迁移世界时先核对此值。 |
| `server-port`、`server-ip` | 监听端口和绑定地址。托管平台通常会指定端口；除非明确了解网络接口，否则留空 `server-ip`。 |
| `online-mode` | 玩家身份验证。代理后端依照[Velocity 指南](./velocity.md)设置；公开离线验证服应使用能验证玩家身份的代理并限制后端访问。 |
| `white-list` | 控制是否仅允许名单内玩家进服。 |
| `max-players` | 玩家人数上限；资源和世界负载会影响实际可承载人数。 |
| `view-distance`、`simulation-distance` | 分别控制发送给玩家的区块范围和服务端模拟范围；调低可减少负载，也会改变可视/模拟距离。 |

具体支持的键值以当前 Minecraft 版本生成的 `server.properties` 注释为准。修改后完整重启服务端。

## 常用设置（Trials）

以下字段和取值来自 `stable/Trials` 的默认 TOML。只覆盖需要调整的选项，其他字段保留启动时生成的默认值。

```toml
[locale]
fallback = "zh_cn"

[compatibility]
permission-forwarding = "FORGE_TO_BUKKIT"
enable-bukkit-reload-command = true

[async-catcher]
dump = true
warn = true
defaultOperation = "BLOCK"

[error-handling]
continue-on-crash = false
crash-report-directory = "crash-reports"

[logging]
use-simple-format = false

[velocity]
enabled = false
online-mode = false
forwarding-secret = ""
debug-logging = false
```

| 设置 | 用途及服主决策 |
| --- | --- |
| `locale.fallback` | 找不到当前语言条目时采用的回退语言；默认 `zh_cn`。 |
| `permission-forwarding` | Forge/Bukkit 权限互通。可选 `DISABLED`、`FORGE_TO_BUKKIT`、`BUKKIT_TO_FORGE`；默认 `FORGE_TO_BUKKIT`。不需要权限桥接时使用 `DISABLED`。 |
| `enable-bukkit-reload-command` | `true` 时保留 Bukkit `/reload`，`false` 时移除。插件热重载可能造成状态不一致；更改 Mod 或插件后应完整停启服务端。 |
| `async-catcher.warn`、`dump` | 捕获异步线程访问受保护的服务端状态时记录警告，并可在 `debug.log` 输出调用栈，供定位插件或 Mod 使用。 |
| `async-catcher.defaultOperation` | `BLOCK` 将操作提交到主线程并等待，等待上限为 5 秒；`DISPATCH` 提交后立即返回；`EXCEPTION` 抛出错误；`NONE` 放行并跳过受保护操作。可按操作名用 `overrides` 覆盖。默认推荐保持 `BLOCK`。 |
| `continue-on-crash` | 默认 `false`：错误后停止，不把可能已损坏的状态继续对玩家开放。建议保留默认值。 |
| `use-simple-format` | 简化控制台日志格式；排障时保留详细格式更容易识别线程和类。 |
| `velocity.*` | 仅在 Velocity Modern Forwarding 场景下启用，详见[代理设置](./velocity.md)。 |

`async-catcher` 仅能发现它覆盖的受保护调用，无法保证任意插件异步操作安全。不要为消除提示而随意改成 `NONE`。

## 修改配置的正确流程

1. 正常停服并备份对应配置文件。
2. 每次修改少量同一目的的键，保留 TOML 格式、章节名和键大小写。
3. 启动服务端，在日志确认配置已加载且没有 parse/error。
4. 实际验证行为；无效时恢复备份，并检查启动日志报告的配置路径或键。

重装或换 loader 时，注意新服务端目录可能有自己的 `config/`。确认修改的是当前启动实例实际加载的那个文件。
