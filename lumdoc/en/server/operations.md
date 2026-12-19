# Routine operations

## Backups

Notify players and stop the server normally before each backup. Wait for the process to exit before copying. A straightforward disaster-recovery backup is the entire server directory: worlds, `mods/`, `plugins/`, `config/`, plugin data, and launch scripts.

Keep at least one copy separate from the live server. Periodically restore a copy into a test directory to verify it can be read, started, and used with complete world and plugin data. A successful file copy alone does not prove a backup is restorable.

If you must copy a world while the server runs, use a Minecraft-aware backup tool or server feature that provides a consistent save. A plain file-by-file copy cannot guarantee that chunks, player data, and plugin databases represent the same point in time.

## Release an update

For each change, record the current and target versions, the reason, backup location, and rollback procedure:

1. Read release notes and compatibility requirements for Luminara, the loader, Minecraft, mods, and essential plugins.
2. Schedule a maintenance window. Stop the server and back up the full directory.
3. Replace the intended files on a copy of the server. Avoid updating Minecraft, the loader, Luminara, and every plugin at once.
4. Start and check the logs, plugin list, login, essential commands, travel, chunk loading, saving, and another restart.
5. After acceptance, switch the player entry point. On failure, stop and restore the backup.

Starting a save on a newer version may write newer data. Before downgrading, restore the backup made before the upgrade; do not assume an older server can safely load a modified save.

## Planned restart

Send a normal stop command through the Minecraft console or server manager and wait for the process to exit. Avoid force-killing Java. Restart with the same script, Java runtime, and working directory to avoid accidentally starting a different server instance.

Use `/stop` in the server console for a normal shutdown. `/luminara info` shows the active instance's Luminara, Minecraft, loader, Java, CraftBukkit, and resource information; it requires server permission level 2, normally an OP.

Schedule restarts around player activity. Announce the downtime and change. After restarting, verify the instance path, version banner, discovered plugin list, and live world.

## Restore a backup

1. Stop the server and preserve the failure logs. Move the damaged directory aside; do not overwrite the only backup.
2. Choose a complete backup from before the failure that matches the version you intend to run.
3. Confirm on a copy that the server starts, loads the world, and finds plugin data.
4. Restore the chosen version of the server directory and check player data, plugin state, and logs.
5. If data is missing or the backup version is unclear, keep the server closed and preserve both directories for diagnosis.

## Monitoring and access

- Watch startup errors, crash reports, free disk space, and sustained unusual memory growth.
- Limit access to server files, console, backups, and proxy secrets.
- Restrict backend network ports to the proxy. Verify access sources before opening maintenance or whitelist entry points.
- Before an update, confirm there is time, storage, and access to complete both the backup and restore process.
