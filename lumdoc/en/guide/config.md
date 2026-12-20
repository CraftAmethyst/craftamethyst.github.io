---
title: luminara-common.toml Configuration Guide
description: Learn about Luminara server TOML configuration options, defaults, and Velocity forwarding setup.
---

# `luminara-common.toml` Configuration Guide

After starting the server for the first time, open `config/luminara-common.toml` in the server directory. The current configuration version is `_v = 2`; do not modify `_v` manually.

Save the file and restart the server after changing the configuration.

## Configuration Example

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

| Field                    |           Default | Description                                                                                                                                                                           |
| ------------------------ | ----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `crash-report-directory` | `"crash-reports"` | Directory for crash reports. Relative and absolute paths are supported.                                                                                                               |
| `continue-on-crash`      |           `false` | Whether to attempt to keep the server running after a crash. Leaving this disabled exposes crashes promptly and reduces the risk of the server remaining in a partially broken state. |

## async-catcher

When a plugin or mod accesses main-thread resources from another thread, `defaultOperation` specifies the default behavior:

| Field / Value      |   Default | Behavior                                                                                                                                                                                                                                                                     |
| ------------------ | --------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `warn`             |    `true` | Whether to log warnings about asynchronous access.                                                                                                                                                                                                                           |
| `defaultOperation` | `"BLOCK"` | Default handling mode. `NONE` executes on the current thread; `DISPATCH` dispatches to the main thread without waiting; `BLOCK` executes on the main thread and waits for the result; `EXCEPTION` immediately throws an error, which is useful for locating offending calls. |
| `dump`             |    `true` | Whether to write the relevant stack trace to `debug.log`.                                                                                                                                                                                                                    |
| `overrides`        |      `{}` | Overrides the default mode by operation name. An empty table applies no overrides; confirm operation names in the logs rather than guessing.                                                                                                                                 |

## optimization

> Previously, this section contained numerous optimization options from MPEM (Moonlit Night Performance Optimization Mod) and Paper, but they were all removed because they were extremely unstable and caused performance regressions. More optimization options are not always better; a few common optimization mods can improve performance. See [Compatibility & Performance Suggestions](./compatibility.md) for details.

| Field                               | Default | Description                                                                                                                                                 |
| ----------------------------------- | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cache-plugin-class`                |  `true` | Caches plugin classes to reduce repeated loading overhead. Temporarily set this to `false` when troubleshooting plugin hot-swapping or classloading issues. |
| `goal-selector-update-interval`     |     `1` | Mob goal selector update interval. Increasing this reduces resource consumption, but causes mobs to change goals less frequently.                           |
| `use-activation-and-tracking-range` | `false` | Enables Spigot activation and tracking range optimizations. On large modded servers, leave this disabled initially and enable it as appropriate.            |

## logging

| Field               | Default | Description                                                                                                                   |
| ------------------- | ------: | ----------------------------------------------------------------------------------------------------------------------------- |
| `use-simple-format` | `false` | When `true`, hides thread and class names for more concise logs. Keep this `false` when troubleshooting compatibility issues. |

## velocity

| Field               | Default | Description                                                                                                                                   |
| ------------------- | ------: | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `debug-logging`     | `false` | Whether to log Velocity forwarding debug information. Enable temporarily for troubleshooting and disable once the server is running normally. |
| `forwarding-secret` |    `""` | Velocity Modern Forwarding secret. It must match the proxy's `forwarding-secret` exactly.                                                     |
| `online-mode`       | `false` | Online mode setting used by the backend. It should match Velocity's online mode.                                                              |
| `enabled`           | `false` | Whether to enable Velocity Modern Forwarding. Configure modern forwarding and the secret on the proxy before enabling this.                   |

The Luminara backend and proxy must be configured together. The backend port should be accessible only to the proxy to prevent players from connecting directly and bypassing it.

## locale

| Field      |   Default | Purpose                                                                                        |
| ---------- | --------: | ---------------------------------------------------------------------------------------------- |
| `current`  | `"zh_cn"` | Language used for logs and newly generated configuration comments, such as `zh_cn` or `en_us`. |
| `fallback` | `"zh_cn"` | Built-in language used when the current language cannot be found.                              |

Unsupported languages fall back to `fallback`. Configuration comments are re-injected according to the current language at startup, so do not treat them as a stable format.

## compatibility

::: info
For `symlink-world`, "symbolic links matching Bukkit world names" refers to Bukkit's `world_xxx` naming format. For example, `world_the_aether` is mapped to `world/the_aether` because Bukkit does not fully support slashes in world names. This option primarily provides compatibility with multi-world plugins such as Multiverse Core.
:::

| Field                          |                          Default | Description                                                                                                                                                                                                                                                                                                 |
| ------------------------------ | -------------------------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `permission-forwarding`        |              `"FORGE_TO_BUKKIT"` | Permission synchronization direction: `DISABLED`, `FORGE_TO_BUKKIT`, or `BUKKIT_TO_FORGE`. Verify the setting against your actual permission system.                                                                                                                                                        |
| `entity-property-overrides`    |                             `{}` | Overrides entity class mappings as needed, including the `entityClass` and `entityImplClass` fields. An empty table applies no overrides; incorrect mappings may cause startup or entity spawning failures.                                                                                                 |
| `symlink-world`                |                          `false` | Creates symbolic links for mod dimensions matching Bukkit world names. Do not change this casually on production servers; changes affect mod world names and may cause plugins that depend on those names to lose data.                                                                                     |
| `material-property-overrides`  |                             `{}` | Overrides Bukkit material properties by item or block key. An empty table applies no overrides; configure this only when you know which properties a plugin needs.                                                                                                                                          |
| `valid-username-regex`         |                             `""` | Regex for validating player names. Leave empty to use vanilla validation; evaluate proxy and plugin security boundaries before relaxing validation.                                                                                                                                                         |
| `lenient-item-tag-match`       |                           `true` | Allows lenient matching between item stacks without NBT and empty NBT tags.                                                                                                                                                                                                                                 |
| `preload-bungee-chat-classes`  |                           `true` | Preloads Bungee Chat API classes at startup, which can resolve missing-class issues in some plugins. Try disabling this if compatibility issues occur.                                                                                                                                                      |
| `enable-bukkit-reload-command` |                           `true` | Whether to enable the Bukkit reload command. Frequent reloads can affect plugin asynchronous tasks and state, so avoid using it unless you understand the risks.                                                                                                                                            |
| `extra-logic-worlds`           | Example contains two class names | List of dimension class names that require extra world logic. `com.example.mod.ExtraLogicWorld` and `xyz.nucleoid.fantasy.RuntimeWorld` are placeholder examples; if a mod world or feature behaves unexpectedly, search the logs for `[EXT_LOGIC]` and enter the corresponding fully qualified class name. |
