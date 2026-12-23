<script setup lang="ts">
import { useI18n } from "vue-i18n";

import AppSidebarLink from "./AppSidebarLink.vue";

/**
 * Events of the sidebar's content.
 */
interface AppSidebarNavEmits {
  /**
   * The user followed one of the links, so a drawer holding the menu can close.
   */
  navigate: [];
}

/**
 * Sends the sidebar content's events to the parent.
 */
const emit = defineEmits<AppSidebarNavEmits>();

const { t } = useI18n();

/**
 * Tells the parent that the user followed a link.
 */
const emitNavigate = () => {
  emit("navigate");
};
</script>

<template>
  <div class="sidebar-nav">
    <RouterLink
      class="brand"
      :to="{ name: 'boards' }"
      :aria-label="t('sidebar.homeLink')"
      @click="emitNavigate"
    >
      {{ t("app.name") }}
    </RouterLink>

    <nav class="menu" :aria-label="t('sidebar.navLabel')">
      <ul class="links">
        <li>
          <AppSidebarLink :to="{ name: 'boards' }" @click="emitNavigate">
            <template #icon>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              >
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
            </template>
            {{ t("sidebar.boards") }}
          </AppSidebarLink>
        </li>
      </ul>

      <ul class="links bottom">
        <li>
          <AppSidebarLink :to="{ name: 'settings' }" @click="emitNavigate">
            <template #icon>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              >
                <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12" />
                <circle cx="16" cy="6" r="2" />
                <circle cx="10" cy="12" r="2" />
                <circle cx="18" cy="18" r="2" />
              </svg>
            </template>
            {{ t("sidebar.settings") }}
          </AppSidebarLink>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped>
.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 24px;
  height: 100%;
  padding: 20px 14px;
}

.brand {
  width: max-content;
  padding: 4px 8px;
  border-radius: 8px;
  font-family: var(--font-heading);
  font-size: 18px;
  font-weight: 700;
}

.brand:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.menu {
  display: flex;
  flex: 1;
  flex-direction: column;
}

.links {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.bottom {
  margin-top: auto;
}
</style>
