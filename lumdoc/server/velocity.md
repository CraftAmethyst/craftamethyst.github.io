# Velocity Modern Forwarding

本指南适用于 `stable/Trials`（Minecraft 1.20.1）的 Forge 后端。Modern Forwarding 在代理与后端间转发玩家身份信息。代理和后端必须配置一致；后端仅供代理访问。

## 1. 配置 Velocity

在 Velocity 的 `velocity.toml` 设定：

```toml
player-info-forwarding-mode = "modern"
```

Velocity 使用自己的 `forwarding.secret` 文件作为密钥来源。按 Velocity 文档生成随机密钥，不要复用密码或将密钥贴到公开工单。

## 2. 配置 Luminara 后端

后端服务器的 `server.properties`：

```properties
online-mode=false
```

后端 `config/luminara-common.toml`：

```toml
[velocity]
enabled = true
online-mode = false
forwarding-secret = "与 Velocity forwarding.secret 内容完全相同"
debug-logging = false
```

`forwarding-secret` 必须逐字匹配 Velocity 密钥，包含空格时也要一致。`online-mode` 要匹配 Velocity `velocity.toml` 的 `online-mode`。上例使用代理在线验证；若代理采用离线模式，两边都改为 `false`。Luminara 的 `velocity.online-mode` 只表示代理的验证模式，不是后端 `server.properties` 的开关。

## 3. 重启并锁定后端

保存文件后完整重启 Velocity 和 Minecraft 后端。从代理入口登录测试，而不是直接连后端地址。防火墙或托管平台网络规则应阻止玩家绕过代理直连后端端口；Modern Forwarding 的密钥校验不是网络隔离替代品。

## 无法经代理登录时

1. 查看后端 Luminara 配置是否生成于当前实例的 `config/`。
2. 检查 `player-info-forwarding-mode` 是否为 `modern`，并确认代理和后端都重启过。
3. 逐字符比较 Velocity 的 `forwarding.secret` 与 `forwarding-secret`；不要在报告中公开密钥。
4. 检查代理的 `online-mode` 与 Luminara `velocity.online-mode` 一致。
5. 确认 `server.properties` 的后端 `online-mode=false`，并由 Velocity 地址连接后端。
6. 临时将 `debug-logging = true` 复现一次，保存后端日志用于定位，再关闭调试日志。
7. 确认后端使用的是支持该配置的 `stable/Trials` Forge 构建，不是 Fabric 或 1.21.1 FeudalKings。

参考：[Velocity 玩家信息转发文档](https://docs.papermc.io/velocity/player-information-forwarding/)。
