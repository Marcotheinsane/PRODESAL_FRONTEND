<template>
  <div class="productor-view">
    <h1>Ficha del Productor</h1>

    <!-- Selector de Productor -->
    <div class="search-section">
      <input
        v-model="searchRut"
        type="text"
        placeholder="Buscar por RUT..."
        class="search-input"
        @keyup.enter="buscarProductor"
      />
      <button @click="buscarProductor" class="btn-search">Buscar</button>
    </div>

    <div v-if="productorActual" class="productor-content">
      <!-- Perfil del Productor -->
      <div class="profile-card">
        <div class="profile-header">
          <div class="profile-avatar">P</div>
          <div class="profile-info">
            <h2>{{ productorActual.nombre }}</h2>
            <p><strong>RUT:</strong> {{ productorActual.rut }}</p>
            <p><strong>Ubicación:</strong> {{ productorActual.ubicacion }}</p>
            <p><strong>Rubro:</strong> {{ productorActual.rubro }}</p>
            <p><strong>Experiencia:</strong> {{ productorActual.experiencia }} años</p>
          </div>
        </div>
      </div>

      <!-- Línea de Tiempo -->
      <div class="timeline-card">
        <h3>Historial de Postulaciones y Beneficios</h3>
        <div class="timeline">
          <div v-for="evento in productorActual.historial" :key="evento.id" class="timeline-item">
            <div class="timeline-marker" :class="evento.tipo"></div>
            <div class="timeline-content">
              <h4>{{ evento.titulo }}</h4>
              <p>{{ evento.descripcion }}</p>
              <span class="timeline-date">{{ evento.fecha }}</span>
              <span v-if="evento.monto" class="timeline-monto">{{ evento.monto }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Estado de Documentación -->
      <div class="documentation-card">
        <h3>Estado de Documentación</h3>
        <div class="documents-grid">
          <div v-for="doc in productorActual.documentos" :key="doc.id" class="document-item">
            <div class="document-checkbox" :class="{ completed: doc.completado }">
              {{ doc.completado ? '✓' : '○' }}
            </div>
            <label>
              <span class="doc-name">{{ doc.nombre }}</span>
              <span v-if="doc.completado" class="doc-date">{{ doc.fecha }}</span>
            </label>
          </div>
        </div>
      </div>

      <!-- Asuntos a los que Asiste -->
      <div class="asuntos-card">
        <h3>📋 Asuntos a los que Asiste</h3>
        <div v-if="asuntosDelCliente.length === 0" class="asuntos-vacio">
          <p>Sin registros de asistencia</p>
        </div>
        <div v-else class="asuntos-list">
          <div v-for="asunto in asuntosDelCliente" :key="asunto.id" class="asunto-item">
            <div class="asunto-header">
              <h4>{{ asunto.nombre }}</h4>
              <span class="asunto-tipo">{{ asunto.tipo }}</span>
            </div>
            <div class="asunto-stats">
              <span class="stat">
                <strong>Instancias:</strong> {{ asunto.instancias }}
              </span>
              <span class="stat">
                <strong>Asistencias:</strong> {{ asunto.asistencias }}
              </span>
              <span class="stat" :class="asunto.tasa_asistencia >= 75 ? 'alta' : 'baja'">
                <strong>Asistencia:</strong> 
                <span class="tasa">{{ asunto.tasa_asistencia }}%</span>
              </span>
            </div>
          </div>
        </div>
        <div v-if="asuntosDelCliente.length > 0" class="asuntos-resumen">
          <p><strong>Total de asuntos:</strong> {{ asuntosDelCliente.length }}</p>
          <p><strong>Total de asistencias:</strong> {{ totalAsistencias }}</p>
          <p><strong>Promedio asistencia:</strong> {{ promedioAsistencia }}%</p>
        </div>
      </div>
    </div>

    <div v-else class="empty-state">
      <p>Busca un productor por RUT para ver su ficha completa</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import api from '@/api/client'

const searchRut = ref('')
const productorActual = ref(null)
const asuntosDelCliente = ref([])
const loading = ref(false)
const totalAsistencias = computed(() => {
  return asuntosDelCliente.value.reduce((suma, a) => suma + a.asistencias, 0)
})
const promedioAsistencia = computed(() => {
  if (asuntosDelCliente.value.length === 0) return 0
  const suma = asuntosDelCliente.value.reduce((total, a) => total + a.tasa_asistencia, 0)
  return Math.round(suma / asuntosDelCliente.value.length)
})

const cargarAsistenciasCliente = async (clienteId) => {
  try {
    const response = await api.get('/asistencias/', {
      params: { cliente: clienteId }
    })
    
    const asistencias = response.data.results || response.data || []
    
    // Agrupar por asunto
    const asuntosMap = new Map()
    
    for (const asistencia of asistencias) {
      const registro = asistencia.registro_asunto
      const asunto = registro.asunto
      const key = asunto.id
      
      if (!asuntosMap.has(key)) {
        asuntosMap.set(key, {
          id: asunto.id,
          nombre: asunto.nombre,
          tipo: asunto.tipo,
          instancias: 0,
          asistencias: 0,
          presentes: 0
        })
      }
      
      const asuntoData = asuntosMap.get(key)
      asuntoData.asistencias++
      if (asistencia.presente) {
        asuntoData.presentes++
      }
      
      // Contar instancias únicas
      asuntosMap.get(key).instancias = new Set()
      asuntosMap.get(key).instancias.add(registro.id)
    }
    
    // Convertir Map a array y calcular tasas
    asuntosDelCliente.value = Array.from(asuntosMap.values()).map(a => ({
      ...a,
      instancias: a.instancias?.size || 1,
      tasa_asistencia: a.asistencias > 0 ? Math.round((a.presentes / a.asistencias) * 100) : 0
    })).sort((a, b) => b.asistencias - a.asistencias)
    
  } catch (error) {
    asuntosDelCliente.value = []
  }
}

const buscarProductor = async () => {
  if (!searchRut.value) {
    productorActual.value = null
    asuntosDelCliente.value = []
    return
  }
  
  loading.value = true
  try {
    const response = await api.get('/clientes/', {
      params: { search: searchRut.value }
    })
    
    const cliente = response.data.results?.[0]
    if (cliente) {
      productorActual.value = {
        id: cliente.id,
        nombre: `${cliente.nombres} ${cliente.apellidos}`,
        rut: cliente.rut,
        ubicacion: cliente.sector || 'Sin especificar',
        rubro: 'Agricultura',
        experiencia: 0,
        es_beneficiario: cliente.es_beneficiario,
        historial: [
          {
            id: 1,
            tipo: cliente.es_beneficiario ? 'cliente_activo' : 'cliente_registrado',
            titulo: cliente.es_beneficiario ? 'Cliente Activo' : 'Cliente Registrado',
            descripcion: `Registro desde: ${cliente.fecha_postulacion}`,
            fecha: cliente.fecha_postulacion
          }
        ],
        documentos: [
          { id: 1, nombre: 'Cédula de Identidad', completado: true },
          { id: 2, nombre: 'Certificado de Patrimonio Agrícola', completado: false },
          { id: 3, nombre: 'Acreditación de Tierras', completado: false }
        ]
      }
      
      // Cargar asistencias del cliente
      await cargarAsistenciasCliente(cliente.id)
    } else {
      productorActual.value = null
      asuntosDelCliente.value = []
    }
  } catch (error) {
    productorActual.value = null
    asuntosDelCliente.value = []
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.productor-view {
  padding: 2rem;
  background-color: #EBF5F0;
  min-height: 100vh;
}

h1 {
  color: #1B6B4A;
  margin-bottom: 1.5rem;
  font-size: 2rem;
  font-weight: 600;
}

.search-section {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.search-input {
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
}

.search-input:focus {
  outline: none;
  border-color: #2EA677;
  box-shadow: 0 0 0 3px rgba(46, 166, 119, 0.1);
}

.btn-search {
  padding: 0.75rem 1.5rem;
  background-color: #2EA677;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.2s;
}

.btn-search:hover {
  background-color: #1B6B4A;
}

.productor-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.profile-card,
.timeline-card,
.documentation-card {
  background: white;
  padding: 2rem;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.timeline-card {
  grid-column: 1 / -1;
}

.profile-header {
  display: flex;
  gap: 2rem;
}

.profile-avatar {
  font-size: 2.5rem;
  width: 90px;
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%);
  border-radius: 4px;
  color: white;
  font-weight: 700;
}

.profile-info h2 {
  margin: 0 0 1rem 0;
  color: #1a237e;
  font-size: 1.25rem;
  font-weight: 600;
}

.profile-info p {
  margin: 0.5rem 0;
  color: #546e7a;
  font-size: 0.95rem;
}

/* Timeline Styles */
.timeline {
  position: relative;
  padding: 2rem 0 0 2rem;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background-color: #e5e7eb;
}

.timeline-item {
  margin-bottom: 2rem;
  position: relative;
}

.timeline-marker {
  position: absolute;
  left: -13px;
  top: 0;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 3px solid white;
  box-shadow: inset 0 0 0 2px #e5e7eb;
}

.timeline-marker.postulacion {
  background-color: #1976d2;
  box-shadow: inset 0 0 0 2px #1976d2;
}

.timeline-marker.preseleccion {
  background-color: #ffa726;
  box-shadow: inset 0 0 0 2px #ffa726;
}

.timeline-marker.cliente-activo {
  background-color: #00a651;
  box-shadow: inset 0 0 0 2px #00a651;
}

.timeline-marker.cliente-registrado {
  background-color: #3b82f6;
  box-shadow: inset 0 0 0 2px #3b82f6;
}

.timeline-content h4 {
  margin: 0 0 0.25rem 0;
  color: #1f2937;
}

.timeline-content p {
  margin: 0.25rem 0;
  color: #6b7280;
}

.timeline-date {
  display: block;
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: #9ca3af;
}

.timeline-monto {
  display: inline-block;
  margin-left: 1rem;
  padding: 0.25rem 0.75rem;
  background-color: #dcfce7;
  color: #15803d;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.875rem;
}

/* Documentation Styles */
.documentation-card h3,
.timeline-card h3 {
  margin: 0 0 1.5rem 0;
  color: #1f2937;
}

.documents-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.document-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background-color: #f9fafb;
  border-radius: 4px;
  border: 1px solid #e5e7eb;
}

.document-checkbox {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border: 2px solid #d1d5db;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: #d1d5db;
}

.document-checkbox.completed {
  background-color: #00a651;
  color: white;
  border-color: #00a651;
}

.doc-name {
  display: block;
  color: #1f2937;
  font-weight: 500;
  margin-bottom: 0.25rem;
}

.doc-date {
  display: block;
  font-size: 0.75rem;
  color: #9ca3af;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 8px;
  color: #6b7280;
}

/* Asuntos Card Styles */
.asuntos-card {
  grid-column: 1 / -1;
}

.asuntos-card h3 {
  margin: 0 0 1.5rem 0;
  color: #1B6B4A;
  font-size: 1.1rem;
  font-weight: 600;
}

.asuntos-vacio {
  text-align: center;
  padding: 2rem;
  color: #999;
  font-style: italic;
}

.asuntos-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.asunto-item {
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 1.5rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  transition: all 0.3s ease;
}

.asunto-item:hover {
  border-color: #2EA677;
  box-shadow: 0 4px 12px rgba(46, 166, 119, 0.15);
  transform: translateY(-2px);
}

.asunto-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1rem;
}

.asunto-header h4 {
  margin: 0;
  color: #1a237e;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.3;
}

.asunto-tipo {
  display: inline-block;
  padding: 0.4rem 0.8rem;
  background: #2EA677;
  color: white;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
  text-transform: capitalize;
}

.asunto-stats {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.stat {
  font-size: 0.9rem;
  color: #555;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat strong {
  color: #1B6B4A;
  font-weight: 600;
}

.tasa {
  display: inline-block;
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  font-weight: 700;
}

.stat.alta .tasa {
  background: #d4edda;
  color: #155724;
}

.stat.baja .tasa {
  background: #f8d7da;
  color: #721c24;
}

.asuntos-resumen {
  padding: 1.5rem;
  background: linear-gradient(135deg, #e8f5f0 0%, #f0faff 100%);
  border-left: 4px solid #2EA677;
  border-radius: 4px;
}

.asuntos-resumen p {
  margin: 0.5rem 0;
  color: #1B6B4A;
  font-weight: 500;
  font-size: 0.95rem;
}

@media (max-width: 768px) {
  .productor-content {
    grid-template-columns: 1fr;
  }

  .timeline-card {
    grid-column: 1;
  }

  .documents-grid {
    grid-template-columns: 1fr;
  }

  .asuntos-list {
    grid-template-columns: 1fr;
  }
}
</style>