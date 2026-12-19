<script setup lang="ts">
defineProps<{
  label: string
  links: { text: string; link: string }[]
}>()
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer-inner">
      <span class="site-footer-name">Luminara</span>
      <nav :aria-label="label">
        <a v-for="item in links" :key="item.link" :href="item.link">{{ item.text }}</a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  padding-inline: var(--luminara-page-gutter);
  border-top: 1px solid var(--vp-c-divider);
}

.site-footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px 24px;
  max-width: var(--luminara-page-width);
  margin: 0 auto;
  padding-block: 20px;
  font-size: 14px;
}

.site-footer-name {
  font-weight: 700;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 24px;
}

a {
  padding-block: 4px;
  color: var(--vp-c-text-2);
}

a:hover {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
