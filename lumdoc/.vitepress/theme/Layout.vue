<script setup>
import { computed } from "vue";
import { useData } from "vitepress";
import DefaultTheme from "vitepress/theme";

const DefaultLayout = DefaultTheme.Layout;
const { lang } = useData();
const isEn = computed(() => (lang.value || "").toLowerCase().startsWith("en"));
</script>

<template>
  <DefaultLayout>
    <template #nav-bar-title-after>
      <span class="nav-forked">
        {{ isEn ? "Forked from" : "Fork 自" }} Arclight
      </span>
    </template>
  </DefaultLayout>
</template>
