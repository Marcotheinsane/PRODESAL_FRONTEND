<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Main Content with Sidebar -->
    <div class="flex">
      <!-- Sidebar -->
      <Sidebar />

      <!-- Page Content -->
      <main class="flex-1 bg-gradient-to-br from-gray-50 via-white to-gray-50 min-h-screen transition-colors duration-200 p-6 lg:p-10">
        <div class="max-w-7xl mx-auto">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import Sidebar from './Sidebar.vue'
</script>

<style scoped>
main {
  min-height: 100vh;
}
</style>

