<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-900 flex items-center justify-center p-4 relative overflow-hidden">
    <!-- Decorative elements -->
    <div class="absolute top-0 -left-40 w-80 h-80 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
    <div class="absolute top-40 -right-40 w-80 h-80 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style="animation-delay: 2s;"></div>
    
    <div class="w-full max-w-md relative z-10">
      <!-- Card -->
      <div class="bg-white rounded-2xl shadow-2xl p-8 backdrop-blur-sm">
        <!-- Header -->
        <div class="text-center mb-8">
          <img src="@/assets/logo.png" alt="PRODESAL Logo" class="w-16 h-16 rounded-xl mx-auto mb-4 shadow-lg" />
          <h1 class="text-3xl font-bold text-gray-900 mb-2">PRODESAL</h1>
          <p class="text-gray-500 text-sm font-medium">Gestión de Asuntos - INDAP</p>
        </div>

        <!-- Form -->
        <form @submit.prevent="login" class="space-y-6">
          <div>
            <label for="username" class="block text-sm font-semibold text-gray-700 mb-2">Usuario</label>
            <div class="relative">
              <svg class="absolute left-3 top-3 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <input
                id="username"
                v-model="form.username"
                type="text"
                placeholder="Ingrese su usuario"
                autocomplete="username"
                required
                class="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition duration-200 bg-gray-50 hover:bg-white"
              />
            </div>
          </div>

          <div>
            <label for="password" class="block text-sm font-semibold text-gray-700 mb-2">Contraseña</label>
            <div class="relative">
              <svg class="absolute left-3 top-3 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <input
                id="password"
                v-model="form.password"
                type="password"
                placeholder="Ingrese su contraseña"
                autocomplete="current-password"
                required
                class="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition duration-200 bg-gray-50 hover:bg-white"
              />
            </div>
          </div>

          <button
            type="submit"
            class="w-full px-4 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-emerald-500/50 transition duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            Ingresar
          </button>
        </form>

        <!-- Messages -->
        <div v-if="error" class="mt-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg flex gap-3">
          <svg class="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
          </svg>
          <p class="text-red-700 text-sm font-medium">{{ error }}</p>
        </div>
        <div v-if="success" class="mt-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg flex gap-3">
          <svg class="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
          <p class="text-green-700 text-sm font-medium">{{ success }}</p>
        </div>
      </div>

      <!-- Footer -->
      <p class="text-center text-emerald-50 text-sm mt-8 font-medium">
        INDAP Municipalidad • v1.0
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/api/client'

const router = useRouter()
const form = ref({ username: '', password: '' })
const error = ref('')
const success = ref('')

const login = async () => {
  error.value = ''
  success.value = ''
  
  // Validación básica
  if (!form.value.username || !form.value.password) {
    error.value = 'Usuario y contraseña son requeridos'
    return
  }

  try {
    const response = await api.post('/token/', {
      username: form.value.username.trim(),
      password: form.value.password
    })
    
    if (response.data.access) {
      localStorage.setItem('access_token', response.data.access)
      if (response.data.refresh) {
        localStorage.setItem('refresh_token', response.data.refresh)
      }
      success.value = '¡Acceso exitoso! Redirigiendo...'
      setTimeout(() => {
        router.push('/')
      }, 1000)
    }
  } catch (err) {
    console.error('Error de login:', err.response?.data)
    
    // Mejorar mensaje de error
    if (err.response?.status === 401) {
      error.value = 'Usuario o contraseña incorrectos'
    } else if (err.response?.data?.detail) {
      error.value = err.response.data.detail
    } else if (err.response?.data?.non_field_errors) {
      error.value = err.response.data.non_field_errors[0]
    } else if (err.message) {
      error.value = `Error: ${err.message}`
    } else {
      error.value = 'Error al conectar con el servidor'
    }
  }
}
</script>