<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from "vue";
import { useI18n } from "vue-i18n";

import AppSidebarNav from "./AppSidebarNav.vue";

/**
 * Screens at least this wide show the sidebar; narrower ones show a top bar that opens it as a
 * drawer. Must match the breakpoint in the styles below.
 */
const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

const { t } = useI18n();

/**
 * Tells when the screen becomes wide enough for the fixed sidebar.
 */
const desktopQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);

/**
 * The drawer that holds the menu on narrow screens, a native dialog opened as a modal.
 */
const drawer = useTemplateRef("drawer");

/**
 * Opens the menu drawer.
 */
const openDrawer = () => {
  drawer.value?.showModal();
};

/**
 * Closes the menu drawer.
 */
const closeDrawer = () => {
  drawer.value?.close();
};

/**
 * Closes the drawer when the click lands on the backdrop, outside the drawer's content.
 * @param event - The click on the dialog element.
 */
const closeFromBackdrop = (event: MouseEvent) => {
  if (event.target === drawer.value) {
    closeDrawer();
  }
};

/**
 * Closes the drawer when the screen grows wide enough to show the fixed sidebar.
 * @param event - The change of the desktop media query.
 */
const closeOnDesktop = (event: MediaQueryListEvent) => {
  if (event.matches) {
    closeDrawer();
  }
};

onMounted(() => {
  desktopQuery.addEventListener("change", closeOnDesktop);
});

onBeforeUnmount(() => {
  desktopQuery.removeEventListener("change", closeOnDesktop);
});
</script>

<template>
  <aside class="app-sidebar">
    <AppSidebarNav />
  </aside>

  <div class="mobile-bar">
    <RouterLink
      class="mobile-brand"
      :to="{ name: 'boards' }"
      :aria-label="t('sidebar.homeLink')"
    >
      {{ t("app.name") }}
    </RouterLink>

    <button
      class="icon-button"
      type="button"
      aria-haspopup="dialog"
      :aria-label="t('sidebar.openMenu')"
      @click="openDrawer"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <path d="M4 7h16M4 12h16M4 17h16" />
      </svg>
    </button>
  </div>

  <dialog
    ref="drawer"
    class="drawer"
    :aria-label="t('sidebar.menu')"
    @click="closeFromBackdrop"
  >
    <div class="drawer-content">
      <button
        class="icon-button drawer-close"
        type="button"
        :aria-label="t('sidebar.closeMenu')"
        @click="closeDrawer"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
      <AppSidebarNav @navigate="closeDrawer" />
    </div>
  </dialog>
</template>

<style scoped>
.app-sidebar {
  position: sticky;
  top: 0;
  flex: none;
  width: 248px;
  height: 100vh;
  height: 100dvh;
  overflow-y: auto;
  border-right: 1px solid var(--color-border);
  background: var(--color-sidebar);
}

.mobile-bar {
  display: none;
}

.mobile-brand {
  padding: 4px;
  border-radius: 8px;
  font-family: var(--font-heading);
  font-size: 17px;
  font-weight: 700;
}

.mobile-brand:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.icon-button {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: none;
  color: var(--color-text-muted);
  transition:
    background-color 0.15s,
    color 0.15s;
}

.icon-button:hover {
  background: var(--color-nav-hover);
  color: var(--color-text);
}

.icon-button:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.drawer {
  width: min(300px, 85vw);
  height: 100vh;
  height: 100dvh;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  border-right: 1px solid var(--color-border);
  background: var(--color-sidebar);
  color: var(--color-text);
}

.drawer::backdrop {
  background: var(--color-overlay);
}

.drawer-content {
  position: relative;
  height: 100%;
}

.drawer-close {
  position: absolute;
  top: 12px;
  right: 10px;
}

@media (max-width: 767px) {
  .app-sidebar {
    display: none;
  }

  .mobile-bar {
    position: sticky;
    top: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 56px;
    padding: 0 6px 0 12px;
    border-bottom: 1px solid var(--color-border);
    background: var(--color-sidebar);
  }
}

@media (min-width: 768px) {
  .drawer {
    display: none;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .drawer[open] {
    animation: drawer-slide-in 0.2s ease-out;
  }

  .drawer[open]::backdrop {
    animation: backdrop-fade-in 0.2s ease-out;
  }
}

@keyframes drawer-slide-in {
  from {
    transform: translateX(-100%);
  }
}

@keyframes backdrop-fade-in {
  from {
    opacity: 0;
  }
}
</style>
