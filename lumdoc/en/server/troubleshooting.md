# Troubleshooting

Stop repeated restarts, updates, or JAR swaps. Save the current log and time of failure. If it began after an update, record the last version combination that worked.

## The server will not start

1. Find the first `ERROR` or `Caused by` in the log. The final `Failed to start` is often only the result reported by the outer loader.
2. Check Minecraft, loader, Luminara, and Java against the [version matrix](../getting-started.md#version-matrix).
3. Confirm the file matches the branch and loader, and `mods/` contains no duplicate or mismatched Luminara JAR.
4. Check the Java runtime used by the launch script: Trials needs Java 17; FeudalKings needs Java 21. The installed version is not necessarily the version the script uses.
5. After stopping and backing up, temporarily remove the most recently added or updated mods/plugins and narrow down the set in small groups. Record each result.
6. Keep the complete `latest.log` and crash report, not only a screenshot or final lines.

Common clues: `UnsupportedClassVersionError` points to a Java mismatch; `NoClassDefFoundError` often indicates a missing dependency or API; identify Mixin/mod conflicts using the first error and its surrounding context.

## A plugin does not load

1. Check that its JAR is in the active instance's `plugins/`, not `mods/`, and see if startup arguments specify a custom plugin directory.
2. Search the startup log for `Discovered plugins` and plugin initialization errors.
3. Check the plugin's Minecraft, API, and Java requirements and install its dependencies.
4. Reproduce with only Luminara and the affected plugin on a backed-up test copy.
5. For missing classes, methods, or fields, check the plugin's target API from the stack trace. Do not ignore the error and continue running.

Full Paper API support in Luminara 2.0.0-alpha.4 is still experimental. Seeing a plugin in the discovery list does not prove that all its features initialized or that it is suitable for production.

## Players cannot join or use the proxy

- Direct connection: confirm the server completed startup, the bound address and port are reachable, and whitelist/authentication settings match your intent.
- Velocity login failure: follow the [Velocity checks](./velocity.md#if-proxy-login-fails) for forwarding mode, secret, authentication mode, and backend access.
- Client reports missing mods: compare required client-side mods with the server's mod list. Luminara is a server compatibility mod; other mods may require matching client installations.
- Player permissions differ: test allow and deny outcomes as a non-OP account. Check Bukkit nodes, the Forge permission provider, and the [forwarding direction](./plugins-and-permissions.md#where-permissions-come-from).

## World saves or restarts fail

1. Preserve logs around the crash and a world/plugin backup from the same time.
2. Find the earliest save error, chunk coordinates, and mod/plugin stack frame. Do not keep restarting against the only save.
3. Test an isolated copy with the pre-upgrade backup and original version. Identify whether it began after changing Minecraft, the loader, or a mod.
4. For chunk, entity, or asynchronous-save errors, check the mod's compatibility notes for hybrid servers. Do not suppress a crash just to keep the server online.

## An asynchronous operation is caught

Trials logs a warning by default and writes a stack trace for protected server-state access to `debug.log`. The first third-party mod or plugin in the trace may identify the caller.

Reproduce with the default `BLOCK` strategy first; update or disable the calling component and verify the result. `DISPATCH` returns immediately, `NONE` skips the guarded operation, and `EXCEPTION` throws. These choices change timing or behavior; do not change them just to hide warnings.

## Prepare a support report

Before filing a [GitHub Issue](https://github.com/CraftAmethyst/Luminara/issues), collect:

- Exact Luminara, Minecraft, loader, and Java versions and the downloaded file name.
- The last working combination and when the failure started.
- Minimal reproduction steps, complete `latest.log`, and crash report.
- Mod and plugin lists plus `/luminara info` output, if the server starts.
- Whether it reproduces on a clean server or upstream Arclight.
- Logs with player data, IP addresses, access credentials, and `forwarding.secret` removed.

Search existing issues first. Use [Discord](https://discord.gg/xn8KGphcvS) or QQ group `929252864` for general questions and modpack discussion. Report security vulnerabilities privately under the [security policy](https://github.com/CraftAmethyst/Luminara/blob/stable/Trials/SECURITY.md).
