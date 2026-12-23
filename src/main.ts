import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@/infrastructure/presentation/styles/colors.css";
import "@/infrastructure/presentation/styles/base.css";

import { createPinia } from "pinia";
import { createApp } from "vue";
import App from "./App.vue";
import { initializeUseCases } from "@/infrastructure/infrastructure";
import { i18n } from "@/infrastructure/presentation/i18n";
import { router } from "@/infrastructure/presentation/router";
import { useLocaleStore } from "@/infrastructure/stores/locale";

initializeUseCases();

const app = createApp(App);

app.use(createPinia());
app.use(i18n);
app.use(router);

const localeStore = useLocaleStore();
localeStore.initLocale();

app.mount("#app");
