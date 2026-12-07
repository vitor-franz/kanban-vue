<script setup lang="ts">
import { useI18n } from "vue-i18n";

const { t } = useI18n();
</script>

<template>
  <main class="boards-view">
    <h1>{{ t("boards.title") }}</h1>
  </main>
</template>

<style scoped>
.boards-view {
  width: min(100% - 32px, 1092px);
  margin: 0 auto;
  padding: 40px 0;
}
</style>
