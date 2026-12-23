<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";

/**
 * Props of a sidebar menu link.
 */
interface AppSidebarLinkProps {
  /**
   * The route the link goes to.
   */
  to: RouteLocationRaw;
}

const { to } = defineProps<AppSidebarLinkProps>();
</script>

<template>
  <RouterLink class="sidebar-link" :to="to">
    <span class="icon" aria-hidden="true">
      <slot name="icon" />
    </span>
    <slot />
  </RouterLink>
</template>

<style scoped>
.sidebar-link {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  padding: 0 10px;
  border-radius: 8px;
  color: var(--color-text-muted);
  font-size: 14px;
  transition:
    background-color 0.15s,
    color 0.15s;
}

.sidebar-link:hover {
  background: var(--color-nav-hover);
  color: var(--color-text);
}

.sidebar-link:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.sidebar-link[aria-current="page"] {
  background: var(--color-nav-active);
  box-shadow: 0 1px 2px var(--color-shadow-hover);
  color: var(--color-text);
  font-weight: 500;
}

.icon {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
}

.sidebar-link[aria-current="page"] .icon {
  color: var(--color-accent);
}
</style>
