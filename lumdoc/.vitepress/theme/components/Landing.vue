<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useData, withBase } from "vitepress";

const { lang } = useData();
const isEn = computed(() => (lang.value || "").toLowerCase().startsWith("en"));
const prefix = computed(() => (isEn.value ? "/en" : ""));

const copy = computed(() =>
  isEn.value
    ? {
        lead: "Run mods and plugins on one server.",
        description:
          "A hybrid Minecraft server for 1.20.1 and 1.21.1. Mods and Bukkit plugins run together.",
        download: "Download Luminara",
        readDocs: "Read the docs",
        guideTitle: "Where would you like to start?",
        guideDescription:
          "Pick your Minecraft version, or jump straight into the general docs.",
        guideClose: "Close",
        guideGeneral: "General documentation",
        dirBadge: "mods + plugins",
        howTitle: "Features",
        features: [
          {
            title: "Mods and plugins together",
            body: "Forge, NeoForge, and Fabric mods run alongside Bukkit plugins in one server directory.",
          },
          {
            title: "Partial Paper plugin support",
            body: "Covers a subset of common Paper APIs; Paper-only features are not guaranteed.",
          },
          {
            title: "Ships as a mod",
            body: "Not a standalone launcher. Place it in mods/ and let the Dedicated Server load it.",
          },
        ],
        docsTitle: "Documentation",
        footerNote: "Hybrid Minecraft server",
        socialNav: "Social links",
      }
    : {
        lead: "让模组与插件，运行在同一个服务端。",
        description:
          "面向 Minecraft 1.20.1 与 1.21.1 的混合服务端，模组与 Bukkit 插件同服运行。",
        download: "下载 Luminara",
        readDocs: "阅读文档",
        guideTitle: "想先从哪里读起？",
        guideDescription: "选择你的 Minecraft 版本，或直接查看通用文档。",
        guideClose: "关闭",
        guideGeneral: "通用文档",
        dirBadge: "模组 + 插件",
        howTitle: "特色",
        features: [
          {
            title: "插件和模组同时运行",
            body: "Forge、NeoForge、Fabric 模组与 Bukkit 插件共用一套服务端目录。",
          },
          {
            title: "兼容部分 Paper 插件",
            body: "覆盖部分常用 Paper API，不保证 Paper 专属功能。",
          },
          {
            title: "以 Mod 形式提供",
            body: "不是独立启动器；放入 mods/，由 Dedicated Server 加载。",
          },
        ],
        docsTitle: "文档",
        footerNote: "Minecraft 混合服务端",
        socialNav: "社交链接",
      }
);

const downloadUrl = computed(() =>
  isEn.value
    ? "https://lum-dl.rimecraft.top/en/"
    : "https://lum-dl.rimecraft.top/"
);

const docs = computed(() => [
  {
    label: isEn.value ? "Configuration" : "配置 luminara.yml",
    body: isEn.value
      ? "Optimization, compatibility, and logging."
      : "优化、兼容性、日志等设置。",
    href: withBase(`${prefix.value}/guide/config`),
  },
  {
    label: isEn.value ? "Compatibility & optimization" : "兼容性与优化",
    body: isEn.value
      ? "Support scope and known conflicts."
      : "支持范围与已知冲突。",
    href: withBase(`${prefix.value}/guide/compatibility`),
  },
  {
    label: isEn.value ? "Build & development" : "构建与开发",
    body: isEn.value
      ? "Build from source and contribute."
      : "从源码构建与参与开发。",
    href: withBase(`${prefix.value}/guide/build-development`),
  },
  {
    label: isEn.value ? "FAQ" : "常见问题",
    body: isEn.value
      ? "Startup, plugins, and proxy issues."
      : "启动、插件与代理排查。",
    href: withBase(`${prefix.value}/faq`),
  },
]);

const guideBranches = computed(() => [
  {
    name: "Trials",
    meta: "Minecraft 1.20.1 · Forge 47.x",
    href: withBase(`${prefix.value}/trials/`),
  },
  {
    name: "FeudalKings",
    meta: "Minecraft 1.21.1 · NeoForge / Fabric",
    href: withBase(`${prefix.value}/feudalkings/`),
  },
]);

const guideLinks = computed(() =>
  [docs.value[0], docs.value[1], docs.value[3]].filter(Boolean)
);

const guideOpen = ref(false);
const guideDialog = ref(null);
let guideTrigger = null;
let previousBodyOverflow = "";

function openGuide(event) {
  guideTrigger = event?.currentTarget || document.activeElement;
  guideOpen.value = true;
}

function closeGuide() {
  guideOpen.value = false;
}

function onGuideKeydown(event) {
  if (event.key !== "Tab" || !guideDialog.value) return;

  const focusable = Array.from(
    guideDialog.value.querySelectorAll(
      'a[href], button:not([disabled]):not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (document.activeElement === guideDialog.value) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
    return;
  }
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function onWindowKeydown(event) {
  if (event.key === "Escape" && guideOpen.value) {
    event.preventDefault();
    closeGuide();
  }
}

watch(guideOpen, async (open) => {
  if (typeof document === "undefined") return;
  if (open) {
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    await nextTick();
    guideDialog.value?.focus();
    return;
  }
  document.body.style.overflow = previousBodyOverflow;
  await nextTick();
  guideTrigger?.focus?.();
});

onMounted(() => window.addEventListener("keydown", onWindowKeydown));
onBeforeUnmount(() => {
  window.removeEventListener("keydown", onWindowKeydown);
  if (guideOpen.value && typeof document !== "undefined") {
    document.body.style.overflow = previousBodyOverflow;
  }
});
</script>

<template>
  <main class="lp">
    <section class="lp-hero" aria-labelledby="lp-title">
      <div class="lp-hero-copy">
        <h1 id="lp-title" class="lp-title">Luminara</h1>

        <p class="lp-lead">{{ copy.lead }}</p>
        <p class="lp-description">{{ copy.description }}</p>

        <div class="lp-actions">
          <button
            type="button"
            class="lp-button lp-button--soft"
            aria-haspopup="dialog"
            :aria-expanded="guideOpen"
            @click="openGuide"
          >
            {{ copy.readDocs }}
          </button>
          <a
            class="lp-button"
            :href="downloadUrl"
            target="_blank"
            rel="noreferrer"
          >
            {{ copy.download }}
          </a>
        </div>
      </div>

      <div class="lp-hero-visual" aria-hidden="true">
        <div class="lp-directory">
          <div class="lp-dir-head">
            <span class="lp-dir-label">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linejoin="round"
              >
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
              </svg>
              server/
            </span>
            <span class="lp-dir-badge">{{ copy.dirBadge }}</span>
          </div>
          <div class="lp-tree">
            <div class="lp-tree-line">
              <span class="lp-tree-glyph">├─</span>
              <span class="lp-tree-folder">mods/</span>
            </div>
            <div class="lp-tree-line">
              <span class="lp-tree-glyph">│  ├─</span>
              <span class="lp-tree-file lp-tree-file--product">luminara.jar</span>
            </div>
            <div class="lp-tree-line">
              <span class="lp-tree-glyph">│  └─</span>
              <span class="lp-tree-file">example-mod.jar</span>
            </div>
            <div class="lp-tree-line">
              <span class="lp-tree-glyph">├─</span>
              <span class="lp-tree-folder">plugins/</span>
            </div>
            <div class="lp-tree-line">
              <span class="lp-tree-glyph">│  └─</span>
              <span class="lp-tree-file">example-plugin.jar</span>
            </div>
            <div class="lp-tree-line">
              <span class="lp-tree-glyph">└─</span>
              <span class="lp-tree-file lp-tree-file--product">luminara.yml</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="lp-section" aria-labelledby="lp-how">
      <div class="lp-section-head">
        <h2 id="lp-how" class="lp-section-title">{{ copy.howTitle }}</h2>
      </div>

      <div class="lp-features">
        <article
          v-for="feature in copy.features"
          :key="feature.title"
          class="lp-card lp-feature-card"
        >
          <h3 class="lp-card-title">{{ feature.title }}</h3>
          <p class="lp-card-body">{{ feature.body }}</p>
        </article>
      </div>
    </section>

    <section
      id="docs"
      class="lp-section lp-section--docs"
      aria-labelledby="lp-docs-title"
    >
      <div class="lp-section-head">
        <h2 id="lp-docs-title" class="lp-section-title">
          {{ copy.docsTitle }}
        </h2>
      </div>
      <nav class="lp-doc-grid" :aria-label="copy.docsTitle">
        <a
          v-for="doc in docs"
          :key="doc.href"
          class="lp-doc-card"
          :href="doc.href"
        >
          <span class="lp-doc-title">{{ doc.label }}</span>
          <span class="lp-doc-body">{{ doc.body }}</span>
        </a>
      </nav>
    </section>

    <footer class="lp-footer">
      <div class="lp-footer-brand-group">
        <span class="lp-footer-brand">Luminara</span>
        <span>{{ copy.footerNote }}</span>
      </div>
      <nav class="lp-footer-links" :aria-label="copy.socialNav">
        <a
          href="https://github.com/CraftAmethyst/Luminara"
          target="_blank"
          rel="noreferrer"
          >GitHub</a
        >
        <a
          href="https://discord.gg/xn8KGphcvS"
          target="_blank"
          rel="noreferrer"
          >Discord</a
        >
        <a
          href="https://qm.qq.com/q/5S00vXfQpq"
          target="_blank"
          rel="noreferrer"
          >QQ</a
        >
      </nav>
    </footer>

    <Teleport to="body">
      <Transition name="lp-guide">
        <div
          v-if="guideOpen"
          class="lp-guide-overlay"
          @click.self="closeGuide"
        >
          <div
            ref="guideDialog"
            class="lp-guide"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lp-guide-title"
            aria-describedby="lp-guide-desc"
            tabindex="-1"
            @keydown="onGuideKeydown"
          >
            <button
              type="button"
              class="lp-guide-close"
              :aria-label="copy.guideClose"
              @click="closeGuide"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <h2 id="lp-guide-title" class="lp-guide-title">
              {{ copy.guideTitle }}
            </h2>
            <p id="lp-guide-desc" class="lp-guide-desc">
              {{ copy.guideDescription }}
            </p>

            <div class="lp-guide-branches">
              <a
                v-for="branch in guideBranches"
                :key="branch.name"
                class="lp-guide-branch"
                :href="branch.href"
                @click="closeGuide"
              >
                <span class="lp-guide-branch-name">{{ branch.name }}</span>
                <span class="lp-guide-branch-meta">{{ branch.meta }}</span>
              </a>
            </div>

            <div class="lp-guide-general">
              <span class="lp-guide-label">{{ copy.guideGeneral }}</span>
              <nav class="lp-guide-links" :aria-label="copy.guideGeneral">
                <a
                  v-for="doc in guideLinks"
                  :key="doc.href"
                  class="lp-guide-link"
                  :href="doc.href"
                  @click="closeGuide"
                >
                  <span class="lp-guide-link-title">{{ doc.label }}</span>
                  <span class="lp-guide-link-body">{{ doc.body }}</span>
                </a>
              </nav>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </main>
</template>

<style scoped>
.lp {
  max-width: 70rem;
  margin: 0 auto;
  padding: 0 2rem;
  color: var(--lp-ink);
  font-family: var(--vp-font-family-base);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.lp-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(300px, 0.7fr);
  column-gap: clamp(2rem, 4vw, 3.5rem);
  row-gap: 2rem;
  align-items: center;
  padding: clamp(4rem, 9vw, 7.5rem) 0 clamp(3.5rem, 7vw, 6rem);
}

.lp-title {
  margin: 0;
  font-family:
    "Instrument Serif", "Iowan Old Style", "Palatino Linotype", Palatino,
    Georgia, serif;
  font-size: clamp(3.5rem, 9vw, 6.5rem);
  font-style: normal;
  font-weight: 400;
  line-height: 0.95;
  letter-spacing: 0.02em;
}

.lp-hero-copy {
  grid-column: 1;
  min-width: 0;
}

.lp-lead {
  max-width: 100%;
  margin: 2rem 0 0;
  font-size: clamp(1.55rem, 2.7vw, 2.2rem);
  font-weight: 500;
  line-height: 1.25;
  letter-spacing: -0.02em;
}

.lp-description {
  max-width: 40em;
  margin: 1.1rem 0 0;
  color: var(--lp-muted);
  font-size: 0.9375rem;
  line-height: 1.75;
}

.lp-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  width: fit-content;
  max-width: 100%;
  margin-top: 2rem;
}

.lp-actions .lp-button {
  width: 100%;
}

.lp-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 2.75rem;
  padding: 0 1.4rem;
  border: 1px solid transparent;
  border-radius: 999px;
  background: var(--lp-btn);
  color: var(--lp-btn-ink);
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1;
  text-align: center;
  text-decoration: none;
  white-space: nowrap;
  appearance: none;
  cursor: pointer;
  transition:
    background-color 0.16s ease,
    border-color 0.16s ease,
    color 0.16s ease;
}

.lp-button:hover {
  background: var(--lp-btn-hover);
  color: var(--lp-btn-ink);
}

.lp-button--soft {
  border-color: var(--lp-soft-btn-border);
  background: var(--lp-soft-btn-bg);
  color: var(--lp-soft-btn-ink);
}

.lp-button--soft:hover {
  border-color: var(--lp-soft-btn-border);
  background: var(--lp-soft-btn-hover);
  color: var(--lp-soft-btn-ink);
}

.lp-button:focus-visible {
  outline: 2px solid var(--lp-accent);
  outline-offset: 3px;
}

.lp-hero-visual {
  grid-column: 2;
  align-self: center;
  min-width: 0;
}

.lp-directory {
  width: 100%;
  max-width: 30rem;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 18px;
  background: #0f172a;
  box-shadow: 0 30px 60px -32px rgba(15, 23, 42, 0.5);
}

.dark .lp-directory {
  border-color: #243244;
  background: #101722;
  box-shadow: 0 30px 60px -32px rgba(0, 0, 0, 0.65);
}

.lp-dir-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: #0b1220;
}

.dark .lp-dir-head {
  border-bottom-color: #243244;
  background: #0c131e;
}

.lp-dir-label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #e2e8f0;
  font-family: var(--vp-font-family-mono);
  font-size: 0.8125rem;
}

.lp-dir-label svg {
  color: #8ab9ff;
}

.lp-dir-badge {
  padding: 0.15rem 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  color: #94a3b8;
  font-size: 0.6875rem;
  line-height: 1.5;
  white-space: nowrap;
}

.lp-tree {
  padding: 1.25rem 1.4rem 1.4rem;
  font-family: var(--vp-font-family-mono);
  font-size: 0.8125rem;
  line-height: 1.9;
}

.lp-tree-line {
  display: flex;
  gap: 0.4rem;
  white-space: nowrap;
}

.lp-tree-glyph {
  color: #41516a;
  white-space: pre;
}

.lp-tree-folder {
  color: #f8fafc;
}

.lp-tree-file {
  color: #94a3b8;
}

.lp-tree-file--product {
  color: #8ab9ff;
}

.lp-section {
  padding: 2rem 0 3.5rem;
  border-top: 1px solid var(--lp-line);
  scroll-margin-top: calc(var(--vp-nav-height) + 1.5rem);
}

.lp-section:focus,
.lp-section:focus-visible {
  outline: none;
}

.lp-section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1.25rem;
}

.lp-section-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.lp-features {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.lp-card {
  border: 1px solid var(--lp-line);
  border-radius: 16px;
}

.lp-feature-card {
  padding: 1.5rem;
  background: var(--lp-panel);
}

.lp-card-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.lp-card-body {
  margin: 0.45rem 0 0;
  color: var(--lp-muted);
  font-size: 0.875rem;
  line-height: 1.7;
}

.lp-section--docs {
  padding-bottom: 4rem;
}

.lp-doc-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.lp-doc-card {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 1.25rem 1.375rem 1.4rem;
  border: 1px solid var(--lp-line);
  border-radius: 14px;
  background: var(--lp-panel);
  box-shadow: 0 12px 28px -18px rgba(23, 74, 139, 0.35);
  color: var(--lp-ink);
  text-decoration: none;
  transition:
    background-color 0.16s ease,
    border-color 0.16s ease,
    box-shadow 0.16s ease;
}

.lp-doc-card:hover {
  border-color: var(--lp-line-strong);
  background: var(--lp-panel-hover);
  box-shadow: 0 16px 34px -16px rgba(23, 74, 139, 0.42);
}

.dark .lp-doc-card {
  box-shadow: 0 12px 28px -18px rgba(0, 0, 0, 0.65);
}

.dark .lp-doc-card:hover {
  box-shadow: 0 16px 34px -16px rgba(0, 0, 0, 0.72);
}

.lp-doc-card:focus-visible {
  outline: 2px solid var(--lp-accent);
  outline-offset: 3px;
}

.lp-doc-title {
  color: var(--lp-ink);
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  transition: color 0.16s ease;
}

.lp-doc-card:hover .lp-doc-title {
  color: var(--lp-accent);
}

.lp-doc-body {
  color: var(--lp-muted);
  font-size: 0.8125rem;
  line-height: 1.6;
}

.lp-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
  padding: 1.5rem 0 3rem;
  border-top: 1px solid var(--lp-line);
  color: var(--lp-muted);
  font-size: 0.8125rem;
}

.lp-footer-brand-group {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.lp-footer-brand {
  color: var(--lp-ink);
  font-weight: 600;
}

.lp-footer-links {
  display: flex;
  gap: 1.25rem;
}

.lp-footer-links a {
  color: var(--lp-muted);
  text-decoration: none;
  transition: color 0.16s ease;
}

.lp-footer-links a:hover {
  color: var(--lp-ink);
}

.lp-footer-links a:focus-visible {
  outline: 2px solid var(--lp-accent);
  outline-offset: 4px;
  border-radius: 2px;
}

/* Reading guide dialog ----------------------------------------------------- */

.lp-guide-overlay {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: grid;
  place-items: center;
  padding: 1.5rem;
  background: rgba(8, 19, 33, 0.38);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.dark .lp-guide-overlay {
  background: rgba(1, 6, 13, 0.66);
}

.lp-guide {
  position: relative;
  width: min(100%, 34rem);
  max-height: calc(100vh - 3rem);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 1.75rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  background: var(--vp-c-bg-elv);
  box-shadow: 0 32px 80px -32px rgba(8, 19, 33, 0.45);
}

.dark .lp-guide {
  box-shadow: 0 32px 80px -32px rgba(0, 0, 0, 0.72);
}

.lp-guide:focus {
  outline: none;
}

.lp-guide-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition:
    background-color 0.16s ease,
    border-color 0.16s ease,
    color 0.16s ease;
}

.lp-guide-close:hover {
  border-color: var(--vp-c-divider);
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
}

.lp-guide-close:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.lp-guide-title {
  margin: 0;
  padding-right: 2.5rem;
  color: var(--vp-c-text-1);
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.3;
}

.lp-guide-desc {
  margin: 0.5rem 0 0;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  line-height: 1.6;
}

.lp-guide-branches {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.lp-guide-branch {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
  text-decoration: none;
  transition:
    background-color 0.16s ease,
    border-color 0.16s ease;
}

.lp-guide-branch:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-alt);
}

.lp-guide-branch:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.lp-guide-branch-name {
  color: var(--vp-c-text-1);
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.lp-guide-branch-meta {
  color: var(--vp-c-text-2);
  font-size: 0.75rem;
  line-height: 1.5;
}

.lp-guide-general {
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--vp-c-divider);
}

.lp-guide-label {
  display: block;
  margin-bottom: 0.25rem;
  color: var(--vp-c-text-2);
  font-size: 0.75rem;
  font-weight: 500;
}

.lp-guide-links {
  display: flex;
  flex-direction: column;
}

.lp-guide-link {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.6rem 0;
  text-decoration: none;
}

.lp-guide-link + .lp-guide-link {
  border-top: 1px solid var(--vp-c-divider);
}

.lp-guide-link:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
  border-radius: 6px;
}

.lp-guide-link-title {
  color: var(--vp-c-text-1);
  font-size: 0.875rem;
  font-weight: 500;
  transition: color 0.16s ease;
}

.lp-guide-link:hover .lp-guide-link-title {
  color: var(--vp-c-brand-1);
}

.lp-guide-link-body {
  color: var(--vp-c-text-2);
  font-size: 0.8125rem;
  line-height: 1.5;
}

.lp-guide-enter-active,
.lp-guide-leave-active {
  transition: opacity 0.18s ease;
}

.lp-guide-enter-active .lp-guide,
.lp-guide-leave-active .lp-guide {
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}

.lp-guide-enter-from,
.lp-guide-leave-to {
  opacity: 0;
}

.lp-guide-enter-from .lp-guide,
.lp-guide-leave-to .lp-guide {
  opacity: 0;
  transform: translateY(10px) scale(0.98);
}

@media (max-width: 56rem) {
  .lp-hero {
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
  }

  .lp-hero-copy,
  .lp-hero-visual {
    grid-column: 1;
  }

  .lp-hero-visual {
    align-self: start;
  }

  .lp-directory {
    max-width: 32rem;
  }

  .lp-features {
    gap: 1rem;
  }

  .lp-doc-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 48rem) {
  .lp {
    padding: 0 1.5rem;
  }

  .lp-hero {
    row-gap: 1.75rem;
    padding: 3rem 0 3.25rem;
  }

  .lp-title {
    font-size: clamp(2.75rem, 15vw, 4.5rem);
  }

  .lp-features {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.875rem;
  }

  .lp-footer {
    align-items: flex-start;
    flex-direction: column;
    gap: 1rem;
  }
}

@media (max-width: 30rem) {
  .lp-actions {
    grid-template-columns: minmax(0, 1fr);
    width: 100%;
  }

  .lp-doc-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .lp-guide-overlay {
    padding: 0.75rem;
  }

  .lp-guide {
    max-height: calc(100vh - 1.5rem);
    padding: 1.375rem;
    border-radius: 16px;
  }

  .lp-guide-branches {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .lp-button,
  .lp-doc-card,
  .lp-doc-title,
  .lp-footer-links a,
  .lp-guide-enter-active,
  .lp-guide-leave-active,
  .lp-guide-enter-active .lp-guide,
  .lp-guide-leave-active .lp-guide,
  .lp-guide-close,
  .lp-guide-branch,
  .lp-guide-link-title {
    transition: none;
  }
}
</style>
