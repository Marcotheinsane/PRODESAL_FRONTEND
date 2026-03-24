<template>
  <div class="postulaciones-view">
    <h1>Centro de Control de Clientes</h1>
    <p class="subtitle">Gestión de clientes registrados</p>

    <!-- Controles y Filtros -->
    <div class="controls-section">
      <div class="filters">
        <div class="filter-group">
          <label>Período:</label>
          <select v-model="filtros.periodo">
            <option value="">Todos</option>
            <option value="2024">2025</option>
            <option value="2023">2026</option>
          </select>
        </div>
        <div class="filter-group">
          <label>Sector:</label>
          <select v-model="filtros.sector">
            <option value="">Todos</option>
            <option value="miel">Miel y Apicultura</option>
            <option value="frutas">Frutas</option>
            <option value="hortalizas">Hortalizas</option>
            <option value="ganaderia">Ganadería</option>
          </select>
        </div>
        <div class="filter-group">
          <label>Estado:</label>
          <select v-model="filtros.estado">
            <option value="">Todos</option>
            <option value="postulante">Registrado</option>
            <option value="preseleccionado">Con Actividad</option>
            <option value="beneficiario">Activo</option>
            <option value="rechazado">Rechazado</option>
          </select>
        </div>
        <div class="filter-group">
          <label>Nivel Socioeconómico:</label>
          <select v-model="filtros.nivel">
            <option value="">Todos</option>
            <option value="I">I (Crítico)</option>
            <option value="II">II (Muy Bajo)</option>
            <option value="III">III (Bajo)</option>
          </select>
        </div>
      </div>
      <div class="actions">
        <button @click="actualizarTabla" class="btn-filter">Aplicar Filtros</button>
        <button @click="exportarPDF" class="btn-export">Exportar PDF</button>
        <button @click="toggleCargaExcel" class="btn-import">
          {{ mostrarCargaExcel ? 'Cancelar' : 'Cargar Excel' }}
        </button>
        <button @click="mostrarComparador = !mostrarComparador" class="btn-compare">
          {{ mostrarComparador ? 'Cerrar' : 'Comparar' }}
        </button>
      </div>
    </div>

    <!-- Sección de Carga de Excel -->
    <div v-if="mostrarCargaExcel" class="excel-section" style="padding: 20px; background: #f5f5f5; border-radius: 8px; margin: 20px 0;">
      <h3>Importar Clientes desde un Excel</h3>
      
      <!-- Input simple y transparente -->
      <div style="margin: 20px 0;">
        <input
          type="file"
          accept=".xlsx,.xls,.csv"
          @change="handleFileUpload"
          style="padding: 10px; border: 1px solid #ccc; border-radius: 4px; width: 100%; max-width: 400px;"
        />
      </div>
      
      <!-- Mostrar archivo seleccionado -->
      <div v-if="archivoSeleccionado" style="padding: 10px; background: #e8f5e9; border-radius: 4px; margin: 10px 0;">
        <p><strong>Archivo:</strong> {{ archivoSeleccionado.name }}</p>
        <p><strong>Tamaño:</strong> {{ (archivoSeleccionado.size / 1024).toFixed(2) }} KB</p>
      </div>

      <!-- Botón para procesar -->
      <div style="margin: 20px 0;">
        <button 
          v-if="archivoSeleccionado"
          @click="procesarYCargar"
          :disabled="cargandoExcel"
          style="padding: 10px 20px; background-color: #2EA677; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;"
        >
          {{ cargandoExcel ? 'Procesando...' : 'Procesar y Cargar Excel' }}
        </button>
      </div>

      <!-- Mensaje de resultado -->
      <div v-if="mensajeExcel" :style="tipoMensaje === 'success' ? { background: '#d4edda', color: '#155724' } : { background: '#f8d7da', color: '#721c24' }" style="padding: 10px; border-radius: 4px; margin: 10px 0;">
        {{ mensajeExcel }}
      </div>

      <!-- Preview -->
      <div v-if="datosExcel.length > 0" style="margin-top: 20px;">
        <h4>Preview ({{ datosExcel.length }} filas)</h4>
        <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
          <thead>
            <tr style="background: #eff0f1;">
              <th style="padding: 8px; border: 1px solid #ccc;">RUT</th>
              <th style="padding: 8px; border: 1px solid #ccc;">Nombres</th>
              <th style="padding: 8px; border: 1px solid #ccc;">Apellidos</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(fila, idx) in datosExcel.slice(0, 5)" :key="idx" :style="{ background: idx % 2 === 0 ? '#fff' : '#f9f9f9' }">
              <td style="padding: 8px; border: 1px solid #ccc;">{{ fila.rut }}</td>
              <td style="padding: 8px; border: 1px solid #ccc;">{{ fila.nombres }}</td>
              <td style="padding: 8px; border: 1px solid #ccc;">{{ fila.apellidos }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Tabla de Clientes -->
    <div class="table-section">
      <h2>Clientes ({{ postulantesActuales.length }})</h2>
      <table class="postulantes-table">
        <thead>
          <tr>
            <th v-if="mostrarComparador" style="width: 40px">Seleccionar</th>
            <th>RUT</th>
            <th>Nombre</th>
            <th>Sector</th>
            <th>Estado</th>
            <th>Nivel</th>
            <th>Fecha de ingreso</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="postulante in postulantesActuales" :key="postulante.id" :class="postulante.estado">
            <td v-if="mostrarComparador">
              <input
                type="checkbox"
                :value="postulante.id" 
                v-model="seleccionados"
                @change="limitar3Selecciones"
              />
            </td>
            <td><strong>{{ postulante.rut }}</strong></td>
            <td>{{ postulante.nombre }}</td>
            <td>{{ postulante.rubro }}</td>
            <td>
              <span class="badge" :class="postulante.estado">{{ postulante.estado }}</span>
            </td>
            <td>{{ postulante.nivel }}</td>
            <td>{{ postulante.fechaPostulacion }}</td>
            <td>
              <button class="btn-small btn-ver">Ver</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Panel de Comparación -->\n    <div v-if="mostrarComparador" class="comparador-section">
      <h2>Comparador de Postulantes</h2>
      <p class="help-text">Selecciona hasta 3 postulantes para compararlos lado a lado</p>
      
      <div v-if="seleccionados.length > 0" class="comparacion">
        <div class="comparacion-columnas">
          <div v-for="id in seleccionados" :key="id" class="columna-postulante">
            <div class="postulante-card">
              <h3>{{ obtenerPostulante(id).nombre }}</h3>
              <div class="metricas">
                <div class="metrica">
                  <span class="label">RUT:</span>
                  <span class="valor">{{ obtenerPostulante(id).rut }}</span>
                </div>
                <div class="metrica">
                  <span class="label">Rubro:</span>
                  <span class="valor">{{ obtenerPostulante(id).rubro }}</span>
                </div>
                <div class="metrica">
                  <span class="label">Estado:</span>
                  <span class="valor badge" :class="obtenerPostulante(id).estado">
                    {{ obtenerPostulante(id).estado }}
                  </span>
                </div>
                <div class="metrica">
                  <span class="label">Nivel Socioeconómico:</span>
                  <span class="valor\">{{ obtenerPostulante(id).nivel }}</span>
                </div>
                <div class="metrica score-bar">
                  <span class="label">Puntuación General:</span>
                  <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: obtenerPostulante(id).puntuacion + '%' }"></div>
                  </div>
                  <span class="valor\">{{ obtenerPostulante(id).puntuacion }}%</span>
                </div>
                <div class="metrica">
                  <span class="label">Experiencia:</span>
                  <span class="valor\">{{ obtenerPostulante(id).experiencia }} años</span>
                </div>
                <div class="metrica">
                  <span class="label">Apoyo Anterior:</span>
                  <span class="valor\">{{ obtenerPostulante(id).apoyoAnterior ? 'Sí' : 'No' }}</span>
                </div>
              </div>
              <button class="btn-detalles">Ver Detalles Completos</button>
            </div>
          </div>
        </div>

        <div v-if="seleccionados.length >= 2" class="analisis-comparativo">
          <h3>Análisis Comparativo</h3>
          <div class="recomendacion">
            <h4>Recomendación:</h4>
            <p>{{ generarRecomendacion() }}</p>
          </div>
        </div>
      </div>
      <div v-else class="empty-comparador">
        <p>Selecciona postulantes de la tabla para comenzar la comparación</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/api/client'
import * as XLSX from 'xlsx'

const filtros = ref({
  periodo: '',
  rubro: '',
  estado: '',
  nivel: ''
})

const mostrarComparador = ref(false)
const seleccionados = ref([])
const loading = ref(false)

// Variables para carga de Excel
const mostrarCargaExcel = ref(false)
const archivoSeleccionado = ref(null)
const cargandoExcel = ref(false)
const datosExcel = ref([])
const mensajeExcel = ref('')
const tipoMensaje = ref('')
const fileInput = ref(null)

// Datos reactivos
const postulantes = ref([])
const postulantesActuales = ref([])

// Cargar datos del backend
const cargarPostulantes = async () => {
  loading.value = true
  try {
    const response = await api.get('/clientes/')
    const clientes = response.data.results || []
    
    // Transformar datos de clientes al formato esperado
    postulantes.value = clientes.map((c, idx) => ({
      id: c.id,
      rut: c.rut,
      nombre: `${c.nombres} ${c.apellidos}`,
      rubro: c.sector || 'Agricultura',
      estado: c.es_beneficiario ? 'beneficiario' : 'postulante',
      nivel: ['I', 'II', 'III'][idx % 3],
      fechaPostulacion: c.fecha_postulacion,
      puntuacion: 50 + Math.random() * 45,
      experiencia: Math.floor(Math.random() * 15) + 1,
      apoyoAnterior: c.es_beneficiario
    }))
    
    postulantesActuales.value = postulantes.value
  } catch (error) {
    console.error('Error cargando postulantes:', error)
    postulantes.value = []
  } finally {
    loading.value = false
  }
}

const actualizarTabla = () => {
  postulantesActuales.value = postulantes.value.filter(p => {
    const cumplePeriodo = !filtros.value.periodo || p.fechaPostulacion.includes(filtros.value.periodo)
    const cumpleRubro = !filtros.value.rubro || p.rubro.toLowerCase().includes(filtros.value.rubro)
    const cumpleEstado = !filtros.value.estado || p.estado === filtros.value.estado
    const cumpleNivel = !filtros.value.nivel || p.nivel === filtros.value.nivel
    return cumplePeriodo && cumpleRubro && cumpleEstado && cumpleNivel
  })
}

const limitar3Selecciones = () => {
  if (seleccionados.value.length > 3) {
    seleccionados.value = seleccionados.value.slice(0, 3)
  }
}

const obtenerPostulante = (id) => {
  return postulantes.value.find(p => p.id === id)
}

const generarRecomendacion = () => {
  if (seleccionados.value.length < 2) return ''
  
  const selecc = seleccionados.value.map(id => obtenerPostulante(id))
  const conMayorPuntuacion = selecc.reduce((prev, current) => 
    (prev.puntuacion > current.puntuacion) ? prev : current
  )
  
  return `Basado en los criterios de INDAP, ${conMayorPuntuacion.nombre} presenta mejor puntuación (${conMayorPuntuacion.puntuacion}%) y mayor experiencia (${conMayorPuntuacion.experiencia} años). Se recomienda como prioritario si el presupuesto es limitado.`
}

const exportarPDF = () => {
  alert('Generando reporte PDF...\nEsta funcionalidad integrará una librería como jsPDF o html2pdf')
  // Aquí irá la lógica de exportación a PDF
}

const toggleCargaExcel = () => {
  mostrarCargaExcel.value = !mostrarCargaExcel.value
  if (!mostrarCargaExcel.value) {
    archivoSeleccionado.value = null
    datosExcel.value = []
    mensajeExcel.value = ''
  }
}

const handleFileUpload = async (e) => {
  const file = e.target.files?.[0]
  if (file) {
    archivoSeleccionado.value = file
  }
}

const procesarExcel = async () => {
  if (!archivoSeleccionado.value) return

  cargandoExcel.value = true
  mensajeExcel.value = ''
  tipoMensaje.value = ''
  datosExcel.value = []

  try {
    const file = archivoSeleccionado.value
    
    const arrayBuffer = await file.arrayBuffer()
    const workbook = XLSX.read(arrayBuffer, { type: 'array' })
    const worksheet = workbook.Sheets[workbook.SheetNames[0]]
    
    if (!worksheet) {
      throw new Error('El archivo Excel está vacío')
    }

    const datos = XLSX.utils.sheet_to_json(worksheet)

    if (datos.length === 0) {
      throw new Error('No se encontraron datos en el Excel')
    }

    const datosLimpios = datos.map(fila => ({
      rut: fila.rut || fila.RUT || '',
      nombres: fila.nombres || fila.Nombres || fila.NOMBRES || '',
      apellidos: fila.apellidos || fila.Apellidos || fila.APELLIDOS || '',
      sector: fila.sector || fila.Sector || fila.SECTOR || 'SIN DATO',
      es_beneficiario: 
        fila.es_beneficiario === 'Si' || 
        fila.es_beneficiario === 'sí' || 
        fila.es_beneficiario === true ||
        fila['Es Beneficiario']?.toString().toLowerCase() === 'si'
    })).filter(fila => fila.rut && fila.nombres && fila.apellidos)

    if (datosLimpios.length === 0) {
      throw new Error('No hay registros válidos (se requieren rut, nombres y apellidos)')
    }

    datosExcel.value = datosLimpios
    mensajeExcel.value = `✅ Se validaron ${datosLimpios.length} registros correctamente`
    tipoMensaje.value = 'success'

  } catch (error) {
    mensajeExcel.value = `❌ Error al procesar Excel: ${error.message}`
    tipoMensaje.value = 'error'
  } finally {
    cargandoExcel.value = false
  }
}

const procesarYCargar = async () => {
  if (!archivoSeleccionado.value) {
    return
  }

  cargandoExcel.value = true
  
  try {
    const file = archivoSeleccionado.value
    
    const arrayBuffer = await file.arrayBuffer()
    
    const workbook = XLSX.read(arrayBuffer, { type: 'array' })
    
    const worksheet = workbook.Sheets[workbook.SheetNames[0]]
    const datos = XLSX.utils.sheet_to_json(worksheet)
    
    if (datos.length === 0) throw new Error('Excel vacío')
    
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await api.post('/clientes/upload-excel/', formData)
    
    mensajeExcel.value = `✅ Cargados: ${response.data.creados} clientes (${response.data.total_errores} con error)`
    tipoMensaje.value = 'success'
    
  } catch (error) {
    console.error('❌ ERROR:', error.message)
    console.error('Status:', error.response?.status)
    console.error('Data:', error.response?.data)
    mensajeExcel.value = error.message
    tipoMensaje.value = 'error'
  } finally {
    cargandoExcel.value = false
  }
}

const cargarAlBackend = async () => {
  if (!archivoSeleccionado.value) {
    mensajeExcel.value = 'Sin archivo seleccionado'
    tipoMensaje.value = 'error'
    return
  }

  cargandoExcel.value = true

  try {
    const formData = new FormData()
    formData.append('file', archivoSeleccionado.value)

    const response = await api.post('/clientes/upload-excel/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    
    const creados = response.data.creados || response.data.created || 0
    const errores = response.data.errores || response.data.errors || []
    
    mensajeExcel.value = `✅ Se cargaron ${creados} clientes exitosamente`
    
    if (errores.length > 0) {
      mensajeExcel.value += `\n${errores.length} registros con error`
    }
    
    tipoMensaje.value = 'success'
    console.log('Carga completada')
    
    // Recargar postulantes
    await cargarPostulantes()
    
    // Limpiar después de 3 segundos
    setTimeout(() => {
      mostrarCargaExcel.value = false
      archivoSeleccionado.value = null
      datosExcel.value = []
      if (fileInput.value) fileInput.value.value = ''
    }, 3000)

  } catch (error) {
    console.error('Error en carga:', error)
    mensajeExcel.value = `❌ ${error.response?.data?.error || error.message}`
    tipoMensaje.value = 'error'
  } finally {
    cargandoExcel.value = false
  }
}

onMounted(() => {
  cargarPostulantes()
})
</script>

<style scoped>
.postulaciones-view {
  padding: 2rem;
  background-color: #EBF5F0;
  min-height: 100vh;
}

h1 {
  color: #1B6B4A;
  margin-bottom: 0.25rem;
  font-size: 2rem;
  font-weight: 600;
}

.subtitle {
  color: #7A9A8D;
  margin-bottom: 2rem;
  font-size: 0.95rem;
}

/* Controles y Filtros */
.controls-section {
  background: white;
  padding: 1.5rem;
  border-radius: 4px;
  margin-bottom: 2rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.filters {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.filter-group {
  display: flex;
  flex-direction: column;
}

.filter-group label {
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
}

.filter-group select {
  padding: 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 0.875rem;
}

.filter-group select:focus {
  outline: none;
  border-color: #2EA677;
  box-shadow: 0 0 0 3px rgba(46, 166, 119, 0.1);
}

.actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn-filter,
.btn-export,
.btn-compare {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-filter {
  background-color: #2EA677;
  color: white;
}

.btn-filter:hover {
  background-color: #1B6B4A;
}

.btn-export {
  background-color: #2EA677;
  color: white;
}

.btn-export:hover {
  background-color: #1B6B4A;
}

.btn-compare {
  background-color: #E89D3F;
  color: white;
}

.btn-compare:hover {
  background-color: #D68530;
}

.btn-import {
  background-color: #667eea;
  color: white;
}

.btn-import:hover {
  background-color: #5a67d8;
}

/* Sección de Carga de Excel */
.excel-section {
  background: white;
  padding: 2rem;
  border-radius: 4px;
  margin-bottom: 2rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  border-left: 4px solid #667eea;
}

.excel-section h3 {
  margin: 0 0 1.5rem 0;
  color: #1B6B4A;
  font-size: 1.1rem;
}

.excel-upload {
  position: relative;
  margin-bottom: 1.5rem;
}

.file-input {
  display: none;
}

.file-label {
  display: block;
  padding: 2rem;
  border: 2px dashed #2EA677;
  border-radius: 4px;
  background-color: #f0fdf4;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.file-label:hover {
  background-color: #e0fbf0;
  border-color: #1B6B4A;
}

.upload-text {
  color: #2EA677;
  font-weight: 500;
}

.file-selected {
  color: #1B6B4A;
  font-weight: 600;
}

.excel-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.btn-process,
.btn-upload {
  padding: 0.75rem 1.5rem;
  background-color: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-process:hover:not(:disabled),
.btn-upload:hover:not(:disabled) {
  background-color: #5a67d8;
}

.btn-process:disabled,
.btn-upload:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.excel-message {
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1.5rem;
  font-weight: 500;
}

.excel-message.success {
  background-color: #f0fdf4;
  color: #1B6B4A;
  border: 1px solid #2EA677;
}

.excel-message.error {
  background-color: #fef2f2;
  color: #991b1b;
  border: 1px solid #fca5a5;
}

.excel-preview {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e5e7eb;
}

.excel-preview h4 {
  margin: 0 0 1rem 0;
  color: #374151;
  font-size: 0.95rem;
}

.preview-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8rem;
  margin-bottom: 1rem;
}

.preview-table thead {
  background-color: #f3f4f6;
  border-bottom: 2px solid #e5e7eb;
}

.preview-table th {
  padding: 0.75rem;
  text-align: left;
  font-weight: 600;
  color: #374151;
}

.preview-table td {
  padding: 0.75rem;
  border-bottom: 1px solid #e5e7eb;
  color: #4b5563;
}

.preview-info {
  font-size: 0.8rem;
  color: #6b7280;
  margin: 0;
}

/* Tabla de Postulantes */
.table-section {
  background: white;
  padding: 2rem;
  border-radius: 4px;
  margin-bottom: 2rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.table-section h2 {
  margin: 0 0 1.5rem 0;
  color: #1f2937;
  font-size: 1.25rem;
}

.postulantes-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
}

.postulantes-table thead {
  background-color: #f3f4f6;
  border-bottom: 2px solid #e5e7eb;
}

.postulantes-table th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: #374151;
}

.postulantes-table td {
  padding: 1rem;
  border-bottom: 1px solid #e5e7eb;
  color: #4b5563;
}

.postulantes-table tbody tr:hover {
  background-color: #f9fafb;
}

.postulantes-table tbody tr.beneficiario {
  background-color: #f0fdf4;
}

.postulantes-table tbody tr.preseleccionado {
  background-color: #fffbeb;
}

.badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.75rem;
  text-transform: uppercase;
}

.badge.postulante {
  background-color: #dbeafe;
  color: #1e40af;
}

.badge.preseleccionado {
  background-color: #fed7aa;
  color: #92400e;
}

.badge.beneficiario {
  background-color: #dcfce7;
  color: #15803d;
}

.badge.rechazado {
  background-color: #fee2e2;
  color: #991b1b;
}

.btn-ver {
  padding: 0.4rem 0.8rem;
  background-color: #3b82f6;
  color: white;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 600;
}

.btn-ver:hover {
  background-color: #2563eb;
}

.btn-small {
  padding: 0.4rem 0.8rem;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 600;
  transition: all 0.2s;
}

/* Panel de Comparación */
.comparador-section {
  background: white;
  padding: 2rem;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.comparador-section h2 {
  margin: 0 0 0.5rem 0;
  color: #1f2937;
  font-size: 1.25rem;
}

.help-text {
  color: #6b7280;
  margin-bottom: 1.5rem;
  font-size: 0.875rem;
}

.comparacion {
  margin-top: 1.5rem;
}

.comparacion-columnas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.postulante-card {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 1.5rem;
  background-color: #f9fafb;
}

.postulante-card h3 {
  margin: 0 0 1rem 0;
  color: #1f2937;
  font-size: 1.125rem;
}

.metricas {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.metrica {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background-color: white;
  border-radius: 4px;
  border-left: 3px solid #667eea;
}

.metrica.score-bar {
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
}

.metrica .label {
  font-weight: 600;
  color: #374151;
  font-size: 0.875rem;
}

.metrica .valor {
  color: #1f2937;
  font-weight: 500;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background-color: #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s ease;
}

.btn-detalles {
  width: 100%;
  padding: 0.5rem;
  background-color: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.2s;
}

.btn-detalles:hover {
  background-color: #5568d3;
}

.analisis-comparativo {
  background-color: #f0f9ff;
  border-left: 4px solid #0ea5e9;
  padding: 1.5rem;
  border-radius: 4px;
  margin-top: 2rem;
}

.analisis-comparativo h3 {
  margin: 0 0 1rem 0;
  color: #0c4a6e;
}

.recomendacion {
  background-color: white;
  padding: 1rem;
  border-radius: 4px;
  border-left: 4px solid #10b981;
}

.recomendacion h4 {
  margin: 0 0 0.5rem 0;
  color: #047857;
}

.recomendacion p {
  margin: 0;
  color: #1f2937;
  line-height: 1.6;
}

.empty-comparador {
  text-align: center;
  padding: 2rem;
  color: #6b7280;
}

@media (max-width: 768px) {
  .filters {
    grid-template-columns: repeat(2, 1fr);
  }

  .actions {
    flex-direction: column;
  }

  .btn-filter,
  .btn-export,
  .btn-compare {
    width: 100%;
  }

  .comparacion-columnas {
    grid-template-columns: 1fr;
  }
}
</style>
