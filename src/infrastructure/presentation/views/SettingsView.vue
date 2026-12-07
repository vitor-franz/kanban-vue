<script setup lang="ts">
import { useI18n } from "vue-i18n";

const { t } = useI18n();
</script>

<template>
  <main class="settings-view">
    <h1>{{ t("settings.title") }}</h1>
  </main>
</template>

<style scoped>
.settings-view {
  width: min(100% - 32px, 732px);
  margin: 0 auto;
  padding: 40px 0;
}
</style>
