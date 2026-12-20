---
title: Frequently Asked Questions
description: Answers about Luminara branches, installation, plugin compatibility, configuration, and troubleshooting.
---

# Frequently Asked Questions (FAQ)

## Can Luminara load Paper plugins?

Yes. Since 2.0.0-alpha.4, Luminara supports the full Paper API and can load Paper API plugins natively (Trials only).

## Why can't I run the Luminara JAR directly?

The build artifact is a standard mod, not a standalone launcher. First install the server using the [installation guide](./guide/install), then place the Luminara JAR into `mods/`.

## Where should I place plugins?

Place them in the `plugins/` directory at the server root. The plugin directory can also be customized via the Forge/server `--plugins` argument, but defaults to `plugins`. Do not place Bukkit plugins into `mods/`.

## Why does the server crash after enabling ServerCore, Connector, or C2ME?

These projects modify server, networking, or chunk scheduling logic that overlaps with Luminara, and are known to be incompatible. Remove them first to verify, and refer to [Compatibility & Performance Suggestions](./guide/compatibility) for alternatives.

## Why does login fail with Velocity signature or forwarding errors?

Ensure modern forwarding is enabled on both the proxy and the backend, the `forwarding-secret` matches exactly, the `online-mode` settings are consistent, and players cannot directly access the backend port. You can temporarily enable `velocity.debug-logging` during troubleshooting and turn it off once resolved.

## How do I check the currently running version?

Run `/luminara info` after the server starts. It will output the Luminara version, Git commit hash, Minecraft / Forge / Java versions, CraftBukkit package name, Bukkit version, online player count, and JVM memory information.

## What should I do if the server crashes immediately upon startup?

Remove recently added mods/plugins and preserve the full `latest.log`, `debug.log`, and crash reports. Do not repeatedly delete configuration files and worlds to "retry" startup—make a copy of the directory and test on the duplicate.

If you encounter a problem you cannot resolve, report a bug.

## Where can I ask questions or report bugs?

Review this FAQ, the configuration guide, and the compatibility page first. For reproducible bugs, submit a [GitHub Issue](https://github.com/CraftAmethyst/Luminara/issues) and provide the requested information using the issue template. General usage questions can be discussed on [Discord](https://discord.gg/xn8KGphcvS) or in the [QQ group 929252864](https://qm.qq.com/q/5S00vXfQpq).
