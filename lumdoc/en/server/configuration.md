# Server configuration

## Configuration file location

Trials Forge and Fabric share:

```text
<server directory>/config/luminara-common.toml
```

On first startup, when this TOML file is missing, Luminara imports settings from `luminara.yml` in the server root and keeps the YAML file. TOML is the active configuration afterward. Stop the server normally before editing; a full restart applies startup settings. When migrating old settings, compare them with the newly generated TOML instead of copying obsolete keys as-is.

FeudalKings uses its own configuration format and keys (the default file is root-level `luminara.yml`). Do not copy the Trials TOML examples into FeudalKings.

## Minecraft server settings

General server settings live in root-level `server.properties`, separate from Luminara's TOML:

| Setting | Operator use |
| --- | --- |
| `level-name` | World directory name. Check it when moving a world. |
| `server-port`, `server-ip` | Listening port and bind address. Hosting panels often assign the port; leave `server-ip` empty unless you know which network interface to bind. |
| `online-mode` | Player authentication. For a proxy backend, follow the [Velocity guide](./velocity.md). Public offline-mode servers should authenticate players through a trusted proxy and restrict backend access. |
| `white-list` | Limit joining to players on the allowlist. |
| `max-players` | Player cap. Server resources and world load also affect practical capacity. |
| `view-distance`, `simulation-distance` | Control chunks sent to clients and the area simulated by the server. Lower values can reduce load while changing visible or simulated range. |

Use the comments in the `server.properties` generated for your Minecraft version as the source for accepted values. Fully restart the server after editing.

## Common settings (Trials)

The fields and values below come from the `stable/Trials` default TOML. Change only the settings you need and keep the remaining generated defaults.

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

| Setting | Purpose and operator choice |
| --- | --- |
| `locale.fallback` | Language fallback when an entry for the current locale is unavailable; defaults to `zh_cn`. |
| `permission-forwarding` | Forwards permission queries between Forge and Bukkit. Values: `DISABLED`, `FORGE_TO_BUKKIT`, `BUKKIT_TO_FORGE`; defaults to `FORGE_TO_BUKKIT`. Use `DISABLED` when bridging is not needed. |
| `enable-bukkit-reload-command` | `true` keeps Bukkit `/reload`; `false` removes it. Plugin reloads can leave inconsistent state. Fully restart after changing mods or plugins. |
| `async-catcher.warn`, `dump` | Log a warning when a protected server-state operation is called asynchronously; optionally include a stack trace in `debug.log` to help identify the mod or plugin. |
| `async-catcher.defaultOperation` | `BLOCK` submits the operation to the main thread and waits up to 5 seconds; `DISPATCH` submits and returns immediately; `EXCEPTION` throws; `NONE` lets the guarded call be skipped. `overrides` can set a strategy by operation name. The default is `BLOCK`. |
| `continue-on-crash` | Defaults to `false`, so the server stops after a crash instead of continuing with possibly damaged state. Keep the default. |
| `use-simple-format` | Simplifies console output. Detailed logs are more useful during diagnosis. |
| `velocity.*` | Only for Velocity Modern Forwarding; see [proxy setup](./velocity.md). |

The async catcher covers specific guarded calls. It does not make arbitrary asynchronous plugin work safe. Do not change the strategy to `NONE` just to hide warnings.

## Apply configuration changes

1. Stop the server normally and back up the configuration file.
2. Change a small number of related settings, preserving TOML syntax, section names, and key spelling.
3. Start the server and check the log for configuration parse or load errors.
4. Verify the behavior. If the change has no effect, restore the backup and check which file or key the startup log loaded.

After reinstalling or changing loaders, check whether the new server directory has a separate `config/`. Edit the file used by the running instance.
