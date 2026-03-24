<template>
  <div class="flex h-screen w-full">
    <sidebar />
    <div class="flex flex-col flex-1">
      <main class="flex-1 overflow-y-auto bg-gray-50 p-6 lg:p-10">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import Sidebar from '@/components/sidebar.vue'
</script>