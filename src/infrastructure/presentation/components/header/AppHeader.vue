<script setup lang="ts">
import { useI18n } from "vue-i18n";

import AppHeaderLink from "./AppHeaderLink.vue";

const { t } = useI18n();
</script>

<template>
  <header class="app-header">
    <RouterLink
      class="brand"
      :to="{ name: 'boards' }"
      :aria-label="t('header.homeLink')"
      >{{ t("app.name") }}</RouterLink
    >

    <nav class="main-nav" :aria-label="t('header.navLabel')">
      <AppHeaderLink :to="{ name: 'boards' }">{{
        t("header.boards")
      }}</AppHeaderLink>
      <AppHeaderLink :to="{ name: 'settings' }">{{
        t("header.settings")
      }}</AppHeaderLink>
    </nav>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 54px;
  padding: 0 43px;
  background: var(--color-primary);
  color: var(--color-on-primary);
}

.brand {
  margin-right: auto;
  border-radius: 6px;
  font-size: 19px;
  font-weight: 700;
}

.brand:focus-visible {
  outline: 2px solid var(--color-on-primary-focus);
  outline-offset: 4px;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

@media (max-width: 720px) {
  .app-header {
    padding: 0 16px;
  }
}

@media (max-width: 480px) {
  .app-header {
    gap: 8px;
    padding: 0 12px;
  }

  .brand {
    font-size: 17px;
  }

  .main-nav {
    gap: 0;
  }
}

@media (max-width: 360px) {
  .app-header {
    gap: 4px;
    padding: 0 8px;
  }

  .brand {
    font-size: 16px;
  }
}
</style>
