# Plugins and permissions

## Install plugins

1. Check that the plugin supports the server's Minecraft version and the Bukkit, Spigot, or Paper API it uses.
2. Download a server plugin from its author or a trusted release source. Read its dependency and setup instructions.
3. Stop the server and put the plugin JAR in the server root's `plugins/` directory. Put any required mod in `mods/`; mods must match the server's Minecraft and loader versions.
4. Start the server. Check the console's `Discovered plugins` list and startup errors, then verify initialization with a plugin command or feature.
5. Configure files generated on first startup according to the plugin's instructions. Restart after changing startup-time settings.

Do not put client mods in `plugins/` or plugin JARs in `mods/`. For an existing modpack with a custom plugin path, check whether its startup command passes `--plugins <directory>`.

Luminara 2.0.0-alpha.4 added full Paper API support, but it remains experimental. Do not rely on Paper-only features in production. Bukkit and Spigot plugins can also call APIs missing from or incompatible with the selected version; verify their actual startup and behavior.

## Where permissions come from

Server owners can encounter two permission systems:

- Bukkit plugins query Bukkit permissions, such as command permission nodes. Configure them with the plugin's permission settings or a Bukkit permission manager.
- Forge mods query the Forge Permission API. On Trials, `compatibility.permission-forwarding` controls whether queries cross between the two systems.

Trials supports three values:

| Value | Behavior |
| --- | --- |
| `DISABLED` | No forwarding. |
| `FORGE_TO_BUKKIT` | Send Forge permission queries to the Bukkit permission system; the Trials default. |
| `BUKKIT_TO_FORGE` | Send Bukkit player permission queries to the Forge permission system. |

Enable only the direction required by a mod or plugin. Stop and restart after changing it. Test both allowed and denied permissions with a non-OP player; an OP may bypass permission nodes.

FeudalKings has different configuration keys and requires the Fabric `fabric-permissions-api` dependency. Install that dependency on Fabric and read the active branch's configuration comments. Do not paste the Trials block into FeudalKings.

## The reload command

On Trials, `compatibility.enable-bukkit-reload-command` defaults to `true`. Set it to `false` to remove Bukkit `/reload`. Fully stop and start the server after changing mods, the loader, or Luminara.

## Common plugin startup errors

- `UnsupportedClassVersionError`: the plugin needs a newer Java runtime; first verify the Java version for your Luminara branch, then check the plugin's requirements.
- `NoClassDefFoundError` / `ClassNotFoundException`: a dependency or API is missing or incompatible, or the plugin expects a class unavailable in this environment.
- `NoSuchMethodError` / `NoSuchFieldError`: the plugin may target a different server API version.
- Plugin absent from the discovered list: check the active instance's `plugins/` path, custom startup arguments, and whether the file is a server plugin.

Include the full stack trace and exact plugin file version. A single error line is rarely enough to identify the cause.
