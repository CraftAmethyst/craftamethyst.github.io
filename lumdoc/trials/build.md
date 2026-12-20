---
title: stable/Trials 构建与开发
description: 从源码构建 Minecraft 1.20.1 的 Forge 与 Fabric Luminara
---

# stable/Trials 构建与开发

本页介绍 `stable/Trials` 分支的环境要求、Gradle 构建和主要模块。日常部署请从 [GitHub Releases](https://github.com/CraftAmethyst/Luminara/releases) 获取预编译 Mod；源码构建用于开发和验证改动。

## 环境要求

| 项目      | 要求                                                                         |
| --------- | ---------------------------------------------------------------------------- |
| Minecraft | `1.20.1`                                                                     |
| Java      | 64 位 JDK `17`                                                               |
| Gradle    | 使用仓库自带 Gradle Wrapper `8.11`，不需要单独安装 Gradle                    |
| 网络      | 首次构建需访问 Gradle Plugin Portal、Mojang、Forge、Fabric、Paper 等依赖仓库 |

构建前确认 `JAVA_HOME` 指向 JDK 17，并且 `java -version` 显示 Java 17。仓库根目录的 `gradle.properties` 将 Java Toolchain 版本设为 17。

## 获取源码

```bash
git clone --branch stable/Trials https://github.com/CraftAmethyst/Luminara.git
cd Luminara
```

## 构建

在仓库根目录运行完整构建：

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

`build` 会构建 `common`、`fabric` 和 `forge`，并运行各模块的检查任务。Forge 与 Fabric 的 `check` 都包含 Paper API 打包校验。首次执行可能需要下载 Minecraft、映射、Paper 输入和其他依赖。

只构建单个加载器时，可使用对应子项目任务：

```bash
./gradlew :fabric:build
./gradlew :forge:build
```

Windows 请将命令中的 `./gradlew` 替换为 `gradlew.bat`。

## 构建产物

每个模块的 JAR 位于其 `build/libs/` 目录：

```text
common/build/libs/luminara-common-1.20.1-<版本>.jar
fabric/build/libs/luminara-fabric-1.20.1-<版本>.jar
forge/build/libs/luminara-forge-1.20.1-<版本>.jar
```

服务器部署使用 Fabric 或 Forge 的加载器 JAR，放入对应服务端的 `mods/` 目录。`common` 是供加载器模块共享的构建模块，不是单独部署的服务端 Mod。构建还会生成 sources 和 javadoc JAR，它们用于开发，不用于服务器部署。

CI 执行 `./gradlew build`，然后将两个加载器 JAR 复制到根目录 `build/libs/`，并生成 `SHA256SUMS`。本地执行 `build` 时，加载器产物仍位于 `fabric/build/libs/` 和 `forge/build/libs/`。

## 项目结构

仓库以 Gradle 多项目构建组织源码：

| 子项目     | 内容                                                                  |
| ---------- | --------------------------------------------------------------------- |
| `common`   | Forge 与 Fabric 共用的 Luminara 逻辑、Bukkit/Paper 兼容代码和共享资源 |
| `fabric`   | Fabric Loader 入口、Mixin、元数据和 Fabric 专属代码                   |
| `forge`    | Forge 入口、Mixin、元数据和 Forge 专属代码                            |
| `buildSrc` | 多项目构建约定及 Paper 源码校验、准备和补丁生成任务                   |

公共行为放在 `common`；加载器入口、Mixin、服务和平台元数据放在对应的 `fabric` 或 `forge` 子项目。改动公共逻辑后，应通过 `./gradlew build` 一并检查两个加载器。

## Paper 源码与补丁

`common/src/paper/includes.txt` 列出构建时从固定版本 Paper dev bundle 准备的源码，补丁保存在 `common/src/paper/patches/`。这些源码参与 `common` 编译，并由 Fabric 和 Forge 模块共享。构建会校验固定 Paper 输入文件的 SHA-256，并确认最终加载器 JAR 中包含预期 Paper API 类。

修改已纳入清单的 Paper 类时，将变更记录为对应的 unified diff 补丁，不要把生成目录中的文件作为项目源码提交。比如 `org/bukkit/craftbukkit/v1_20_R1/CraftServer.java` 对应：

```text
common/src/paper/patches/org/bukkit/craftbukkit/v1_20_R1/CraftServer.java.patch
```

修改后运行完整构建，确认补丁可以应用且两个加载器仍能通过 Paper API 校验。
