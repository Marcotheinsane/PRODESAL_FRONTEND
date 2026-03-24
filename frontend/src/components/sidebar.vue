<template>
  <aside class="hidden md:flex md:flex-col w-64 h-screen bg-gradient-to-b from-emerald-600 to-emerald-700 text-white shadow-xl">
    <!-- Sidebar Header -->
    <div class="p-8 border-b border-emerald-500 flex flex-col items-center gap-4 text-center">
      <img src="@/assets/logo.png" alt="PRODESAL Logo" class="w-36 h-36 rounded-lg shadow-lg" />
      <div>
        <h1 class="text-2xl font-bold text-white">PRODESAL</h1>
        <p class="text-xs uppercase tracking-widest text-white font-semibold mt-1">Gestión de Asuntos</p>
      </div>
    </div>

    <!-- Navigation Menu -->
    <nav class="flex-1 py-6 px-3 overflow-y-auto">
      <router-link
        to="/dashboard"
        :class="[
          'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 mb-2',
          $route.path === '/dashboard'
            ? 'bg-white/20 text-white font-semibold shadow-inner border-l-4 border-white'
            : 'text-white/80 hover:bg-white/10 hover:text-white border-l-4 border-transparent'
        ]"
      >
        <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9m-9 11l4-4m0 0l4 4m-4-4V3" />
        </svg>
        <span>Dashboard</span>
      </router-link>

      <router-link
        to="/productores"
        :class="[
          'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 mb-2',
          $route.path === '/productores'
            ? 'bg-white/20 text-white font-semibold shadow-inner border-l-4 border-white'
            : 'text-white/80 hover:bg-white/10 hover:text-white border-l-4 border-transparent'
        ]"
      >
        <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM6 20a9 9 0 0118 0v2h2v-2a11 11 0 10-20 0v2h2v-2z" />
        </svg>
        <span>Productores</span>
      </router-link>

      <router-link
        to="/asuntos"
        :class="[
          'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 mb-2',
          $route.path === '/asuntos'
            ? 'bg-white/20 text-white font-semibold shadow-inner border-l-4 border-white'
            : 'text-white/80 hover:bg-white/10 hover:text-white border-l-4 border-transparent'
        ]"
      >
        <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <span>Asuntos</span>
      </router-link>

      <router-link
        to="/ficha-social"
        :class="[
          'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 mb-2',
          $route.path === '/ficha-social'
            ? 'bg-white/20 text-white font-semibold shadow-inner border-l-4 border-white'
            : 'text-white/80 hover:bg-white/10 hover:text-white border-l-4 border-transparent'
        ]"
      >
        <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-6 3h12a2 2 0 002-2V9a2 2 0 00-2-2H3a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        <span>Ficha Social</span>
      </router-link>
    </nav>

    <!-- Footer -->
    <div class="p-6 border-t border-emerald-500 bg-white/5">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
          <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5.581m0 0H9m0 0h-.581m.581 0a1 1 0 11-2 0 1 1 0 012 0z" />
          </svg>
        </div>
        <div>
          <p class="font-semibold text-white text-sm">INDAP</p>
          <p class="text-xs text-white/70">v1.0</p>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
</script>   