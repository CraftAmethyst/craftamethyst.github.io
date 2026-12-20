---
title: 常见问题 FAQ
description: 关于 Luminara 分支选择、安装、插件兼容、配置和故障排查的常见问题。
---

# 常见问题 FAQ

## Luminara 可以加载 Paper 插件吗？

可以。自 2.0.0-alpha.4 起，Luminara 已经支持完整的 Paper API，可原生加载 Paper API 插件。（仅 Trials）

## 为什么不能直接运行 Luminara JAR？

构建产物是标准 Mod，不是独立启动器。请先按照[安装](./guide/compatibility)安装服务端，再把 Luminara JAR 放入 `mods/`。

## 我应该把插件放在哪里？

放到服务端根目录的 `plugins/`。插件目录也可以通过 Forge/服务端的 `--plugins` 参数调整，但默认就是 `plugins`。不要把 Bukkit 插件放入 `mods/`。

## 为什么启用 ServerCore、Connector 或 C2ME 后崩溃？

这些项目会修改与 Luminara 重叠的服务端、连接层或区块调度逻辑，属于已知不兼容范围。先移除它们确认问题，再参考[兼容性与性能建议](./guide/compatibility)选择替代方案。

## 为什么登录时提示 Velocity 签名或转发失败？

确认代理和后端都启用了现代转发，`forwarding-secret` 完全一致，`online-mode` 设置匹配，并且后端端口没有被玩家直接访问。排查时可以开启 `velocity.debug-logging`，修复后关闭。

## 如何确认实际运行版本？

服务器启动后执行 `/luminara info`。它会输出 Luminara 版本、Git 提交、Minecraft / Forge / Java、CraftBukkit 包名、Bukkit 版本、在线人数和 JVM 内存信息。

## 服务器启动后立刻崩溃怎么办？

移除最近添加的 Mod/插件；保留完整的 `latest.log`、`debug.log` 和崩溃报告。不要反复删除配置和世界来“试启动”，先复制目录并在副本操作。

若遇到了你无法解决的问题，请报告 Bug。

## 我该在哪里提问或报告 Bug？

可先查看本 FAQ、配置页和兼容性页。可复现的 Bug 请提交 [GitHub Issue](https://github.com/CraftAmethyst/Luminara/issues)，并按照 Issue 模板填写正确信息。一般使用问题可到 [Discord](https://discord.gg/xn8KGphcvS) 或 [QQ 群 929252864](https://qm.qq.com/q/5S00vXfQpq) 讨论。
