import { createRouter, createWebHistory } from "vue-router";

import BoardsView from "@/infrastructure/presentation/views/BoardsView.vue";

/**
 * The app's router. The home screen loads with the app; every other screen loads on first visit.
 */
export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "boards",
      component: BoardsView,
    },
    {
      path: "/settings",
      name: "settings",
      component: () => {
        return import("@/infrastructure/presentation/views/SettingsView.vue");
      },
    },
  ],
});
