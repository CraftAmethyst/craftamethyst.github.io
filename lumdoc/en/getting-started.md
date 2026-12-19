# Server owner guide

Luminara adds a Bukkit, Spigot, and Paper compatibility layer to a modded server as a server mod. This guide covers new installations, existing worlds, and routine operation.

## Choose a task

- [Install, update, or migrate](./server/installation.md): choose a branch, prepare the server, start it, or move an existing world.
- [Configuration](./server/configuration.md): file locations, common settings, and when changes take effect.
- [Plugins and permissions](./server/plugins-and-permissions.md): install plugins, check loading, and understand permission forwarding.
- [Velocity proxy](./server/velocity.md): configure Modern Forwarding.
- [Routine operations](./server/operations.md): backups, updates, shutdown, rollback, and change releases.
- [Troubleshooting](./server/troubleshooting.md): diagnose startup, plugins, and login by symptom.

## Version matrix

| Branch | Minecraft | Loader | Java | Extra Fabric dependencies |
| --- | --- | --- | --- | --- |
| `stable/Trials` | 1.20.1 | Forge 47.4.0+ or Fabric Loader 0.16.9+ | 17 | Fabric API 0.92.1+1.20.1 |
| `stable/FeudalKings` | 1.21.1 | NeoForge 21.1.248 or Fabric Loader 0.19.3 | 21 | Fabric API 0.116.15+1.21.1, `fabric-permissions-api` 0.3.1 |

NeoForge belongs to FeudalKings; Forge belongs to Trials. Minecraft, loader, Java, saves, mods, and Luminara files must match one branch. Check the [download site](https://craftamethyst.github.io/lumdl/) and [repository](https://github.com/CraftAmethyst/Luminara) for compatible files and releases.

## Before opening the server

1. Use a dedicated server directory. Confirm the Minecraft, loader, and Java versions in the startup log.
2. Run only the loader and Luminara first. Confirm that the server starts and accepts a connection.
3. Add mods and plugins in small batches. Start the server and check the log after each batch.
4. Before opening to players, test login, permissions, essential plugins, world generation, restart, and save persistence.
5. Stop the server and back up its entire directory before updates. Test on a copy first.

::: warning Paper API
Full Paper API support in Luminara 2.0.0-alpha.4 is experimental and is not recommended for production. Bukkit and Spigot plugins also need to support the selected Minecraft, loader, and Luminara versions.
:::
