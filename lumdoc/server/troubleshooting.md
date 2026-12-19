# 故障排查

先停下重复重启、更新或换 JAR。保存本次启动日志和时间点；若问题出现在更新后，记录最后一次正常工作的版本组合。

## 服务器起不来

1. 从日志首个 `ERROR` 或 `Caused by` 开始检查；最末尾 `Failed to start` 常只是上层结果。
2. 对照[版本矩阵](../getting-started.md#版本矩阵)检查 Minecraft、loader、Luminara 与 Java。
3. 确认下载文件对应分支和 loader，并且 `mods/` 里没有重复或不匹配的 Luminara JAR。
4. 检查 Java 实际版本：Trials 需要 Java 17，FeudalKings 需要 Java 21；查看启动脚本输出而不是只看已安装版本。
5. 在停服并备份后，先临时移出最近添加或更新的 Mod/插件，再二分缩小范围。每次只移动一组并记录结果。
6. 保存完整 `latest.log` 和崩溃报告。不要只提交截图或最后几行。

常见信号：`UnsupportedClassVersionError` 指向 Java 版本不符；`NoClassDefFoundError` 常涉及缺失依赖或 API；Mixin/Mod 冲突须结合其上下文的第一条错误定位。

## 插件没有加载

1. 确认插件 JAR 在当前服务端实例的 `plugins/`，不是 `mods/`；检查启动参数是否指定了自定义 plugins 目录。
2. 搜索启动日志的 `Discovered plugins` 列表和插件初始化错误。
3. 核对插件支持的 Minecraft/API/Java 版本与当前服务器；安装插件作者要求的依赖。
4. 在备份的测试副本中只保留 Luminara 和这个插件复现。
5. 缺类、找不到方法或字段时，按错误栈核对插件所针对的 API 版本，不要只改插件名称或忽略错误继续运行。

完整 Paper API 支持在 Luminara 2.0.0-alpha.4 仍属实验功能。单凭插件文件被发现，不能证明所有功能已初始化或适合生产使用。

## 登录或代理连接失败

- 直接连接：确认服务器已完成启动、绑定的地址和端口可达、白名单及正版验证设置符合预期。
- Velocity 登录失败：按[Velocity 检查步骤](./velocity.md#无法经代理登录时)逐项核对模式、密钥、在线验证设置和后端访问路径。
- 客户端提示缺少 Mod：核对客户端必需的 Mod 和服务器 Mod 列表。Luminara 本身是服务端兼容 Mod；其他 Mod 可能另有客户端要求。
- 玩家进入后权限不同：用非 OP 账户分别测试允许/拒绝路径，并检查 Bukkit 节点、Forge 权限来源及[转发方向](./plugins-and-permissions.md#权限来自哪里)。

## 世界保存或重启异常

1. 保留崩溃前后的日志和对应时间的世界、插件备份。
2. 查看最早的存档错误、区块坐标和插件/Mod 调用栈；不要反复在唯一存档上启动。
3. 用升级前备份和原版本在隔离副本验证；确认是否在换 Minecraft、loader 或 Mod 后首次出现。
4. 对涉及区块、实体或异步存档的 Mod 报错，先检查该 Mod 对当前混合端环境的兼容说明；不要通过忽略崩溃来保留在线状态。

## 异步调用被拦截

Trials 默认会警告，并在 `debug.log` 记录异步访问受保护服务端状态的调用栈。调用栈最先出现的第三方 Mod/插件可以帮助定位来源。

使用默认 `BLOCK` 策略复现；先更新或停用来源组件并验证。`DISPATCH` 会立即返回，`NONE` 跳过受保护操作，`EXCEPTION` 主动报错；改变策略会改变操作时序或结果，不应只为隐藏日志而修改。

## 准备支持工单

提交 [GitHub Issue](https://github.com/CraftAmethyst/Luminara/issues) 前，准备：

- Luminara、Minecraft、loader、Java 的完整版本及所用下载文件。
- 最近一次成功启动的版本，以及何时开始出现问题。
- 最小复现步骤、完整 `latest.log` 和崩溃报告。
- Mod 与插件清单，以及 `/luminara info` 输出（若能启动）。
- 是否能在干净服务端或上游 Arclight 上复现。
- 已删除玩家数据、IP、访问密钥及 `forwarding.secret` 等敏感内容的日志。

先搜索已有 Issue。一般问题和整合包讨论可使用 [Discord](https://discord.gg/xn8KGphcvS) 或 QQ 群 `929252864`。安全漏洞按[安全政策](https://github.com/CraftAmethyst/Luminara/blob/stable/Trials/SECURITY.md)私下报告。
