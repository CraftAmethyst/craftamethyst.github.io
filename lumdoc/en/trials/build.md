---
title: stable/Trials Build & Development
description: Build Luminara for Minecraft 1.20.1 on Forge and Fabric from source.
---

# stable/Trials Build & Development

This page covers the environment requirements, Gradle build, and main modules of the `stable/Trials` branch. For routine deployment, obtain prebuilt mods from [GitHub Releases](https://github.com/CraftAmethyst/Luminara/releases); source builds are intended for development and verifying changes.

## Environment Requirements

| Item      | Requirement                                                                                                                     |
| --------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Minecraft | `1.20.1`                                                                                                                        |
| Java      | 64-bit JDK `17`                                                                                                                 |
| Gradle    | Use the Gradle Wrapper `8.11` included in the repository; a separate Gradle installation is not required                        |
| Network   | The first build requires access to dependency repositories including the Gradle Plugin Portal, Mojang, Forge, Fabric, and Paper |

Before building, make sure `JAVA_HOME` points to JDK 17 and `java -version` reports Java 17. The repository's root `gradle.properties` sets the Java toolchain version to 17.

## Getting the Source

```bash
git clone --branch stable/Trials https://github.com/CraftAmethyst/Luminara.git
cd Luminara
```

## Building

Run a full build from the repository root:

::: code-group

```bash [Linux / macOS]
./gradlew build
```

```powershell [Windows PowerShell]
.\gradlew.bat build
```

```cmd [Windows cmd]
gradlew.bat build
```

:::

`build` builds `common`, `fabric`, and `forge`, and runs each module's check tasks. The `check` tasks for both Forge and Fabric include Paper API packaging verification. The first run may need to download Minecraft, mappings, Paper inputs, and other dependencies.

To build a single loader, use its subproject task:

```bash
./gradlew :fabric:build
./gradlew :forge:build
```

On Windows, replace `./gradlew` with `gradlew.bat` in these commands.

## Build Artifacts

Each module's JARs are located in its `build/libs/` directory:

```text
common/build/libs/luminara-common-1.20.1-<version>.jar
fabric/build/libs/luminara-fabric-1.20.1-<version>.jar
forge/build/libs/luminara-forge-1.20.1-<version>.jar
```

For server deployment, place the Fabric or Forge loader JAR in the corresponding server's `mods/` directory. `common` is a build module shared by the loader modules, not a server mod deployed on its own. The build also generates sources and javadoc JARs for development, not server deployment.

CI runs `./gradlew build`, then copies the two loader JARs to the root `build/libs/` directory and generates `SHA256SUMS`. When running `build` locally, the loader artifacts remain in `fabric/build/libs/` and `forge/build/libs/`.

## Project Structure

The repository organizes its source code as a Gradle multi-project build:

| Subproject | Contents                                                                                                  |
| ---------- | --------------------------------------------------------------------------------------------------------- |
| `common`   | Luminara logic, Bukkit/Paper compatibility code, and shared resources used by both Forge and Fabric       |
| `fabric`   | Fabric Loader entry points, Mixins, metadata, and Fabric-specific code                                    |
| `forge`    | Forge entry points, Mixins, metadata, and Forge-specific code                                             |
| `buildSrc` | Multi-project build conventions and tasks for verifying and preparing Paper source and generating patches |

Shared behavior belongs in `common`; loader entry points, Mixins, services, and platform metadata belong in the corresponding `fabric` or `forge` subproject. After changing shared logic, use `./gradlew build` to check both loaders together.

## Paper Source and Patches

`common/src/paper/includes.txt` lists the source files prepared at build time from a pinned version of the Paper dev bundle; patches are stored in `common/src/paper/patches/`. These sources are compiled as part of `common` and shared by the Fabric and Forge modules. The build verifies the SHA-256 hashes of the pinned Paper input files and checks that the final loader JARs contain the expected Paper API classes.

When modifying an included Paper class, record the change as a corresponding unified diff patch. Do not commit files from the generated directory as project source. For example, the patch for `org/bukkit/craftbukkit/v1_20_R1/CraftServer.java` is:

```text
common/src/paper/patches/org/bukkit/craftbukkit/v1_20_R1/CraftServer.java.patch
```

After making changes, run a full build to confirm that the patches apply and both loaders still pass Paper API verification.
