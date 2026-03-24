<template>
  <div>
    <!-- Page Header -->
    <header class="mb-8 pb-6 border-b border-gray-200">
      <div class="flex items-center gap-3 mb-2">
        <div class="p-3 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-700 shadow-lg">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM6 20a9 9 0 0118 0v2h2v-2a11 11 0 10-20 0v2h2v-2z" />
          </svg>
        </div>
        <div>
          <h1 class="text-4xl font-bold text-gray-900">Productores</h1>
          <p class="text-gray-500 text-sm mt-1">Análisis de fichas y asistencia a asuntos</p>
        </div>
      </div>
    </header>

    <!-- Filter Section -->
    <section class="card mb-8" aria-label="Filtros de búsqueda">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">Buscar</label>
          <input
            v-model="searchRut"
            type="text"
            placeholder="RUT o nombre..."
            class="input"
            @keyup.enter="filtrarProductores"
            aria-label="Búsqueda por RUT o nombre"
          />
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">Sector</label>
          <select v-model="filtroSector" @change="filtrarProductores" class="input">
            <option value="">Todos los sectores</option>
            <option v-for="sector in sectoresUnicos" :key="sector" :value="sector">
              {{ sector || 'Sin especificar' }}
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">Ordenar por Asistencia</label>
          <select v-model="ordenAsistencia" @change="filtrarProductores" class="input">
            <option value="-">Menor a Mayor (Prioritarios)</option>
            <option value="+">Mayor a Menor (Destacados)</option>
          </select>
        </div>
        <div class="flex items-end">
          <button @click="resetFiltros" class="btn btn-secondary w-full">
            Limpiar Filtros
          </button>
        </div>
      </div>
    </section>

    <!-- Resultados -->
    <div v-if="productoresFiltrados.length === 0" class="card text-center py-16">
      <p class="text-gray-500 text-lg">No hay productores que coincidan con los filtros</p>
    </div>

    <!-- Tabla de Productores -->
    <article v-else class="card overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b-2 border-gray-200 bg-gray-50">
            <th class="px-6 py-4 text-left font-semibold text-gray-700">Productor</th>
            <th class="px-6 py-4 text-left font-semibold text-gray-700">RUT</th>
            <th class="px-6 py-4 text-left font-semibold text-gray-700">Sector</th>
            <th class="px-6 py-4 text-center font-semibold text-gray-700">Asuntos</th>
            <th class="px-6 py-4 text-center font-semibold text-gray-700">Asistencias</th>
            <th class="px-6 py-4 text-center font-semibold text-gray-700">Tasa</th>
            <th class="px-6 py-4 text-right font-semibold text-gray-700">Acción</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr
            v-for="productor in productoresFiltrados"
            :key="productor.id"
            class="hover:bg-gray-50 transition-colors"
          >
            <td class="px-6 py-4 font-semibold text-emerald-700">{{ productor.nombre }}</td>
            <td class="px-6 py-4 text-gray-700">{{ productor.rut }}</td>
            <td class="px-6 py-4 text-gray-700">{{ productor.sector || 'N/A' }}</td>
            <td class="px-6 py-4 text-center text-gray-700">{{ productor.totalAsuntos }}</td>
            <td class="px-6 py-4 text-center text-gray-700">{{ productor.totalAsistencias }}</td>
            <td class="px-6 py-4 text-center">
              <span :class="[
                'font-bold px-3 py-1 rounded text-white inline-block',
                productor.tasa === 0 ? 'bg-red-600' :
                productor.tasa < 50 ? 'bg-red-500' :
                productor.tasa < 75 ? 'bg-yellow-500' :
                'bg-green-600'
              ]">
                {{ productor.tasa }}%
              </span>
            </td>
            <td class="px-6 py-4 text-right">
              <button
                @click="verDetalles(productor)"
                class="px-3 py-2 text-xs font-semibold bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 transition-colors duration-200 flex items-center gap-1 inline-flex"
              >
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Ver Ficha
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </article>

    <!-- Modal: Detalles del Productor -->
    <div
      v-if="mostrarDetalles && productorActual"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto"
      @click.self="cerrarDetalles"
    >
      <div class="bg-white rounded-lg max-w-3xl w-full mx-4 my-8 p-8 shadow-lg">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h2 class="text-3xl font-bold text-emerald-700">{{ productorActual.nombre }}</h2>
            <p class="text-gray-600 mt-1">{{ productorActual.rut }}</p>
          </div>
          <button @click="cerrarDetalles" class="text-2xl font-bold text-gray-400 hover:text-gray-600">×</button>
        </div>

        <!-- Información Básica -->
        <div class="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-200">
          <div>
            <p class="text-sm text-gray-600 font-medium">Sector</p>
            <p class="font-semibold text-gray-800">{{ productorActual.sector || 'N/A' }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600 font-medium">Teléfono</p>
            <p class="font-semibold text-gray-800">{{ productorActual.telefono || 'N/A' }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600 font-medium">Email</p>
            <p class="font-semibold text-gray-800">{{ productorActual.email || 'N/A' }}</p>
          </div>
        </div>

        <!-- Estadísticas -->
        <div class="grid grid-cols-3 gap-4 mb-6">
          <article class="card border-l-4 border-l-blue-600 bg-blue-50">
            <p class="text-gray-700 text-sm font-medium">Asuntos Participados</p>
            <p class="text-3xl font-bold text-blue-600 mt-2">{{ productorActual.totalAsuntos }}</p>
          </article>
          <article class="card border-l-4 border-l-green-600 bg-green-50">
            <p class="text-gray-700 text-sm font-medium">Total Asistencias</p>
            <p class="text-3xl font-bold text-green-600 mt-2">{{ productorActual.totalAsistencias }}</p>
          </article>
          <article class="card border-l-4 border-l-emerald-600 bg-emerald-50">
            <p class="text-gray-700 text-sm font-medium">Tasa Asistencia</p>
            <p class="text-3xl font-bold text-emerald-600 mt-2">{{ productorActual.tasa }}%</p>
          </article>
        </div>

        <!-- Asuntos Detallados -->
        <div v-if="asuntosDelCliente.length > 0" class="mb-6">
          <h3 class="text-lg font-bold text-emerald-700 mb-4">Asuntos a los que Asiste</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <article
              v-for="asunto in asuntosDelCliente"
              :key="asunto.id"
              class="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-all"
            >
              <h4 class="font-semibold text-gray-800 mb-3">{{ asunto.nombre }}</h4>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between">
                  <span class="text-gray-600">Instancias</span>
                  <span class="font-semibold">{{ asunto.instancias }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Asistencias</span>
                  <span class="font-semibold">{{ asunto.asistencias }}</span>
                </div>
                <div class="pt-2 border-t border-gray-200">
                  <div class="flex justify-between items-center mb-2">
                    <span class="text-xs font-medium text-gray-700">Tasa</span>
                    <span :class="['text-xs font-bold', asunto.tasa_asistencia >= 75 ? 'text-green-600' : 'text-red-600']">{{ asunto.tasa_asistencia }}%</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div
                      class="h-2 rounded-full"
                      :style="{
                        width: asunto.tasa_asistencia + '%',
                        backgroundColor: asunto.tasa_asistencia >= 75 ? '#16a34a' : '#dc2626'
                      }"
                    ></div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        <button @click="cerrarDetalles" class="btn btn-secondary w-full mt-6">
          Cerrar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../api/client'

// Variables reactivas
const searchRut = ref('')
const filtroSector = ref('')
const ordenAsistencia = ref('-') // '-' menor a mayor, '+' mayor a menor
const allProductores = ref([])
const productoresFiltrados = ref([])
const productorActual = ref(null)
const asuntosDelCliente = ref([])
const mostrarDetalles = ref(false)

// Computed: sectores únicos ordenados
const sectoresUnicos = computed(() => {
  const sectores = new Set(allProductores.value.map(p => p.sector).filter(Boolean))
  return Array.from(sectores).sort()
})

// Cargar todos los productores y calcular estadísticas de asistencia
const cargarProductores = async () => {
  try {
    const clientesResponse = await api.get('/clientes/', { params: { limit: 10000 } })
    const clientes = clientesResponse.data.results || []

    const asistenciasResponse = await api.get('/asistencias/', { params: { limit: 100000 } })
    const asistencias = asistenciasResponse.data.results || []

    // Agrupar asistencias por cliente
    const asistenciasPorCliente = {}
    asistencias.forEach(asistencia => {
      const clienteId = asistencia.cliente
      if (!asistenciasPorCliente[clienteId]) {
        asistenciasPorCliente[clienteId] = { total: 0, presentes: 0 }
      }
      asistenciasPorCliente[clienteId].total++
      if (asistencia.presente) {
        asistenciasPorCliente[clienteId].presentes++
      }
    })

    // Mapear clientes con estadísticas
    allProductores.value = clientes.map(cliente => {
      const asistenciasCliente = asistenciasPorCliente[cliente.id] || { total: 0, presentes: 0 }
      const nombreCompleto = cliente.nombres && cliente.apellidos
        ? `${cliente.nombres} ${cliente.apellidos}`
        : cliente.nombre || 'Sin nombre'
      
      return {
        ...cliente,
        nombre: nombreCompleto,
        totalAsistencias: asistenciasCliente.presentes,
        totalAsuntos: asistenciasCliente.total,
        tasa: asistenciasCliente.total > 0 
          ? Math.round((asistenciasCliente.presentes / asistenciasCliente.total) * 100)
          : 0
      }
    })

    filtrarProductores()
  } catch (error) {
    console.error('Error al cargar productores:', error)
  }
}

// Aplicar filtros: búsqueda, sector y ordenamiento
const filtrarProductores = () => {
  let filtrados = [...allProductores.value]

  // Filtro por búsqueda (RUT o nombre)
  if (searchRut.value.trim()) {
    const search = searchRut.value.toLowerCase()
    filtrados = filtrados.filter(p => 
      p.rut.toLowerCase().includes(search) || 
      p.nombre.toLowerCase().includes(search)
    )
  }

  // Filtro por sector
  if (filtroSector.value) {
    filtrados = filtrados.filter(p => p.sector === filtroSector.value)
  }

  // Ordenar por asistencia
  if (ordenAsistencia.value === '+') {
    filtrados.sort((a, b) => b.tasa - a.tasa) // Mayor a menor
  } else {
    filtrados.sort((a, b) => a.tasa - b.tasa) // Menor a mayor
  }

  productoresFiltrados.value = filtrados
}

// Limpiar todos los filtros
const resetFiltros = () => {
  searchRut.value = ''
  filtroSector.value = ''
  ordenAsistencia.value = '-'
  filtrarProductores()
}

// Abrir modal con detalles del productor
const verDetalles = async (productor) => {
  productorActual.value = productor
  await cargarAsuntosDelCliente(productor.id)
  mostrarDetalles.value = true
}

// Cerrar modal de detalles
const cerrarDetalles = () => {
  mostrarDetalles.value = false
  productorActual.value = null
}

// Cargar asuntos específicos de un cliente
const cargarAsuntosDelCliente = async (clienteId) => {
  try {
    const asistenciasResponse = await api.get('/asistencias/', {
      params: { cliente: clienteId, limit: 1000 },
    })
    const asistencias = asistenciasResponse.data.results || []

    const registrosResponse = await api.get('/registros-asuntos/', {
      params: { limit: 1000 },
    })
    const registros = registrosResponse.data.results || []

    // Agrupar asistencias por asunto
    const asuntosMap = {}
    asistencias.forEach(asistencia => {
      const asuntoId = asistencia.registro_asunto.asunto.id
      if (!asuntosMap[asuntoId]) {
        asuntosMap[asuntoId] = {
          id: asuntoId,
          nombre: asistencia.registro_asunto.asunto.nombre,
          instancias: 0,
          asistencias: 0,
          presentes: 0,
        }
      }
      asuntosMap[asuntoId].asistencias++
      if (asistencia.presente) {
        asuntosMap[asuntoId].presentes++
      }
    })

    // Contar instancias
    registros.forEach(registro => {
      const asuntoId = registro.asunto.id
      if (asuntosMap[asuntoId]) {
        asuntosMap[asuntoId].instancias++
      }
    })

    // Calcular tasa y ordenar
    asuntosDelCliente.value = Object.values(asuntosMap)
      .map(asunto => ({
        ...asunto,
        tasa_asistencia: asunto.asistencias > 0
          ? Math.round((asunto.presentes / asunto.asistencias) * 100)
          : 0,
      }))
      .sort((a, b) => b.asistencias - a.asistencias)
  } catch (error) {
    console.error('Error al cargar asuntos del cliente:', error)
    asuntosDelCliente.value = []
  }
}

// Inicializar en montaje
onMounted(() => {
  cargarProductores()
})
</script>
