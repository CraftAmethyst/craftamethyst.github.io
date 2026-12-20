<script setup>
import { computed } from "vue";
import { useData } from "vitepress";
import DefaultTheme from "vitepress/theme";

const { lang } = useData();
const isEn = computed(() => (lang.value || "").toLowerCase().startsWith("en"));
</script>

<template>
  <DefaultTheme.Layout>
    <template #nav-bar-title-after>
      <small class="nav-forked">
        {{ isEn ? "Forked from" : "Fork 自" }} Arclight
      </small>
    </template>
  </DefaultTheme.Layout>
</template>
