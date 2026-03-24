<template>
  <div class="dashboard-view">
    <div class="header-section">
      <h1>HOME</h1>
      <p class="subtitle">Visualización de indicadores y desempeño del programa</p>
    </div>

    <!-- Tarjetas de Resumen -->
    <div class="cards-container">
      <card title="Clientes Registrados" :value="resumenes.postulantes" />
      <card title="Clientes Inscritos en Asuntos" :value="resumenes.beneficiarios" />
      <card title="Presupuesto Ejecutado" :value="resumenes.presupuesto" />
      <card title="Monto Promedio" :value="resumenes.promedio" />
    </div>

    <!-- Gráfico de Embudo (Funnel) -->
    <div class="charts-container">
      <div class="chart-card">
        <div class="chart-header">
          <h2>Distribución de Clientes por Actividad</h2>
          <p>Clientes registrados vs clientes con asistencia registrada</p>
        </div>
        <div class="funnel-chart">
          <div class="funnel-bar" :style="{ width: '100%' }" data-label="Clientes Registrados">
            <span class="label">Clientes Registrados</span>
            <span class="value">{{ funnelData.postulantes }}</span>
          </div>
          <div class="funnel-bar" :style="{ width: '65%' }" data-label="Pre-seleccionados">
            <span class="label">Pre-seleccionados</span>
            <span class="value">{{ funnelData.preseleccionados }}</span>
          </div>
          <div class="funnel-bar" :style="{ width: '40%' }" data-label="Con Asistencia">
            <span class="label">Clientes con Asistencia</span>
            <span class="value">{{ funnelData.beneficiarios }}</span>
          </div>
        </div>
      </div>

      <!-- Mapa de Calor (Heatmap) -->
      <div class="chart-card">
        <div class="chart-header">
          <h2>Cobertura por Comuna</h2>
          <p>Clientes por sector geográfico</p>
        </div>
        <div class="heatmap-grid">
          <div
            v-for="(comuna, index) in comunas"
            :key="index"
            class="heatmap-cell"
            :style="{ backgroundColor: getHeatmapColor(comuna.cobertura) }"
            :title="`${comuna.nombre}: ${comuna.cobertura}%`"
          >
            <span class="heatmap-label">{{ comuna.nombre }}</span>
            <span class="heatmap-value">{{ comuna.cobertura }}%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import Card from '@/components/card.vue'
import api from '@/api/client'

const router = useRouter()

const resumenes = ref({
  postulantes: '385',
  beneficiarios: '142',
  presupuesto: '78%',
  promedio: '$2.5M'
})

const funnelData = ref({
  postulantes: 385,
  preseleccionados: 250,
  beneficiarios: 142
})

const comunas = ref([
  { nombre: 'AGUAS DEL OBISPO', cobertura: 75 },
  { nombre: 'ANTILHUE', cobertura: 62 },
  { nombre: 'ARIQUE', cobertura: 48 },
  { nombre: 'BONIFACIO', cobertura: 85 },
  { nombre: 'CABOBLANCO', cobertura: 55 },
  { nombre: 'CALLE CALLE', cobertura: 72 },
  { nombre: 'CAMAN', cobertura: 65 },
  { nombre: 'CAMINO VIEJO L UNION', cobertura: 38 },
  { nombre: 'CASABLANCA', cobertura: 92 },
  { nombre: 'CATRIPULLI', cobertura: 58 },
  { nombre: 'CAYUMAPU', cobertura: 45 },
  { nombre: 'CHANCOYAN', cobertura: 68 },
  { nombre: 'CHINCUIN', cobertura: 78 },
  { nombre: 'COSTA', cobertura: 52 },
  { nombre: 'CUIDIPAY', cobertura: 41 },
  { nombre: 'CURIÑANCO', cobertura: 88 },
  { nombre: 'CUESTA DE SOTO', cobertura: 35 },
  { nombre: 'CUTIPAY', cobertura: 61 },
  { nombre: 'EL ARENAL', cobertura: 74 },
  { nombre: 'EL POTRERO', cobertura: 49 },
  { nombre: 'EL TAMBILLO', cobertura: 82 },
  { nombre: 'HUELLELHUE', cobertura: 66 },
  { nombre: 'LA MISION', cobertura: 95 },
  { nombre: 'LAS GAVIOTAS', cobertura: 58 },
  { nombre: 'LOMAS DEL SOL', cobertura: 71 },
  { nombre: 'LONCOYEN', cobertura: 47 },
  { nombre: 'LOS GUINDOS', cobertura: 84 },
  { nombre: 'LOS MOLINOS', cobertura: 62 },
  { nombre: 'LOS PELLINES', cobertura: 55 },
  { nombre: 'MOLCO', cobertura: 39 },
  { nombre: 'NO', cobertura: 28 },
  { nombre: 'PILOLCURA', cobertura: 73 },
  { nombre: 'PISHUINCO', cobertura: 64 },
  { nombre: 'PITRACO', cobertura: 51 },
  { nombre: 'PUNUCAPA', cobertura: 46 },
  { nombre: 'QUITAQUI', cobertura: 79 },
  { nombre: 'RINCON DE LA PIEDRA', cobertura: 57 },
  { nombre: 'SAN IGNACIO', cobertura: 89 },
  { nombre: 'STA BARBARA', cobertura: 67 },
  { nombre: 'STA TERESA', cobertura: 53 },
  { nombre: 'STO DOMINGOI', cobertura: 42 }
])

const getHeatmapColor = (coverage) => {
  if (coverage >= 80) return '#00a651'
  if (coverage >= 60) return '#7cc576'
  if (coverage >= 40) return '#ffc107'
  if (coverage >= 20) return '#ff9800'
  return '#f44336'
}

onMounted(async () => {
  try {
    // Verificar que hay token antes de hacer la request
    const hasToken = localStorage.getItem('access_token')
    if (!hasToken) {
      router.push('/login')
      return
    }

    // Obtener lista de clientes
    const clientesResp = await api.get('/clientes/')
    const clientes = clientesResp.data.results || []
    
    // Calcular estadísticas
    const totalClientos = clientes.length
    const beneficiarios = clientes.filter(c => c.es_beneficiario).length
    
    // Actualizar tarjetas de resumen
    resumenes.value = {
      postulantes: totalClientos.toString(),
      beneficiarios: beneficiarios.toString(),
      presupuesto: '78%',
      promedio: '$2.5M'
    }
    
    // Calcular datos del funnel (estimados basados en beneficiarios)
    const preseleccionados = Math.floor(totalClientos * 0.65)
    funnelData.value = {
      postulantes: totalClientos,
      preseleccionados: preseleccionados,
      beneficiarios: beneficiarios
    }
    
    // Calcular cobertura por sector (solo beneficiarios)
    const beneficiariosPorSector = {}
    const totalPorSector = {}
    
    clientes.forEach(c => {
      const sector = c.sector || 'SIN DATO'
      totalPorSector[sector] = (totalPorSector[sector] || 0) + 1
      
      if (c.es_beneficiario) {
        beneficiariosPorSector[sector] = (beneficiariosPorSector[sector] || 0) + 1
      }
    })
    
    // Actualizar heatmap con datos reales de beneficiarios
    // Mostrar: (beneficiarios en sector / total en sector) * 100 = tasa de cobertura por sector
    comunas.value = Object.keys(totalPorSector).map(sector => {
      const beneficiarios = beneficiariosPorSector[sector] || 0
      const total = totalPorSector[sector]
      const cobertura = total > 0 ? Math.round((beneficiarios / total) * 100) : 0
      return { 
        nombre: sector, 
        cobertura: cobertura,
        beneficiarios: beneficiarios,
        total: total
      }
    }).sort((a, b) => b.cobertura - a.cobertura)
    
  } catch (error) {
    // Manejar errores de autenticación
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      setTimeout(() => {
        router.push('/login')
      }, 500)
    }
    // Mantener datos por defecto si hay error
  }
})

// Escuchar eventos de error 401 del interceptor
const handleAuthError = (event) => {
  if (event.detail?.status === 401) {
    router.push('/login')
  }
}

onMounted(() => {
  window.addEventListener('auth-error', handleAuthError)
})

onBeforeUnmount(() => {
  window.removeEventListener('auth-error', handleAuthError)
})
</script>

<style scoped>
.dashboard-view {
  padding: 2rem;
  background-color: #EBF5F0;
  min-height: 100vh;
}

.header-section {
  margin-bottom: 2rem;
}

h1 {
  color: #1B6B4A;
  margin-bottom: 0.25rem;
  font-size: 2rem;
  font-weight: 600;
}

.subtitle {
  color: #7A9A8D;
  font-size: 0.95rem;
}

.cards-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.charts-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
  gap: 2rem;
}

.chart-card {
  background: white;
  padding: 2rem;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.chart-header {
  margin-bottom: 1.5rem;
}

.chart-header h2 {
  margin: 0 0 0.5rem 0;
  color: #1B6B4A;
  font-size: 1.25rem;
  font-weight: 600;
}

.chart-header p {
  margin: 0;
  color: #7A9A8D;
  font-size: 0.85rem;
}

/* Funnel Chart */
.funnel-chart {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}

.funnel-bar {
  background: linear-gradient(90deg, #2EA677 0%, #1B6B4A 100%);
  padding: 1rem 1.5rem;
  border-radius: 2px;
  color: white;
  font-weight: 500;
  text-align: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.funnel-bar:hover {
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.funnel-bar .label {
  font-size: 0.9rem;
  font-weight: 500;
}

.funnel-bar .value {
  font-size: 1.25rem;
  font-weight: 700;
}

/* Heatmap */
.heatmap-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 0.75rem;
}

.heatmap-cell {
  padding: 1rem 0.75rem;
  border-radius: 4px;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  min-height: 80px;
}

.heatmap-cell:hover {
  transform: translateY(-2px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
}

.heatmap-label {
  font-size: 0.7rem;
  font-weight: 600;
  text-align: center;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  margin-bottom: 0.25rem;
}

.heatmap-value {
  font-size: 1.2rem;
  font-weight: 700;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

@media (max-width: 768px) {
  .charts-container {
    grid-template-columns: 1fr;
  }

  .heatmap-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>