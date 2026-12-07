<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";

/**
 * Props of a header menu link.
 */
interface AppHeaderLinkProps {
  /**
   * The route the link goes to.
   */
  to: RouteLocationRaw;
}

const { to } = defineProps<AppHeaderLinkProps>();
</script>

<template>
  <RouterLink class="header-link" :to="to">
    <slot />
  </RouterLink>
</template>

<style scoped>
.header-link {
  padding: 8px 12px;
  border-radius: 6px;
  color: var(--color-on-primary-muted);
  font-size: 15px;
  white-space: nowrap;
  transition:
    background-color 0.15s,
    color 0.15s;
}

.header-link:hover {
  background: var(--color-on-primary-hover);
  color: var(--color-on-primary);
}

.header-link:focus-visible {
  outline: 2px solid var(--color-on-primary-focus);
  outline-offset: 2px;
}

.header-link[aria-current="page"] {
  background: var(--color-on-primary-active);
  color: var(--color-on-primary);
}

@media (max-width: 480px) {
  .header-link {
    padding: 6px 8px;
    font-size: 14px;
  }
}

@media (max-width: 360px) {
  .header-link {
    padding: 6px;
    font-size: 13px;
  }
}
</style>
