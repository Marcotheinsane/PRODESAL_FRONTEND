<template>
  <nav class="bg-white shadow-md border-b border-gray-100 sticky top-0 z-50">
    <div class="h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      <!-- Logo -->
      <router-link to="/dashboard" class="flex items-center gap-3 group hover:opacity-80 transition-opacity">
        <img src="@/assets/logo.png" alt="PRODESAL Logo" class="w-10 h-10 rounded-lg shadow-lg group-hover:shadow-emerald-200 transition-shadow" />
        <div>
          <h1 class="text-lg font-bold text-gray-900">PRODESAL</h1>
          <p class="text-xs text-emerald-600 font-medium">Gestión de Asuntos</p>
        </div>
      </router-link>

      <!-- Nav Links - Desktop -->
      <div class="hidden md:flex items-center gap-1">
        <router-link
          to="/dashboard"
          :class="[
            'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
            $route.path === '/dashboard'
              ? 'bg-emerald-50 text-emerald-700'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
          ]"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9m-9 11l4-4m0 0l4 4m-4-4V3" />
          </svg>
          Dashboard
        </router-link>
        <router-link
          to="/productores"
          :class="[
            'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
            $route.path === '/productores'
              ? 'bg-emerald-50 text-emerald-700'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
          ]"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM6 20a9 9 0 0118 0v2h2v-2a11 11 0 10-20 0v2h2v-2z" />
          </svg>
          Productores
        </router-link>
        <router-link
          to="/asuntos"
          :class="[
            'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
            $route.path === '/asuntos'
              ? 'bg-emerald-50 text-emerald-700'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
          ]"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Asuntos
        </router-link>
      </div>

      <!-- User Menu -->
      <div class="flex items-center gap-3">
        <button
          @click="handleLogout"
          class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Cerrar sesión
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useRouter } from 'vue-router'

defineEmits(['logout'])
const router = useRouter()

const handleLogout = () => {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  router.push('/login')
}
</script>