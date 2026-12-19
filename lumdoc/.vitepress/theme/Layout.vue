<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import type { LuminaraThemeConfig } from '../config'
import SiteFooter from './components/SiteFooter.vue'

const { theme } = useData<LuminaraThemeConfig>()
</script>

<template>
  <DefaultTheme.Layout>
    <template #home-hero-image>
      <img class="hero-brand" :src="withBase('/logo-rounded.png')" alt="Luminara" width="320" height="320" />
    </template>
    <template #layout-bottom>
      <SiteFooter v-if="theme.footerNav" v-bind="theme.footerNav" />
    </template>
  </DefaultTheme.Layout>
</template>
