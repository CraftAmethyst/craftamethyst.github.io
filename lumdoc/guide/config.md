---
title: luminara-common.toml 配置解读
description: 了解 Luminara 服务端 TOML 配置项、默认值及 Velocity 转发设置。
---

# `luminara-common.toml` 配置解读

首次启动服务端后，打开服务端目录下的 `config/luminara-common.toml`。当前配置版本为 `_v = 2`，请勿手动修改 `_v`。

修改配置后，保存文件并重启服务端。

## 配置示例

```toml
_v = 2

[error-handling]
crash-report-directory = "crash-reports"
continue-on-crash = false

[async-catcher]
warn = true
defaultOperation = "BLOCK"
dump = true
overrides = {}

[optimization]
goal-selector-update-interval = 1
use-activation-and-tracking-range = false
cache-plugin-class = true

[logging]
use-simple-format = false

[velocity]
debug-logging = false
forwarding-secret = ""
online-mode = false
enabled = false

[locale]
current = "zh_cn"
fallback = "zh_cn"

[compatibility]
permission-forwarding = "FORGE_TO_BUKKIT"
entity-property-overrides = {}
symlink-world = false
material-property-overrides = {}
valid-username-regex = ""
lenient-item-tag-match = true
preload-bungee-chat-classes = true
enable-bukkit-reload-command = true
extra-logic-worlds = ["com.example.mod.ExtraLogicWorld", "xyz.nucleoid.fantasy.RuntimeWorld"]
```

## error-handling

| 字段                     |            默认值 | 说明                                                                                       |
| ------------------------ | ----------------: | ------------------------------------------------------------------------------------------ |
| `crash-report-directory` | `"crash-reports"` | 崩溃报告的存放目录。可填写相对或绝对路径。                                                 |
| `continue-on-crash`      |           `false` | 是否在崩溃后尝试继续运行服务器。保持关闭可让崩溃尽快暴露，减少服务器处于半损坏状态的风险。 |

## async-catcher

当插件或 Mod 从非主线程访问主线程资源时，`defaultOperation` 指定默认处理方式：

| 字段 / 值          |    默认值 | 行为                                                                                                                                                   |
| ------------------ | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `warn`             |    `true` | 是否在日志中记录异步访问警告。                                                                                                                         |
| `defaultOperation` | `"BLOCK"` | 默认处理模式。`NONE` 保持在当前线程执行；`DISPATCH` 派发到主线程但不等待；`BLOCK` 在主线程执行并等待结果；`EXCEPTION` 直接抛出错误，适合定位违规调用。 |
| `dump`             |    `true` | 是否将相关堆栈信息写入 `debug.log`。                                                                                                                   |
| `overrides`        |      `{}` | 按操作名覆盖默认模式。空表表示不覆盖；操作名应从日志中确认，不要猜测。                                                                                 |

## optimization

> 原先这里有一大堆来自 MPEM（月夜性能优化模组）、Paper 的可用优化选项，但是后来把它们全都删掉了，因为极其不稳定且出现性能倒退的情况。优化项并不是越多越好，几个常见的优化模组就可以实现性能提升，详见 [兼容性与性能建议](./compatibility.md)。

| 字段                                |  默认值 | 说明                                                                           |
| ----------------------------------- | ------: | ------------------------------------------------------------------------------ |
| `cache-plugin-class`                |  `true` | 缓存插件类，减少重复加载开销。遇到插件热替换或类加载问题时可临时设为 `false`。 |
| `goal-selector-update-interval`     |     `1` | 生物目标选择器更新间隔。增大数值可减少资源消耗，但会让生物更不频繁地改变目标。 |
| `use-activation-and-tracking-range` | `false` | 使用 Spigot 的激活范围和追踪范围优化。大型模组服建议先保持关闭，酌情开启。     |

## logging

| 字段                |  默认值 | 说明                                                                           |
| ------------------- | ------: | ------------------------------------------------------------------------------ |
| `use-simple-format` | `false` | 为 `true` 时隐藏线程名和类名，使日志更简洁；排查兼容性问题时建议保持 `false`。 |

## velocity

| 字段                |  默认值 | 说明                                                                               |
| ------------------- | ------: | ---------------------------------------------------------------------------------- |
| `debug-logging`     | `false` | 是否记录 Velocity 转发调试信息。排障时可暂时开启，正常运行后关闭。                 |
| `forwarding-secret` |    `""` | Velocity Modern Forwarding 密钥，必须与代理配置中的 `forwarding-secret` 逐字一致。 |
| `online-mode`       | `false` | 后端使用的在线模式设置，应与 Velocity 的在线模式一致。                             |
| `enabled`           | `false` | 是否启用 Velocity Modern Forwarding。开启前须先在代理端配置现代转发和密钥。        |

后端 Luminara 与代理必须成对配置。后端端口应只对代理开放，避免玩家绕过代理直接连接。

## locale

| 字段       |    默认值 | 作用                                                      |
| ---------- | --------: | --------------------------------------------------------- |
| `current`  | `"zh_cn"` | 日志和新生成配置注释使用的语言，例如 `zh_cn` 或 `en_us`。 |
| `fallback` | `"zh_cn"` | 找不到当前语言时使用的内置语言。                          |

不支持的语言会回退到 `fallback`。配置启动时会根据当前语言重新注入注释，因此不要把注释当作稳定格式处理。

## compatibility

::: info
symlink-world 对于 “匹配 Bukkit 世界名的符号链接” 的解释：形如 world_xxx 就是 Bukkit 的世界名格式。例如 world_the_aether 会被映射至 world/the_aether（因为 Bukkit 不太兼容带有斜杠符号的世界名），此选项主要为了兼容像 Multiverse Core 的多世界插件。
:::

| 字段                           |              默认值 | 说明                                                                                                                                                                                                       |
| ------------------------------ | ------------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `permission-forwarding`        | `"FORGE_TO_BUKKIT"` | 权限同步方向，可设为 `DISABLED`、`FORGE_TO_BUKKIT` 或 `BUKKIT_TO_FORGE`。应结合实际权限系统验证。                                                                                                          |
| `entity-property-overrides`    |                `{}` | 按需覆盖实体类映射，映射字段包括 `entityClass` 和 `entityImplClass`。空表表示不覆盖；错误映射可能导致启动或实体生成失败。                                                                                  |
| `symlink-world`                |             `false` | 为模组维度创建匹配 Bukkit 世界名的符号链接。生产服不要随意切换；更改会影响模组世界名称，并可能使依赖世界名的插件丢失数据。                                                                                 |
| `material-property-overrides`  |                `{}` | 按物品或方块键覆盖 Bukkit 材质属性。空表表示不覆盖；只在明确知道插件需要哪些属性时填写。                                                                                                                   |
| `valid-username-regex`         |                `""` | 玩家名校验正则。留空使用原版校验；放宽校验前先评估代理和插件的安全边界。                                                                                                                                   |
| `lenient-item-tag-match`       |              `true` | 允许无 NBT 的物品堆与空 NBT 标签进行宽松匹配。                                                                                                                                                             |
| `preload-bungee-chat-classes`  |              `true` | 启动时预加载 Bungee Chat API 类，可解决部分插件找不到相关类的问题。遇到兼容性问题时可尝试关闭。                                                                                                            |
| `enable-bukkit-reload-command` |              `true` | 是否启用 Bukkit reload 命令。频繁 reload 可能影响插件异步任务和状态，除非理解相关风险，否则不建议使用。                                                                                                    |
| `extra-logic-worlds`           |      示例含两个类名 | 需要额外运行世界逻辑的维度类名列表。示例中的 `com.example.mod.ExtraLogicWorld` 与 `xyz.nucleoid.fantasy.RuntimeWorld` 是占位示例；若模组世界或功能异常，在日志中搜索 `[EXT_LOGIC]`，再填写对应的完整类名。 |
