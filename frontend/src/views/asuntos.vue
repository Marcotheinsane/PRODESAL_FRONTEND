<template>
  <div>
    <!-- Page Header -->
    <header class="mb-8 pb-6 border-b border-gray-200">
      <div class="flex justify-between items-start">
        <div class="flex items-center gap-3">
          <div class="p-3 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-700 shadow-lg">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <h1 class="text-4xl font-bold text-gray-900">Asuntos</h1>
            <p class="text-gray-500 text-sm mt-1">Gestión de reuniones, talleres y actividades</p>
          </div>
        </div>
        <button @click="mostrarFormularioNuevo" class="btn btn-primary flex items-center gap-2 shadow-lg hover:shadow-xl transition-shadow">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Nuevo Asunto
        </button>
      </div>
    </header>

    <!-- Messages -->
    <div
      v-if="mensaje.texto"
      :class="[
        'mb-6 p-4 rounded-lg flex justify-between items-center border-l-4',
        mensaje.tipo === 'success'
          ? 'bg-green-50 border-green-500 text-green-700'
          : 'bg-red-50 border-red-500 text-red-700'
      ]"
    >
      <div class="flex items-center gap-2">
        <svg v-if="mensaje.tipo === 'success'" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
        </svg>
        <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
        </svg>
        <span>{{ mensaje.texto }}</span>
      </div>
      <button @click="mensaje.texto = ''" class="text-lg font-bold cursor-pointer hover:opacity-70">×</button>
    </div>

    <!-- Stats -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" aria-label="Estadísticas de asuntos">
        <article class="card border-l-4 border-l-emerald-600">
          <p class="text-gray-600 text-sm font-medium">Asuntos Únicos</p>
          <p class="text-3xl font-bold text-emerald-600 mt-2">{{ asuntos.length }}</p>
        </article>
        <article class="card border-l-4 border-l-blue-600">
          <p class="text-gray-600 text-sm font-medium">Total Instancias</p>
          <p class="text-3xl font-bold text-blue-600 mt-2">{{ totalInstancias }}</p>
        </article>
        <article class="card border-l-4 border-l-green-600">
          <p class="text-gray-600 text-sm font-medium">Asistentes Registrados</p>
          <p class="text-3xl font-bold text-green-600 mt-2">{{ totalAsistentes }}</p>
        </article>
      </section>

      <!-- Asuntos Table -->
      <div class="card overflow-x-auto">
        <div v-if="asuntos.length === 0" class="text-center py-12">
          <p class="text-gray-500 text-lg">No hay asuntos registrados</p>
        </div>

        <table v-else class="w-full">
          <thead>
            <tr class="border-b-2 border-gray-200 bg-gray-50">
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-700">Nombre</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-700">Tipo</th>
              <th class="px-6 py-4 text-center text-sm font-semibold text-gray-700">Instancias</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-gray-700">Última Fecha</th>
              <th class="px-6 py-4 text-right text-sm font-semibold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="asunto in asuntos" :key="asunto.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 font-semibold text-emerald-700">{{ asunto.nombre }}</td>
              <td class="px-6 py-4">
                <span :class="['badge', getTipoBadgeClass(asunto.tipo)]">
                  {{ formatTipo(asunto.tipo) }}
                </span>
              </td>
              <td class="px-6 py-4 text-center text-gray-700">{{ asunto.total_instancias }}</td>
              <td class="px-6 py-4 text-gray-600">{{ getUltimaFecha(asunto) }}</td>
              <td class="px-6 py-4 text-right">
                <div class="flex gap-2 justify-end">
                  <button
                    @click="verHistorial(asunto)"
                    class="px-3 py-2 text-xs font-semibold bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors duration-200 flex items-center gap-1"
                  >
                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 2m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Historial
                  </button>
                  <button
                    @click="verAsistentes(asunto)"
                    class="px-3 py-2 text-xs font-semibold bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors duration-200 flex items-center gap-1"
                  >
                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM6 20a9 9 0 0118 0v2h2v-2a11 11 0 10-20 0v2h2v-2z" />
                    </svg>
                    Asistentes
                  </button>
                  <button
                    @click="editarAsunto(asunto)"
                    class="px-3 py-2 text-xs font-semibold bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 transition-colors duration-200 flex items-center gap-1"
                  >
                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Editar
                  </button>
                  <button
                    @click="eliminarAsunto(asunto)"
                    class="px-3 py-2 text-xs font-semibold bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors duration-200 flex items-center gap-1"
                  >
                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Modal: Nuevo/Editar Asunto -->
      <div
        v-if="mostrarFormulario"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click.self="cerrarFormulario"
      >
        <div class="bg-white rounded-lg max-w-md w-full mx-4 p-8 shadow-lg">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-emerald-700">
              {{ formulario.id ? 'Editar Asunto' : 'Nuevo Asunto' }}
            </h2>
            <button @click="cerrarFormulario" class="text-2xl font-bold text-gray-400 hover:text-gray-600">×</button>
          </div>

          <form @submit.prevent="guardarAsunto" class="space-y-4">
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Nombre *</label>
              <input
                v-model="formulario.nombre"
                type="text"
                class="input"
                placeholder="Nombre del asunto"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Tipo *</label>
              <select v-model="formulario.tipo" class="input">
                <option value="">Seleccionar tipo...</option>
                <option value="reunion">Reunión</option>
                <option value="taller">Taller</option>
                <option value="entrega_semillas">Entrega de Semillas</option>
                <option value="mercado">Mercado Campesino</option>
                <option value="gira">Gira/Visita Técnica</option>
                <option value="charla">Charla/Capacitación</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Descripción</label>
              <textarea
                v-model="formulario.descripcion"
                class="input h-24"
                placeholder="Descripción opcional..."
              ></textarea>
            </div>

            <div class="flex gap-3 pt-4">
              <button type="submit" class="btn btn-primary flex-1" :disabled="cargando">
                {{ cargando ? 'Guardando...' : 'Guardar' }}
              </button>
              <button type="button" @click="cerrarFormulario" class="btn btn-secondary flex-1">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal: Historial -->
      <div
        v-if="mostrarHistorial"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto"
        @click.self="cerrarHistorial"
      >
        <div class="bg-white rounded-lg max-w-2xl w-full mx-4 my-8 p-8 shadow-lg">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-emerald-700">
              {{ historialAsunto?.nombre }} - Historial
            </h2>
            <button @click="cerrarHistorial" class="text-2xl font-bold text-gray-400 hover:text-gray-600">×</button>
          </div>

          <div v-if="!historialAsunto?.registros?.length" class="text-center py-8">
            <p class="text-gray-500">Sin instancias registradas</p>
          </div>

          <div v-else class="space-y-4">
            <div
              v-for="registro in historialAsunto.registros"
              :key="registro.id"
              class="border border-gray-200 rounded-lg"
            >
              <button
                @click="toggleRegistro(registro.id)"
                class="w-full px-4 py-3 flex justify-between items-center bg-gray-50 hover:bg-gray-100 font-semibold"
              >
                <div class="text-left">
                  <p class="text-gray-800">{{ formatFecha(registro.fecha) }}</p>
                  <p class="text-sm text-gray-600">{{ registro.total_asistentes || 0 }} registrados</p>
                </div>
                <span class="text-lg">{{ expandidosState[registro.id] ? '▼' : '▶' }}</span>
              </button>

              <div v-if="expandidosState[registro.id]" class="px-4 py-4 bg-white border-t border-gray-200">
                <div v-if="!asistentesState[registro.id]?.length" class="text-gray-500 text-sm">
                  Cargando asistentes...
                </div>
                <div v-else>
                  <!-- Resumen de totales -->
                  <div class="grid grid-cols-3 gap-3 mb-6 pb-4 border-b border-gray-200">
                    <div class="text-center">
                      <p class="text-lg font-bold text-blue-600">{{ asistentesState[registro.id]?.length || 0 }}</p>
                      <p class="text-xs text-gray-600">Total Registrados</p>
                    </div>
                    <div class="text-center">
                      <p class="text-lg font-bold text-green-600">{{ asistentesState[registro.id]?.filter(a => a.presente).length || 0 }}</p>
                      <p class="text-xs text-gray-600">Presentes</p>
                    </div>
                    <div class="text-center">
                      <p class="text-lg font-bold text-red-600">{{ asistentesState[registro.id]?.filter(a => !a.presente).length || 0 }}</p>
                      <p class="text-xs text-gray-600">Ausentes</p>
                    </div>
                  </div>

                  <!-- Lista de Presentes -->
                  <div v-if="asistentesState[registro.id]?.filter(a => a.presente).length > 0" class="mb-4">
                    <h4 class="text-sm font-semibold text-green-700 mb-2">Presentes ({{ asistentesState[registro.id]?.filter(a => a.presente).length }})</h4>
                    <div class="space-y-2">
                      <div v-for="asistente in asistentesState[registro.id]?.filter(a => a.presente)" :key="asistente.id" class="text-sm">
                        <div class="flex justify-between items-center p-2 bg-green-50 rounded border border-green-200">
                          <span class="text-gray-800">{{ asistente.cliente_nombre }} ({{ asistente.cliente_rut }})</span>
                          <span class="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-700">
                            Presente
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Lista de Ausentes -->
                  <div v-if="asistentesState[registro.id]?.filter(a => !a.presente).length > 0">
                    <h4 class="text-sm font-semibold text-red-700 mb-2">Ausentes ({{ asistentesState[registro.id]?.filter(a => !a.presente).length }})</h4>
                    <div class="space-y-2">
                      <div v-for="asistente in asistentesState[registro.id]?.filter(a => !a.presente)" :key="asistente.id" class="text-sm">
                        <div class="flex justify-between items-center p-2 bg-red-50 rounded border border-red-200">
                          <span class="text-gray-800">{{ asistente.cliente_nombre }} ({{ asistente.cliente_rut }})</span>
                          <span class="px-2 py-1 rounded text-xs font-semibold bg-red-100 text-red-700">
                            Ausente
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button @click="cerrarHistorial" class="mt-6 btn btn-secondary w-full">
            Cerrar
          </button>
        </div>
      </div>

      <!-- Modal: Registrar Asistentes -->
      <div
        v-if="mostrarRegistroAsistentes"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto"
        @click.self="cerrarRegistroAsistentes"
      >
        <div class="bg-white rounded-lg max-w-2xl w-full mx-4 my-8 p-8 shadow-lg">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-emerald-700">
              Registrar Asistentes - {{ asuntoActual?.nombre }}
            </h2>
            <button @click="cerrarRegistroAsistentes" class="text-2xl font-bold text-gray-400 hover:text-gray-600">×</button>
          </div>

          <form @submit.prevent="registrarAsistentes" class="space-y-4">
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Seleccionar Instancia *</label>
              <select v-model="registroAsuntoSeleccionado" class="input">
                <option value="">Elegir instancia...</option>
                <option v-for="registro in asuntoActual?.registros" :key="registro.id" :value="registro.id">
                  {{ formatFecha(registro.fecha) }}
                </option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Buscar Productor</label>
              <input
                v-model="busquedaCliente"
                type="text"
                class="input"
                placeholder="RUT o nombre..."
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Filtrar por Sector</label>
              <select v-model="filtroSector" class="input">
                <option value="">Todos los sectores</option>
                <option v-for="sector in sectoresUnicos" :key="sector" :value="sector">
                  {{ sector }}
                </option>
              </select>
            </div>

            <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <p class="text-sm font-semibold text-gray-700 mb-3">
                Productores disponibles ({{ clientesFiltrados.length }})
              </p>
              <div v-if="clientesFiltrados.length === 0" class="text-gray-500 text-sm text-center py-4">
                Sin productores disponibles
              </div>
              <div v-else class="space-y-2 max-h-60 overflow-y-auto">
                <label v-for="cliente in clientesFiltrados" :key="cliente.id" class="flex items-center gap-3 p-2 hover:bg-white rounded cursor-pointer">
                  <input
                    type="checkbox"
                    :checked="clientesSeleccionados.includes(cliente.id.toString())"
                    @change="toggleClienteSeleccionado(cliente.id.toString(), $event.target.checked)"
                    class="w-4 h-4"
                  />
                  <span class="text-sm">
                    <strong>{{ cliente.nombres }} {{ cliente.apellidos }}</strong>
                    <br>
                    <span class="text-gray-500">{{ cliente.rut }}</span>
                  </span>
                </label>
              </div>
            </div>

            <div class="flex gap-3 pt-4">
              <button type="submit" class="btn btn-primary flex-1" :disabled="cargando">
                {{ cargando ? 'Registrando...' : `Registrar (${clientesSeleccionados.length})` }}
              </button>
              <button type="button" @click="cerrarRegistroAsistentes" class="btn btn-secondary flex-1">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api/client'

const router = useRouter()

// Estado
const asuntos = ref([])
const clientes = ref([])
const cargando = ref(false)
const mensaje = ref({ texto: '', tipo: '' })

// Formulario
const mostrarFormulario = ref(false)
const formulario = ref({
  id: null,
  nombre: '',
  tipo: '',
  descripcion: '',
})

// Historial
const mostrarHistorial = ref(false)
const historialAsunto = ref(null)
const expandidosState = ref({})
const asistentesState = ref({})

// Registro de Asistentes
const mostrarRegistroAsistentes = ref(false)
const asuntoActual = ref(null)
const registroAsuntoSeleccionado = ref('')
const busquedaCliente = ref('')
const filtroSector = ref('')
const clientesSeleccionados = ref([])

// Computed
const totalInstancias = computed(() => {
  return asuntos.value.reduce((sum, a) => sum + (a.total_instancias || 0), 0)
})

const totalAsistentes = computed(() => {
  let total = 0
  asuntos.value.forEach(asunto => {
    if (asunto.registros) {
      total += asunto.registros.reduce((sum, r) => sum + (r.total_asistentes || 0), 0)
    }
  })
  return total
})

const sectoresUnicos = computed(() => {
  return [...new Set(clientes.value.map(c => c.sector).filter(Boolean))]
})

const clientesFiltrados = computed(() => {
  if (!asuntoActual.value?.registros) return []

  return clientes.value.filter(cliente => {
    const matchBusqueda = !busquedaCliente.value ||
      cliente.rut?.toLowerCase().includes(busquedaCliente.value.toLowerCase()) ||
      `${cliente.nombres} ${cliente.apellidos}`.toLowerCase().includes(busquedaCliente.value.toLowerCase())

    const matchSector = !filtroSector.value || cliente.sector === filtroSector.value

    return matchBusqueda && matchSector
  })
})

// Métodos
const formatTipo = (tipo) => {
  const tipos = {
    reunion: 'Reunión',
    taller: 'Taller',
    entrega_semillas: 'Entrega de Semillas',
    mercado: 'Mercado Campesino',
    gira: 'Gira/Visita Técnica',
    charla: 'Charla/Capacitación',
    otro: 'Otro',
  }
  return tipos[tipo] || tipo
}

const getTipoBadgeClass = (tipo) => {
  const classes = {
    reunion: 'bg-blue-100 text-blue-700',
    taller: 'bg-purple-100 text-purple-700',
    entrega_semillas: 'bg-green-100 text-green-700',
    mercado: 'bg-orange-100 text-orange-700',
    gira: 'bg-yellow-100 text-yellow-700',
    charla: 'bg-pink-100 text-pink-700',
    otro: 'bg-gray-100 text-gray-700',
  }
  return classes[tipo] || 'bg-gray-100 text-gray-700'
}

const formatFecha = (fecha) => {
  if (!fecha) return '—'
  const date = new Date(fecha)
  return new Intl.DateTimeFormat('es-CL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

const getUltimaFecha = (asunto) => {
  if (!asunto.registros?.length) return '—'
  const fechas = asunto.registros.map(r => new Date(r.fecha)).sort((a, b) => b - a)
  return formatFecha(fechas[0])
}

const cargarAsuntos = async () => {
  try {
    cargando.value = true
    const response = await api.get('/asuntos/', { params: { limit: 1000 } })
    asuntos.value = response.data.results || response.data
  } catch (error) {
    mostrarMensaje('Error al cargar asuntos', 'error')
    if (error.response?.status === 401) {
      router.push('/login')
    }
  } finally {
    cargando.value = false
  }
}

const cargarClientes = async () => {
  try {
    const response = await api.get('/clientes/', { params: { limit: 1000 } })
    clientes.value = response.data.results || response.data
  } catch (error) {
    console.error('Error al cargar clientes:', error)
  }
}

const guardarAsunto = async () => {
  if (!formulario.value.nombre || !formulario.value.tipo) {
    mostrarMensaje('Nombre y tipo son requeridos', 'error')
    return
  }

  try {
    cargando.value = true
    const payload = {
      nombre: formulario.value.nombre.trim(),
      tipo: formulario.value.tipo,
      descripcion: formulario.value.descripcion?.trim() || '',
    }

    if (formulario.value.id) {
      await api.patch(`/asuntos/${formulario.value.id}/`, payload)
      mostrarMensaje('Asunto actualizado correctamente', 'success')
    } else {
      await api.post('/asuntos/', payload)
      mostrarMensaje('Asunto creado correctamente', 'success')
    }

    cerrarFormulario()
    await cargarAsuntos()
  } catch (error) {
    const errorMsg = error.response?.data?.detail || error.message || 'Error al guardar asunto'
    mostrarMensaje(errorMsg, 'error')
  } finally {
    cargando.value = false
  }
}

const eliminarAsunto = async (asunto) => {
  if (!confirm(`¿Eliminar "${asunto.nombre}"? Esta acción no se puede deshacer.`)) {
    return
  }

  try {
    cargando.value = true
    await api.delete(`/asuntos/${asunto.id}/`)
    mostrarMensaje('Asunto eliminado correctamente', 'success')
    await cargarAsuntos()
  } catch (error) {
    mostrarMensaje('Error al eliminar asunto', 'error')
  } finally {
    cargando.value = false
  }
}

const registrarAsistentes = async () => {
  if (!registroAsuntoSeleccionado.value || clientesSeleccionados.value.length === 0) {
    mostrarMensaje('Selecciona una instancia y al menos un productor', 'error')
    return
  }

  try {
    cargando.value = true
    const asistentes = clientesSeleccionados.value.map(clienteId => ({
      cliente_id: parseInt(clienteId),
      presente: true,
    }))

    const response = await api.post('/asistencias/registrar_asistentes/', {
      registro_asunto_id: parseInt(registroAsuntoSeleccionado.value),
      asistentes: asistentes,
    })

    const resultado = response.data
    mostrarMensaje(
      `✓ Registrado: ${resultado.creados} nuevos, ${resultado.actualizados} actualizados`,
      'success'
    )

    cerrarRegistroAsistentes()
    await cargarAsuntos()
  } catch (error) {
    mostrarMensaje(error.response?.data?.detail || 'Error al registrar asistentes', 'error')
  } finally {
    cargando.value = false
  }
}

const mostrarFormularioNuevo = () => {
  formulario.value = {
    id: null,
    nombre: '',
    tipo: '',
    descripcion: '',
  }
  mostrarFormulario.value = true
}

const editarAsunto = (asunto) => {
  formulario.value = {
    id: asunto.id,
    nombre: asunto.nombre,
    tipo: asunto.tipo,
    descripcion: asunto.descripcion || '',
  }
  mostrarFormulario.value = true
}

const cerrarFormulario = () => {
  mostrarFormulario.value = false
}

const verHistorial = async (asunto) => {
  try {
    const response = await api.get(`/asuntos/${asunto.id}/`)
    historialAsunto.value = response.data

    expandidosState.value = {}
    asistentesState.value = {}

    if (historialAsunto.value.registros?.length) {
      for (const registro of historialAsunto.value.registros) {
        expandidosState.value[registro.id] = false
      }
    }

    mostrarHistorial.value = true
  } catch (error) {
    mostrarMensaje('Error al cargar historial', 'error')
  }
}

const toggleRegistro = async (registroId) => {
  expandidosState.value[registroId] = !expandidosState.value[registroId]

  if (expandidosState.value[registroId] && !asistentesState.value[registroId]?.length) {
    await cargarAsistentesRegistro(registroId)
  }
}

const cargarAsistentesRegistro = async (registroId) => {
  try {
    // Obtener todas las asistencias del asunto actual
    const response = await api.get(`/asistencias/`, {
      params: { limit: 10000 },
    })

    const todasAsistencias = response.data.results || []
    
    // Filtrar solo las asistencias de este registro específico
    const asistencias = todasAsistencias.filter(a => {
      // El registro_asunto puede ser un objeto o un ID
      const registroAsuntoId = a.registro_asunto?.id || a.registro_asunto
      return registroAsuntoId === registroId
    })
    
    asistentesState.value[registroId] = asistencias.map(a => {
      // Buscar el cliente en la lista de clientes cargados
      const clienteId = a.cliente || a.cliente_id
      const clienteData = clientes.value.find(c => c.id === clienteId)
      
      let nombre = 'Sin nombre'
      let rut = 'N/A'
      
      if (clienteData) {
        nombre = clienteData.nombres && clienteData.apellidos
          ? `${clienteData.nombres} ${clienteData.apellidos}`
          : clienteData.nombre || 'Sin nombre'
        rut = clienteData.rut || 'N/A'
      }
      
      return {
        id: a.id,
        cliente_nombre: nombre,
        cliente_rut: rut,
        presente: a.presente === true,
      }
    })
  } catch (error) {
    asistentesState.value[registroId] = []
    console.error('Error al cargar asistentes:', error)
  }
}

const cerrarHistorial = () => {
  mostrarHistorial.value = false
}

const verAsistentes = async (asunto) => {
  try {
    const response = await api.get(`/asuntos/${asunto.id}/`)
    asuntoActual.value = response.data
    registroAsuntoSeleccionado.value = ''
    clientesSeleccionados.value = []
    mostrarRegistroAsistentes.value = true
  } catch (error) {
    mostrarMensaje('Error al cargar asunto', 'error')
  }
}

const toggleClienteSeleccionado = (clienteId, isChecked) => {
  if (isChecked) {
    if (!clientesSeleccionados.value.includes(clienteId)) {
      clientesSeleccionados.value.push(clienteId)
    }
  } else {
    clientesSeleccionados.value = clientesSeleccionados.value.filter(id => id !== clienteId)
  }
}

const cerrarRegistroAsistentes = () => {
  mostrarRegistroAsistentes.value = false
  asuntoActual.value = null
  registroAsuntoSeleccionado.value = ''
  clientesSeleccionados.value = []
  busquedaCliente.value = ''
  filtroSector.value = ''
}

const mostrarMensaje = (texto, tipo) => {
  mensaje.value = { texto, tipo }
  setTimeout(() => {
    mensaje.value.texto = ''
  }, 4000)
}

onMounted(() => {
  cargarAsuntos()
  cargarClientes()
})
</script>
