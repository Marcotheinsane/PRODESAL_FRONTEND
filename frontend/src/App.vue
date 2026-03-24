<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// No mostrar layout en login
const showLayout = computed(() => route.path !== '/login')
</script>

<template>
  <div id="app">
    <router-view />
  </div>
</template>

<style>
#app {
  width: 100%;
  min-height: 100vh;
}
</style>