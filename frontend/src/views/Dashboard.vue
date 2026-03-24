<template>
  <div>
    <!-- Page Header -->
    <header class="mb-8 pb-6 border-b border-gray-200">
      <div class="flex items-center gap-3">
        <div class="p-3 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-700 shadow-lg">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9m-9 11l4-4m0 0l4 4m-4-4V3" />
          </svg>
        </div>
        <div>
          <h1 class="text-4xl font-bold text-gray-900">Dashboard</h1>
          <p class="text-gray-500 text-sm mt-1">Resumen de actividades y participación</p>
        </div>
      </div>
    </header>

    <!-- Stats Grid -->
    <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12" aria-label="Estadísticas principales">
        <!-- Total Clientes -->
        <article class="card border-l-4 border-l-emerald-600">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-gray-600 text-sm font-medium">Clientes Registrados</p>
              <p class="text-3xl font-bold text-emerald-600 mt-2">{{ stats.totalClientes }}</p>
            </div>
          </div>
          <p class="text-xs text-gray-500 mt-4">Total del sistema</p>
        </article>

        <!-- Clientes con Asistencia -->
        <article class="card border-l-4 border-l-green-600 bg-green-50">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-gray-700 text-sm font-medium">Con Asistencia Registrada</p>
              <p class="text-3xl font-bold text-green-600 mt-2">{{ stats.clientesConAsistencia }}</p>
            </div>
          </div>
          <p class="text-xs text-green-700 mt-4">{{ stats.porcentajeCobertura }}% de cobertura</p>
        </article>

        <!-- Asuntos Activos -->
        <article class="card border-l-4 border-l-blue-600 bg-blue-50">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-gray-700 text-sm font-medium">Asuntos Activos</p>
              <p class="text-3xl font-bold text-blue-600 mt-2">{{ stats.totalAsuntos }}</p>
            </div>
          </div>
          <p class="text-xs text-blue-700 mt-4">Instancias programadas</p>
        </article>

        <!-- Total Asistencias -->
        <article class="card border-l-4 border-l-purple-600 bg-purple-50">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-gray-700 text-sm font-medium">Registros de Asistencia</p>
              <p class="text-3xl font-bold text-purple-600 mt-2">{{ stats.totalAsistencias }}</p>
            </div>
          </div>
          <p class="text-xs text-purple-700 mt-4">{{ stats.tasaAsistenciaGlobal }}% presentes</p>
        </article>
      </section>

      <!-- Charts Section -->
      <section class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12" aria-label="Gráficos estadísticos">
        <!-- Asistencia por Tipo de Asunto -->
        <article class="card">
          <h3 class="text-lg font-semibold text-emerald-700 mb-6">Participantes por Tipo</h3>
          <div class="space-y-4">
            <div v-for="(tipo, index) in stats.asuntoPorTipo" :key="index">
              <div class="flex justify-between items-center mb-2">
                <span class="text-sm font-medium text-gray-700">{{ tipo.label }}</span>
                <span class="text-sm font-semibold text-emerald-700">{{ tipo.count }}</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div
                  class="bg-gradient-to-r from-emerald-500 to-emerald-700 h-2 rounded-full transition-all"
                  :style="{ width: (tipo.count / stats.maxAsuntosType) * 100 + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </article>

        <!-- Cobertura por Sector -->
        <article class="card">
          <h3 class="text-lg font-semibold text-emerald-700 mb-6">Cobertura por Sector</h3>
          <div class="space-y-4">
            <div v-for="(sector, index) in stats.clientesPorSector" :key="index">
              <div class="flex justify-between items-center mb-2">
                <span class="text-sm font-medium text-gray-700">{{ sector.label }}</span>
                <span class="text-sm font-semibold text-emerald-700">{{ sector.count }}</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div
                  class="bg-gradient-to-r from-emerald-500 to-emerald-700 h-2 rounded-full transition-all"
                  :style="{ width: (sector.count / stats.maxSector) * 100 + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </article>
      </section>

      <!-- Registrados vs Asistidos -->
      <article class="card mb-12">
        <h3 class="text-lg font-semibold text-emerald-700 mb-6">Registrados vs Asistidos por Asunto</h3>
        <div v-if="stats.registradosVsAsistidos.length === 0" class="text-center py-8 text-gray-500">
          <p>Sin datos disponibles</p>
        </div>
        <div v-else class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-gray-200 bg-gray-50">
                <th class="text-left px-4 py-3 font-semibold text-gray-700">Asunto</th>
                <th class="text-center px-4 py-3 font-semibold text-gray-700">Registrados</th>
                <th class="text-center px-4 py-3 font-semibold text-gray-700">Asistieron</th>
                <th class="text-center px-4 py-3 font-semibold text-gray-700">No Asistieron</th>
                <th class="text-center px-4 py-3 font-semibold text-gray-700">Tasa Asistencia</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="registro in stats.registradosVsAsistidos" :key="registro.id" class="border-b border-gray-200 hover:bg-gray-50">
                <td class="px-4 py-3 font-medium text-gray-800">{{ registro.nombre }}</td>
                <td class="px-4 py-3 text-center text-blue-600 font-semibold">{{ registro.registrados }}</td>
                <td class="px-4 py-3 text-center text-green-600 font-semibold">{{ registro.asistieron }}</td>
                <td class="px-4 py-3 text-center text-red-600 font-semibold">{{ registro.noAsistieron }}</td>
                <td class="px-4 py-3 text-center">
                  <div class="flex items-center justify-center gap-2">
                    <div class="w-16 bg-gray-200 rounded-full h-2">
                      <div class="h-2 rounded-full bg-emerald-600" :style="{ width: registro.tasaAsistencia + '%' }"></div>
                    </div>
                    <span class="font-semibold text-gray-800">{{ registro.tasaAsistencia }}%</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <!-- Recent Activity -->
      <article class="card">
        <h3 class="text-lg font-semibold text-emerald-700 mb-6">Asuntos Recientes</h3>
        <div class="space-y-4">
          <div v-for="asunto in stats.asuntosRecientes" :key="asunto.id" class="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div class="flex-1">
              <h4 class="font-semibold text-gray-800">{{ asunto.nombre }}</h4>
              <div class="flex gap-2 mt-2">
                <span :class="[
                  'badge text-xs',
                  getTipoBadgeClass(asunto.tipo)
                ]">
                  {{ asunto.tipo }}
                </span>
              </div>
            </div>
            <div class="text-right">
              <p class="text-sm font-semibold text-gray-700">{{ asunto.total_asistencias }} asistencias</p>
              <p class="text-xs text-gray-500">{{ asunto.instancias_count }} instancias</p>
            </div>
          </div>
        </div>
      </article>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import api from '../api/client'

const stats = ref({
  totalClientes: 0,
  clientesConAsistencia: 0,
  porcentajeCobertura: 0,
  totalAsuntos: 0,
  totalAsistencias: 0,
  tasaAsistenciaGlobal: 0,
  asuntoPorTipo: [],
  clientesPorSector: [],
  asuntosRecientes: [],
  maxAsuntosType: 0,
  maxSector: 0,
  registradosVsAsistidos: [],
})

onMounted(async () => {
  try {
    await Promise.all([
      cargarClientes(),
      cargarAsuntos(),
      cargarAsistencias(),
    ])
    await cargarRegistradosVsAsistidos()
    calcularEstadisticas()
  } catch (error) {
    console.error('Error al cargar datos del dashboard:', error)
  }
})

const cargarClientes = async () => {
  const response = await api.get('/clientes/', { params: { limit: 1000 } })
  const clientes = response.data.results || []
  stats.value.totalClientes = response.data.count || clientes.length

  // Agrupar por sector
  const porSector = {}
  clientes.forEach(cliente => {
    const sector = cliente.sector || 'Sin especificar'
    porSector[sector] = (porSector[sector] || 0) + 1
  })

  stats.value.clientesPorSector = Object.entries(porSector)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)

  stats.value.maxSector = Math.max(...stats.value.clientesPorSector.map(s => s.count))
}

const cargarAsuntos = async () => {
  const response = await api.get('/asuntos/', { params: { limit: 1000 } })
  const asuntos = response.data.results || []
  stats.value.totalAsuntos = response.data.count || asuntos.length

  // Agrupar por tipo
  const porTipo = {}
  asuntos.forEach(asunto => {
    const tipo = asunto.tipo || 'Otro'
    porTipo[tipo] = (porTipo[tipo] || 0) + 1
  })

  stats.value.asuntoPorTipo = Object.entries(porTipo)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)

  stats.value.maxAsuntosType = Math.max(...stats.value.asuntoPorTipo.map(t => t.count))

  // Asuntos recientes
  stats.value.asuntosRecientes = asuntos
    .slice(0, 5)
    .map(a => ({
      ...a,
      total_asistencias: a.asistencias_count || 0,
      instancias_count: a.instancias_count || 0,
    }))
}

const cargarAsistencias = async () => {
  const response = await api.get('/asistencias/', { params: { limit: 10000 } })
  const asistencias = response.data.results || []
  stats.value.totalAsistencias = response.data.count || asistencias.length

  // Calcular cobertura
  const clientesUnicos = new Set(asistencias.map(a => a.cliente))
  stats.value.clientesConAsistencia = clientesUnicos.size

  if (stats.value.totalClientes > 0) {
    stats.value.porcentajeCobertura = Math.round(
      (stats.value.clientesConAsistencia / stats.value.totalClientes) * 100
    )
  }

  // Calcular tasa de asistencia global
  const presentes = asistencias.filter(a => a.presente).length
  stats.value.tasaAsistenciaGlobal = Math.round(
    (presentes / asistencias.length) * 100
  )
}

const calcularEstadisticas = () => {
  if (stats.value.asuntoPorTipo.length === 0) {
    stats.value.maxAsuntosType = 1
  }
  if (stats.value.clientesPorSector.length === 0) {
    stats.value.maxSector = 1
  }
}

const cargarRegistradosVsAsistidos = async () => {
  try {
    const asuntosResponse = await api.get('/asuntos/', { params: { limit: 10000 } })
    const asuntos = asuntosResponse.data.results || []

    const registrosResponse = await api.get('/registros-asuntos/', { params: { limit: 100000 } })
    const registros = registrosResponse.data.results || []

    const asistenciasResponse = await api.get('/asistencias/', { params: { limit: 100000 } })
    const asistencias = asistenciasResponse.data.results || []

    // Agrupar registros y asistencias por asunto
    const datosAsunto = {}
    
    // Contar registrados
    registros.forEach(registro => {
      const asuntoId = registro.asunto.id
      if (!datosAsunto[asuntoId]) {
        datosAsunto[asuntoId] = {
          id: registro.asunto.id,
          nombre: registro.asunto.nombre,
          registrados: 0,
          asistieron: 0,
          noAsistieron: 0,
        }
      }
      datosAsunto[asuntoId].registrados++
    })

    // Contar asistencias
    asistencias.forEach(asistencia => {
      const asuntoId = asistencia.registro_asunto.asunto.id
      if (datosAsunto[asuntoId]) {
        if (asistencia.presente) {
          datosAsunto[asuntoId].asistieron++
        } else {
          datosAsunto[asuntoId].noAsistieron++
        }
      }
    })

    // Calcular tasa de asistencia y ordenar
    stats.value.registradosVsAsistidos = Object.values(datosAsunto)
      .map(registro => ({
        ...registro,
        tasaAsistencia: registro.registrados > 0
          ? Math.round((registro.asistieron / registro.registrados) * 100)
          : 0
      }))
      .sort((a, b) => a.tasaAsistencia - b.tasaAsistencia)
      .slice(0, 15)
  } catch (error) {
    console.error('Error al cargar registrados vs asistidos:', error)
  }
}

const getTipoBadgeClass = (tipo) => {
  const tipoMap = {
    'reunion': 'bg-blue-100 text-blue-700',
    'taller': 'bg-purple-100 text-purple-700',
    'entrega_semillas': 'bg-green-100 text-green-700',
    'mercado': 'bg-orange-100 text-orange-700',
    'gira': 'bg-yellow-100 text-yellow-700',
    'charla': 'bg-pink-100 text-pink-700',
    'otro': 'bg-gray-100 text-gray-700',
  }
  return tipoMap[tipo] || 'bg-gray-100 text-gray-700'
}
</script>
