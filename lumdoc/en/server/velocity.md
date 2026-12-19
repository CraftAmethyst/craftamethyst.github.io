# Velocity Modern Forwarding

This guide is for Forge backends on `stable/Trials` (Minecraft 1.20.1). Modern Forwarding sends player identity information between the proxy and backend. Their settings must match, and only the proxy should be able to reach the backend.

## 1. Configure Velocity

In Velocity's `velocity.toml`:

```toml
player-info-forwarding-mode = "modern"
```

Velocity uses its `forwarding.secret` file as the secret source. Generate a random secret using the Velocity instructions. Do not reuse a password or post the secret in a public issue.

## 2. Configure the Luminara backend

In the backend server's `server.properties`:

```properties
online-mode=false
```

In the backend's `config/luminara-common.toml`:

```toml
[velocity]
enabled = true
online-mode = false
forwarding-secret = "exact contents of Velocity forwarding.secret"
debug-logging = false
```

`forwarding-secret` must match Velocity's secret exactly, including spaces. `online-mode` must match the `online-mode` setting in Velocity's `velocity.toml`. The example uses online authentication at the proxy; if the proxy uses offline mode, set both values to `false`. Luminara's `velocity.online-mode` describes the proxy's authentication mode; it is not the backend's `server.properties` setting.

## 3. Restart and restrict backend access

Save the files, then fully restart Velocity and the Minecraft backend. Test login through the proxy address, not by connecting directly to the backend. Firewall or hosting network rules should block players from bypassing the proxy. A forwarding secret does not replace network isolation.

## If proxy login fails

1. Check that the backend's Luminara configuration was generated in the active instance's `config/` directory.
2. Confirm `player-info-forwarding-mode` is `modern` and both proxy and backend were restarted.
3. Compare Velocity's `forwarding.secret` and Luminara's `forwarding-secret` character by character. Never disclose the secret in a report.
4. Check that proxy `online-mode` matches Luminara `velocity.online-mode`.
5. Confirm the backend's `server.properties` has `online-mode=false` and that Velocity connects to this backend.
6. Temporarily set `debug-logging = true`, reproduce the problem, save the backend log, then turn debug logging off.
7. Confirm the backend is a `stable/Trials` Forge build that supports these settings, not Fabric or FeudalKings 1.21.1.

Reference: [Velocity player information forwarding](https://docs.papermc.io/velocity/player-information-forwarding/).
