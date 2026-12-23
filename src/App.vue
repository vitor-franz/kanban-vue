<script setup lang="ts">
import AppSidebar from "@/infrastructure/presentation/components/sidebar/AppSidebar.vue";
</script>

<template>
  <div class="app-layout">
    <AppSidebar />
    <div class="app-content">
      <RouterView />
    </div>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
  min-height: 100dvh;
}

.app-content {
  flex: 1;
  min-width: 0;
}

@media (max-width: 767px) {
  .app-layout {
    flex-direction: column;
  }
}
</style>
