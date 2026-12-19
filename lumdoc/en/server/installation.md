# Install, update, and migrate

## 1. Choose a compatible set

| Branch | Minecraft | Server loader | Java | Fabric dependencies |
| --- | --- | --- | --- | --- |
| `stable/Trials` | 1.20.1 | Forge 47.4.0+ / Fabric Loader 0.16.9+ | 17 | Fabric API 0.92.1+1.20.1 |
| `stable/FeudalKings` | 1.21.1 | NeoForge 21.1.248 / Fabric Loader 0.19.3 | 21 | Fabric API 0.116.15+1.21.1, `fabric-permissions-api` 0.3.1 |

NeoForge applies to FeudalKings; Forge applies to Trials. Use a dedicated server, not a client installation or single-player directory. Select the Luminara file for the matching branch and loader on the [download site](https://craftamethyst.github.io/lumdl/).

## 2. Set up a clean server

1. Create a separate server directory and install the dedicated Forge, Fabric, or NeoForge server for the selected Minecraft version.
2. Start it with the required Java major version: Java 17 for Trials, Java 21 for FeudalKings. The launch script must use that Java; installing Java does not switch the script automatically.
3. Start the loader once to generate server files. Accept the Minecraft EULA where required, then use the loader's server launch command.
4. Stop the server and put the matching Luminara JAR in `mods/`. Fabric also needs the Fabric API listed above; FeudalKings Fabric additionally needs `fabric-permissions-api`.
5. Start the server successfully, then stop it and put Bukkit, Spigot, or Paper plugin JARs in `plugins/`.
6. Start again. Check the version banner, mod loading, and discovered plugin list. Test an actual client connection.

**Filename examples:** `luminara-forge-1.20.1-<version>.jar`, `luminara-fabric-1.20.1-<version>.jar`, and `luminara-neoforge-1.21.1-<version>.jar`.

## 3. Migrate an existing world or modpack

Rehearse in a new server directory. Do not test an upgrade on the only copy of a production save:

1. Schedule a maintenance window, notify players, and stop the server normally. Confirm the Java process exits and the world is saved.
2. Back up the entire server directory. Keep at least the world, `mods/`, `plugins/`, root configuration, `config/`, `defaultconfigs/`, permission and economy data, and launch scripts.
3. Install the target branch's loader and Java in the new directory. Start it once, then stop it normally. Check every mod's Minecraft and loader requirements.
4. Read `level-name` in the old `server.properties` and copy the matching world directory into the new server directory. Copy only target-version-compatible mods, required configuration, and plugin data; keep the loader-generated launch files for comparison.
5. Start the migration copy with the matching loader and Luminara. Confirm the existing world loads with no mod, registry, or save errors before adding plugins.
6. Check plugin data, dimensions, warps, permissions, world generation, and player login. Stop and restart normally, then confirm the world and plugin data persist.
7. After acceptance, copy the final save from the maintenance window to the new server and switch the player entry point. Keep the original backup until the new server is stable.

Luminara does not convert worlds, mod content, or plugin data between Minecraft versions. Check each Minecraft, mod, and plugin migration guide before a cross-version upgrade.

## 4. Update Luminara

1. Read the [release notes](https://github.com/CraftAmethyst/Luminara/releases) and confirm the Minecraft, loader, and Java requirements match.
2. Stop the server and back up its full directory.
3. Replace the old Luminara JAR in `mods/`. Do not leave multiple Luminara versions there.
4. Start and inspect the log, plugins, and save. If a problem appears, stop and restore the full backup; do not mix files written by the new version back into the old installation.

Before updating from 1.x to 2.x, read that release's migration notes. Trials 2.x publishes separate Forge and Fabric mods and uses `config/luminara-common.toml`. If the TOML does not exist, the old root `luminara.yml` can be imported.

## 5. Build from source (maintainers)

See the repository [`CONTRIBUTING.md`](https://github.com/CraftAmethyst/Luminara/blob/stable/Trials/CONTRIBUTING.md) for the Trials build requirements. From the repository root with Java 17, run `gradlew.bat build` on Windows or `./gradlew build` on Linux, macOS, and Git Bash. Forge and Fabric JARs are written to `forge/build/libs/` and `fabric/build/libs/`.
