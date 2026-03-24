<template>
  <div>
    <!-- Page Header -->
    <header class="mb-8 pb-6 border-b border-gray-200">
      <div class="flex items-center gap-3">
        <div class="p-3 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-700 shadow-lg">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-6 3h12a2 2 0 002-2V9a2 2 0 00-2-2H3a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <h1 class="text-4xl font-bold text-gray-900">Ficha Social</h1>
          <p class="text-gray-500 text-sm mt-1">Ver y editar información socioeconómica de productores</p>
        </div>
      </div>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <!-- LEFT: Lista de clientes -->
      <aside class="lg:col-span-1">
        <section class="card sticky top-4">
          <h2 class="text-lg font-bold text-gray-800 mb-4">Clientes</h2>
          
          <!-- Búsqueda -->
          <div class="mb-4">
            <input
              v-model="searchCliente"
              type="text"
              placeholder="Buscar por nombre..."
              class="input text-sm"
            />
          </div>

          <!-- Leyenda -->
          <div class="mb-4 text-xs space-y-1">
            <p><span class="bg-emerald-100 text-emerald-700 px-2 py-1 rounded">✓</span> Con ficha social</p>
            <p><span class="bg-yellow-100 text-yellow-700 px-2 py-1 rounded">◎</span> Sin ficha social</p>
          </div>

          <!-- Lista de clientes -->
          <div v-if="clientesFiltrados.length === 0" class="text-center py-8">
            <p class="text-gray-500 text-sm">No hay clientes que coincidan</p>
          </div>

          <div v-else class="space-y-2 max-h-96 overflow-y-auto">
            <button
              v-for="cliente in clientesFiltrados"
              :key="cliente.id"
              @click="seleccionarCliente(cliente)"
              :class="[
                'w-full text-left p-3 rounded-lg border-2 transition-all text-sm',
                clienteSeleccionado?.id === cliente.id
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-gray-200 hover:border-emerald-300 bg-white'
              ]"
            >
              <div class="flex items-center justify-between">
                <div class="flex-1">
                  <p class="font-semibold text-gray-800">{{ cliente.nombres }} {{ cliente.apellidos }}</p>
                  <p class="text-xs text-gray-500">{{ cliente.rut }}</p>
                </div>
                <span
                  :class="[
                    'px-2 py-1 rounded text-xs font-bold',
                    cliente.tiene_ficha_completa
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-yellow-100 text-yellow-700'
                  ]"
                >
                  {{ cliente.tiene_ficha_completa ? '✓' : '◎' }}
                </span>
              </div>
            </button>
          </div>
        </section>
      </aside>

      <!-- RIGHT: Ficha social -->
      <main class="lg:col-span-3">
        <!-- Sin cliente seleccionado -->
        <div v-if="!clienteSeleccionado" class="card text-center py-16">
          <div class="text-gray-400 mb-4">📋</div>
          <p class="text-gray-500 text-lg">Selecciona un cliente para ver su ficha social</p>
        </div>

        <!-- Cliente seleccionado -->
        <div v-else class="space-y-6">
          <!-- Header con datos del cliente -->
          <div class="card bg-emerald-50 border-l-4 border-emerald-500">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-emerald-200 flex items-center justify-center text-emerald-700 font-bold">
                  {{ clienteSeleccionado.nombres.charAt(0) }}
                </div>
                <div>
                  <h3 class="text-xl font-bold text-gray-800">
                    {{ clienteSeleccionado.nombres }} {{ clienteSeleccionado.apellidos }}
                  </h3>
                  <p class="text-sm text-gray-600">RUT: {{ clienteSeleccionado.rut }}</p>
                </div>
              </div>
              <div>
                <span
                  :class="[
                    'px-4 py-2 rounded-lg text-sm font-bold',
                    clienteSeleccionado.tiene_ficha_completa
                      ? 'bg-emerald-600 text-white'
                      : 'bg-yellow-600 text-white'
                  ]"
                >
                  {{ clienteSeleccionado.tiene_ficha_completa ? '✓ Con Ficha' : '◎ Sin Ficha' }}
                </span>
              </div>
            </div>
          </div>

          <!-- Cargando datos -->
          <div v-if="cargandoDatos" class="card text-center py-8">
            <p class="text-gray-500">Cargando información...</p>
          </div>

          <!-- MODO LECTURA: Ver datos planos -->
          <div v-else-if="!modoEdicion" class="space-y-6">
            <!-- ALERTA: Si falta información -->
            <div v-if="!datosCompletos" class="card bg-yellow-50 border-l-4 border-yellow-500">
              <div class="flex gap-4">
                <div class="text-2xl">⚠️</div>
                <div>
                  <h4 class="font-bold text-yellow-900 mb-2">Información Incompleta</h4>
                  <ul class="text-sm text-yellow-800 space-y-1">
                    <li v-if="!fichaForm.hogar.luz && fichaForm.hogar.luz !== false">• Falta: Acceso a Luz Eléctrica</li>
                    <li v-if="!fichaForm.hogar.agua && fichaForm.hogar.agua !== false">• Falta: Acceso a Agua Potable</li>
                    <li v-if="!fichaForm.salud.enfermedad">• Falta: Enfermedades Diagnosticadas</li>
                    <li v-if="!fichaForm.redes.redes_conoce">• Falta: Redes que Conoce</li>
                    <li v-if="familiaresActuales.length === 0">• Falta: Información de Carga Familiar</li>
                    <li v-if="!fichaForm.registroSocial.posee_registro && !fichaForm.registroSocial.actualizado">• Falta: Información de Registro Social</li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- 1. HOGAR -->
            <section class="card" :class="{ 'opacity-75': !fichaForm.hogar.luz && fichaForm.hogar.luz !== false }">
              <div class="flex items-center justify-between mb-6 pb-4 border-b-2 border-gray-200">
                <div class="flex items-center gap-3">
                  <span class="text-2xl">🏠</span>
                  <div>
                    <h3 class="text-xl font-bold text-gray-800">Información del Hogar</h3>
                    <p v-if="!registrosExistentes.hogar_id" class="text-xs text-orange-600">🔔 Sin registro aún</p>
                  </div>
                </div>
                <span v-if="fichaForm.hogar.luz !== null || fichaForm.hogar.agua !== null" class="text-xl">✓</span>
              </div>

              <div class="space-y-3">
                <div class="flex justify-between items-center py-2 border-b border-gray-100">
                  <span class="text-gray-700 font-semibold">Acceso a Luz Eléctrica:</span>
                  <span :class="[
                    'px-3 py-1 rounded text-sm font-bold',
                    fichaForm.hogar.luz === true ? 'bg-green-100 text-green-700' : 
                    fichaForm.hogar.luz === false ? 'bg-red-100 text-red-700' : 
                    'bg-gray-100 text-gray-600'
                  ]">
                    {{ fichaForm.hogar.luz === true ? '✓ Sí' : fichaForm.hogar.luz === false ? '✗ No' : '? Sin especificar' }}
                  </span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-gray-100">
                  <span class="text-gray-700 font-semibold">Acceso a Agua Potable:</span>
                  <span :class="[
                    'px-3 py-1 rounded text-sm font-bold',
                    fichaForm.hogar.agua === true ? 'bg-green-100 text-green-700' : 
                    fichaForm.hogar.agua === false ? 'bg-red-100 text-red-700' : 
                    'bg-gray-100 text-gray-600'
                  ]">
                    {{ fichaForm.hogar.agua === true ? '✓ Sí' : fichaForm.hogar.agua === false ? '✗ No' : '? Sin especificar' }}
                  </span>
                </div>
                <div class="flex justify-between items-center py-2">
                  <span class="text-gray-700 font-semibold">Rol en el Registro:</span>
                  <span class="text-gray-800 bg-blue-50 px-3 py-1 rounded">{{ fichaForm.hogar.rol || '❌ No especificado' }}</span>
                </div>
              </div>
            </section>

            <!-- 2. SALUD -->
            <section class="card" :class="{ 'opacity-75': !fichaForm.salud.enfermedad }">
              <div class="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-200">
                <span class="text-2xl">🏥</span>
                <div>
                  <h3 class="text-xl font-bold text-gray-800">Información de Salud</h3>
                  <p v-if="!registrosExistentes.salud_id" class="text-xs text-orange-600">🔔 Sin registro aún</p>
                </div>
              </div>

              <div class="space-y-3">
                <div>
                  <span class="text-gray-700 font-semibold block mb-2">Enfermedades Diagnosticadas:</span>
                  <p :class="['text-gray-800 p-3 rounded border border-gray-200', fichaForm.salud.enfermedad ? 'bg-gray-50' : 'bg-orange-50 text-orange-700 font-semibold']">
                    {{ fichaForm.salud.enfermedad || '❌ Sin información registrada' }}
                  </p>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-gray-100">
                  <span class="text-gray-700 font-semibold">¿Toma medicamentos?</span>
                  <span :class="['px-3 py-1 rounded text-sm font-bold', fichaForm.salud.toma_medicamentos ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600']">
                    {{ fichaForm.salud.toma_medicamentos ? '✓ Sí' : '✗ No' }}
                  </span>
                </div>
                <div v-if="fichaForm.salud.toma_medicamentos">
                  <span class="text-gray-700 font-semibold block mb-2">Medicamentos:</span>
                  <p class="text-gray-800 bg-gray-50 p-3 rounded border border-gray-200">{{ fichaForm.salud.medicamentos || '❌ No especificado' }}</p>
                </div>
                <div>
                  <span class="text-gray-700 font-semibold block mb-2">Controles Médicos:</span>
                  <p :class="['text-gray-800 p-3 rounded border border-gray-200', fichaForm.salud.controles_medicos ? 'bg-gray-50' : 'bg-orange-50 text-orange-700']">
                    {{ fichaForm.salud.controles_medicos || '❌ Sin información registrada' }}
                  </p>
                </div>
              </div>
            </section>

            <!-- 3. REDES -->
            <section class="card" :class="{ 'opacity-75': !fichaForm.redes.redes_conoce }">
              <div class="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-200">
                <span class="text-2xl">🤝</span>
                <div>
                  <h3 class="text-xl font-bold text-gray-800">Redes de Apoyo</h3>
                  <p v-if="!registrosExistentes.redes_id" class="text-xs text-orange-600">🔔 Sin registro aún</p>
                </div>
              </div>

              <div class="space-y-3">
                <div>
                  <span class="text-gray-700 font-semibold block mb-2">Redes que Conoce:</span>
                  <p :class="['text-gray-800 p-3 rounded border border-gray-200', fichaForm.redes.redes_conoce ? 'bg-gray-50' : 'bg-orange-50 text-orange-700 font-semibold']">
                    {{ fichaForm.redes.redes_conoce || '❌ Sin información registrada' }}
                  </p>
                </div>
                <div>
                  <span class="text-gray-700 font-semibold block mb-2">Redes que Participa:</span>
                  <p :class="['text-gray-800 p-3 rounded border border-gray-200', fichaForm.redes.redes_participa ? 'bg-gray-50' : 'bg-gray-50 text-gray-500']">
                    {{ fichaForm.redes.redes_participa || 'No especificado' }}
                  </p>
                </div>
                <div>
                  <span class="text-gray-700 font-semibold block mb-2">Redes de Apoyo Disponibles:</span>
                  <p :class="['text-gray-800 p-3 rounded border border-gray-200', fichaForm.redes.redes_apoyo ? 'bg-gray-50' : 'bg-gray-50 text-gray-500']">
                    {{ fichaForm.redes.redes_apoyo || 'No especificado' }}
                  </p>
                </div>
              </div>
            </section>

            <!-- 4. CARGA FAMILIAR -->
            <section class="card" :class="{ 'opacity-75': familiaresActuales.length === 0 }">
              <div class="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-200">
                <span class="text-2xl">👨‍👩‍👧‍👦</span>
                <div>
                  <h3 class="text-xl font-bold text-gray-800">Carga Familiar</h3>
                  <p v-if="familiaresActuales.length === 0" class="text-xs text-orange-600">🔔 Sin familiares registrados</p>
                  <p v-else class="text-xs text-green-600">✓ {{ familiaresActuales.length }} miembro(s) registrado(s)</p>
                </div>
              </div>

              <div v-if="familiaresActuales.length === 0" class="text-center py-8">
                <p class="text-orange-700 text-sm font-semibold bg-orange-50 p-4 rounded">❌ Sin información de familiares - Agregar familiares en modo edición</p>
              </div>

              <div v-else class="overflow-x-auto">
                <table class="w-full text-sm">
                  <thead>
                    <tr class="border-b-2 border-gray-200 bg-gray-50">
                      <th class="px-4 py-3 text-left font-semibold text-gray-700">Parentesco</th>
                      <th class="px-4 py-3 text-left font-semibold text-gray-700">Nombre</th>
                      <th class="px-4 py-3 text-center font-semibold text-gray-700">Edad</th>
                      <th class="px-4 py-3 text-left font-semibold text-gray-700">Ocupación</th>
                      <th class="px-4 py-3 text-left font-semibold text-gray-700">Escolaridad</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-200">
                    <tr v-for="familiar in familiaresActuales" :key="familiar.id" class="hover:bg-gray-50">
                      <td class="px-4 py-3 text-gray-700 font-semibold">{{ familiar.parentesco }}</td>
                      <td class="px-4 py-3 font-semibold text-gray-800">{{ familiar.nombre }}</td>
                      <td class="px-4 py-3 text-center text-gray-700">{{ familiar.edad || '—' }}</td>
                      <td class="px-4 py-3 text-gray-700">{{ familiar.ocupacion || '—' }}</td>
                      <td class="px-4 py-3 text-gray-700">{{ familiar.escolaridad || '—' }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <!-- 5. REGISTRO SOCIAL -->
            <section class="card" :class="{ 'opacity-75': !fichaForm.registroSocial.posee_registro && !fichaForm.registroSocial.actualizado }">
              <div class="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-200">
                <span class="text-2xl">📊</span>
                <div>
                  <h3 class="text-xl font-bold text-gray-800">Registro Social de Hogares</h3>
                  <p v-if="!registrosExistentes.registroSocial_id" class="text-xs text-orange-600">🔔 Sin registro aún</p>
                </div>
              </div>

              <div class="space-y-3">
                <div class="flex justify-between items-center py-2 border-b border-gray-100">
                  <span class="text-gray-700 font-semibold">¿Posee Registro Social?</span>
                  <span :class="['px-3 py-1 rounded text-sm font-bold', fichaForm.registroSocial.posee_registro ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600']">
                    {{ fichaForm.registroSocial.posee_registro ? '✓ Sí' : '✗ No' }}
                  </span>
                </div>
                <div v-if="fichaForm.registroSocial.posee_registro" class="flex justify-between items-center py-2 border-b border-gray-100">
                  <span class="text-gray-700 font-semibold">Puntaje:</span>
                  <span class="text-gray-800 bg-blue-50 px-3 py-1 rounded">{{ fichaForm.registroSocial.puntaje || '❌ No especificado' }}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-gray-100">
                  <span class="text-gray-700 font-semibold">¿Está actualizado?</span>
                  <span :class="['px-3 py-1 rounded text-sm font-bold', fichaForm.registroSocial.actualizado ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600']">
                    {{ fichaForm.registroSocial.actualizado ? '✓ Sí' : '✗ No' }}
                  </span>
                </div>
                <div v-if="fichaForm.registroSocial.actualizado && fichaForm.registroSocial.fecha_actualizacion" class="flex justify-between items-center py-2">
                  <span class="text-gray-700 font-semibold">Fecha Actualización:</span>
                  <span class="text-gray-800">{{ new Date(fichaForm.registroSocial.fecha_actualizacion).toLocaleDateString('es-CL') }}</span>
                </div>
              </div>
            </section>

            <!-- 6. ANOTACIONES -->
            <section class="card">
              <div class="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-200">
                <span class="text-2xl">📝</span>
                <div>
                  <h3 class="text-xl font-bold text-gray-800">Anotaciones y Observaciones</h3>
                  <p v-if="!registrosExistentes.anotaciones_id" class="text-xs text-orange-600">🔔 Sin registro aún</p>
                </div>
              </div>

              <div class="space-y-3">
                <div>
                  <span class="text-gray-700 font-semibold block mb-2">Necesidades Identificadas:</span>
                  <p :class="['text-gray-800 p-3 rounded border border-gray-200', fichaForm.anotaciones.necesidades ? 'bg-gray-50' : 'bg-gray-50 text-gray-500']">
                    {{ fichaForm.anotaciones?.necesidades || 'No especificado' }}
                  </p>
                </div>
                <div>
                  <span class="text-gray-700 font-semibold block mb-2">Observaciones:</span>
                  <p :class="['text-gray-800 p-3 rounded border border-gray-200', fichaForm.anotaciones.observaciones ? 'bg-gray-50' : 'bg-gray-50 text-gray-500']">
                    {{ fichaForm.anotaciones?.observaciones || 'No especificado' }}
                  </p>
                </div>
                <div>
                  <span class="text-gray-700 font-semibold block mb-2">Recomendaciones:</span>
                  <p :class="['text-gray-800 p-3 rounded border border-gray-200', fichaForm.anotaciones.recomendaciones ? 'bg-gray-50' : 'bg-gray-50 text-gray-500']">
                    {{ fichaForm.anotaciones?.recomendaciones || 'No especificado' }}
                  </p>
                </div>
              </div>
            </section>

            <!-- Botones en modo lectura -->
            <div class="flex gap-4 justify-end">
              <button @click="clienteSeleccionado = null" class="btn btn-secondary">
                ← Volver
              </button>
              <button @click="modoEdicion = true" class="btn btn-primary">
                ✏️ Editar Ficha
              </button>
            </div>
          </div>

          <div v-else class="space-y-6">
            <!-- 1. HOGAR - Datos de Vivienda -->
            <section class="card">
              <div class="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-200">
                <span class="text-2xl">🏠</span>
                <h3 class="text-xl font-bold text-gray-800">Información del Hogar</h3>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Acceso a Luz Eléctrica</label>
                  <select v-model="fichaForm.hogar.luz" class="input">
                    <option value="">Seleccionar...</option>
                    <option :value="true">Sí, tiene acceso</option>
                    <option :value="false">No tiene acceso</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Acceso a Agua Potable</label>
                  <select v-model="fichaForm.hogar.agua" class="input">
                    <option value="">Seleccionar...</option>
                    <option :value="true">Sí, tiene acceso</option>
                    <option :value="false">No tiene acceso</option>
                  </select>
                </div>
                <div class="md:col-span-2">
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Rol en el Registro</label>
                  <input v-model="fichaForm.hogar.rol" type="text" placeholder="Ej: VERTIENTE, JEFE DE HOGAR" class="input" />
                </div>
              </div>

              <button @click="guardarHogar" class="btn btn-primary mt-4 w-full md:w-auto">
                💾 Guardar Hogar
              </button>
            </section>

            <!-- 2. INFORMACIÓN DE SALUD -->
            <section class="card">
              <div class="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-200">
                <span class="text-2xl">🏥</span>
                <h3 class="text-xl font-bold text-gray-800">Información de Salud</h3>
              </div>

              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Enfermedades Diagnosticadas</label>
                  <textarea v-model="fichaForm.salud.enfermedad" placeholder="Ej: ARTROSIS, HIPERTENSIÓN, DIABETES" class="input" rows="3"></textarea>
                  <p class="text-xs text-gray-500 mt-1">Separa múltiples enfermedades con comas</p>
                </div>

                <div class="border-t pt-4">
                  <label class="flex items-center gap-2 mb-3">
                    <input v-model="fichaForm.salud.toma_medicamentos" type="checkbox" class="w-4 h-4 rounded border-gray-300" />
                    <span class="text-sm font-semibold text-gray-700">¿Toma medicamentos?</span>
                  </label>

                  <div v-if="fichaForm.salud.toma_medicamentos" class="ml-6">
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Medicamentos que toma</label>
                    <textarea v-model="fichaForm.salud.medicamentos" placeholder="Ej: ENALAPRIL, DICLOFENACO, METFORMINA" class="input" rows="2"></textarea>
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Controles Médicos Realizados</label>
                  <input v-model="fichaForm.salud.controles_medicos" type="text" placeholder="Ej: RONDA MÉDICA MENSUAL, CONSULTORIO" class="input" />
                </div>
              </div>

              <button @click="guardarSalud" class="btn btn-primary mt-4 w-full md:w-auto">
                💾 Guardar Salud
              </button>
            </section>

            <!-- 3. REDES DE APOYO -->
            <section class="card">
              <div class="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-200">
                <span class="text-2xl">🤝</span>
                <h3 class="text-xl font-bold text-gray-800">Redes de Apoyo</h3>
              </div>

              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Redes que Conoce</label>
                  <textarea v-model="fichaForm.redes.redes_conoce" placeholder="Ej: JJVV, CLUB DEPORTIVO, ADULTO MAYOR, APR, IGLESIA" class="input" rows="2"></textarea>
                  <p class="text-xs text-gray-500 mt-1">Separadas por comas</p>
                </div>

                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Redes en las que Participa Activamente</label>
                  <textarea v-model="fichaForm.redes.redes_participa" placeholder="Ej: JJVV, APR" class="input" rows="2"></textarea>
                </div>

                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Redes de Apoyo Disponibles</label>
                  <textarea v-model="fichaForm.redes.redes_apoyo" placeholder="Ej: HERMANA, HIJO, PRIMA, VECINOS" class="input" rows="2"></textarea>
                  <p class="text-xs text-gray-500 mt-1">Personas o grupos que pueden apoyar</p>
                </div>
              </div>

              <button @click="guardarRedes" class="btn btn-primary mt-4 w-full md:w-auto">
                💾 Guardar Redes
              </button>
            </section>

            <!-- 4. CARGA FAMILIAR -->
            <section class="card">
              <div class="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-200">
                <span class="text-2xl">👨‍👩‍👧‍👦</span>
                <h3 class="text-xl font-bold text-gray-800">Carga Familiar</h3>
              </div>

              <!-- Tabla de familiares -->
              <div v-if="familiaresActuales.length > 0" class="mb-6 overflow-x-auto">
                <table class="w-full text-sm">
                  <thead>
                    <tr class="border-b-2 border-gray-200 bg-gray-50">
                      <th class="px-4 py-3 text-left font-semibold text-gray-700">Parentesco</th>
                      <th class="px-4 py-3 text-left font-semibold text-gray-700">Nombre</th>
                      <th class="px-4 py-3 text-center font-semibold text-gray-700">Edad</th>
                      <th class="px-4 py-3 text-left font-semibold text-gray-700">RUT</th>
                      <th class="px-4 py-3 text-left font-semibold text-gray-700">Ocupación</th>
                      <th class="px-4 py-3 text-left font-semibold text-gray-700">Escolaridad</th>
                      <th class="px-4 py-3 text-center font-semibold text-gray-700">Acción</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-200">
                    <tr v-for="familiar in familiaresActuales" :key="familiar.id" class="hover:bg-gray-50">
                      <td class="px-4 py-3 text-gray-700 font-semibold">{{ familiar.parentesco }}</td>
                      <td class="px-4 py-3 font-semibold text-gray-800">{{ familiar.nombre }}</td>
                      <td class="px-4 py-3 text-center text-gray-700">{{ familiar.edad || '—' }}</td>
                      <td class="px-4 py-3 text-gray-700">{{ familiar.rut || '—' }}</td>
                      <td class="px-4 py-3 text-gray-700">{{ familiar.ocupacion || '—' }}</td>
                      <td class="px-4 py-3 text-gray-700">{{ familiar.escolaridad || '—' }}</td>
                      <td class="px-4 py-3 text-center">
                        <button @click="eliminarFamiliar(familiar.id)" class="text-red-600 hover:text-red-700 font-bold text-sm">
                          ✕
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- Formulario para agregar familiar -->
              <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 class="font-semibold text-gray-800 mb-4">Agregar Nuevo Familiar</h4>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Parentesco</label>
                    <select v-model="nuevoFamiliar.parentesco" class="input">
                      <option value="">Seleccionar...</option>
                      <option value="hijo">Hijo/a</option>
                      <option value="padre">Padre</option>
                      <option value="madre">Madre</option>
                      <option value="abuelo">Abuelo/a</option>
                      <option value="hermano">Hermano/a</option>
                      <option value="otros">Otros</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Nombre Completo</label>
                    <input v-model="nuevoFamiliar.nombre" type="text" placeholder="Nombre" class="input" />
                  </div>
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Edad</label>
                    <input v-model="nuevoFamiliar.edad" type="number" placeholder="Edad" class="input" />
                  </div>
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">RUT</label>
                    <input v-model="nuevoFamiliar.rut" type="text" placeholder="XX.XXX.XXX-X" class="input" />
                  </div>
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Ocupación</label>
                    <input v-model="nuevoFamiliar.ocupacion" type="text" placeholder="Ocupación" class="input" />
                  </div>
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Escolaridad</label>
                    <select v-model="nuevoFamiliar.escolaridad" class="input">
                      <option value="">Seleccionar...</option>
                      <option value="sin_estudios">Sin estudios</option>
                      <option value="basica_incompleta">Básica incompleta</option>
                      <option value="basica_completa">Básica completa</option>
                      <option value="media_incompleta">Media incompleta</option>
                      <option value="media_completa">Media completa</option>
                      <option value="tecnica">Técnica</option>
                      <option value="superior">Superior</option>
                    </select>
                  </div>
                </div>
                <button @click="agregarFamiliar" class="btn btn-secondary mt-4">
                  ➕ Agregar Familiar
                </button>
              </div>
            </section>

            <!-- 5. REGISTRO SOCIAL DE HOGARES -->
            <section class="card">
              <div class="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-200">
                <span class="text-2xl">📊</span>
                <h3 class="text-xl font-bold text-gray-800">Registro Social de Hogares</h3>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="flex items-center gap-2">
                    <input v-model="fichaForm.registroSocial.posee_registro" type="checkbox" class="w-4 h-4 rounded border-gray-300" />
                    <span class="text-sm font-semibold text-gray-700">¿Posee Registro Social de Hogares?</span>
                  </label>
                </div>

                <div v-if="fichaForm.registroSocial.posee_registro">
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Puntaje</label>
                  <input v-model="fichaForm.registroSocial.puntaje" type="text" placeholder="Ej: 4500, NO SABE" class="input" />
                </div>

                <div>
                  <label class="flex items-center gap-2">
                    <input v-model="fichaForm.registroSocial.actualizado" type="checkbox" class="w-4 h-4 rounded border-gray-300" />
                    <span class="text-sm font-semibold text-gray-700">¿Está actualizado?</span>
                  </label>
                </div>

                <div v-if="fichaForm.registroSocial.actualizado">
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Fecha de Actualización</label>
                  <input v-model="fichaForm.registroSocial.fecha_actualizacion" type="date" class="input" />
                </div>
              </div>

              <button @click="guardarRegistroSocial" class="btn btn-primary mt-4 w-full md:w-auto">
                💾 Guardar Registro Social
              </button>
            </section>

            <!-- 6. ANOTACIONES -->
            <section class="card">
              <div class="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-200">
                <span class="text-2xl">📝</span>
                <h3 class="text-xl font-bold text-gray-800">Anotaciones y Observaciones</h3>
              </div>

              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Necesidades Identificadas</label>
                  <textarea v-model="fichaForm.anotaciones.necesidades" placeholder="Describe las necesidades detectadas..." class="input" rows="3"></textarea>
                </div>

                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Observaciones Generales</label>
                  <textarea v-model="fichaForm.anotaciones.observaciones" placeholder="Notas y observaciones importantes..." class="input" rows="3"></textarea>
                </div>

                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Recomendaciones Propuestas</label>
                  <textarea v-model="fichaForm.anotaciones.recomendaciones" placeholder="Ej: ACTUALIZAR REGISTRO SOCIAL, GESTIONAR SUBSIDIOS" class="input" rows="3"></textarea>
                </div>
              </div>

              <button @click="guardarAnotaciones" class="btn btn-primary mt-4 w-full md:w-auto">
                💾 Guardar Anotaciones
              </button>
            </section>

            <!-- Botones en modo edición -->
            <div class="flex gap-4 justify-end sticky bottom-0 bg-white pt-4 border-t border-gray-200">
              <button @click="modoEdicion = false" class="btn btn-secondary">
                ← Cancelar
              </button>
              <button @click="enviarFichaSocial" class="btn btn-primary" :disabled="enviando">
                {{ enviando ? '⏳ Guardando...' : '✓ Guardar Ficha' }}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/api/client.js'
import * as fichaSocialAPI from '@/api/fichas-sociales.js'
import '@/styles/ficha-social.css'

// ==================== VARIABLES REACTIVAS ====================

// Lista de clientes
const todosLosClientes = ref([])
const clienteSeleccionado = ref(null)
const searchCliente = ref('')
const cargandoDatos = ref(false)
const enviando = ref(false)
const modoEdicion = ref(false) // Controla si estamos en modo lectura o edición

// Estructura del formulario de ficha social
const fichaForm = ref({
  hogar: {
    luz: null,
    agua: null,
    rol: ''
  },
  salud: {
    enfermedad: '',
    toma_medicamentos: false,
    medicamentos: '',
    controles_medicos: ''
  },
  redes: {
    redes_conoce: '',
    redes_participa: '',
    redes_apoyo: ''
  },
  registroSocial: {
    posee_registro: false,
    puntaje: '',
    actualizado: false,
    fecha_actualizacion: ''
  },
  anotaciones: {
    necesidades: '',
    observaciones: '',
    recomendaciones: ''
  }
})

// Formulario para agregar familiar
const nuevoFamiliar = ref({
  parentesco: '',
  nombre: '',
  edad: '',
  rut: '',
  ocupacion: '',
  escolaridad: ''
})

// Lista de familiares del cliente actual
const familiaresActuales = ref([])

// Almacenar IDs de registros para actualización
const registrosExistentes = ref({
  hogar_id: null,
  salud_id: null,
  redes_id: null,
  anotaciones_id: null,
  registroSocial_id: null
})

// ==================== COMPUTED ====================

// Clientes ordenados: primero sin ficha, luego con ficha (A-Z)
const clientesSinFicha = computed(() => {
  return todosLosClientes.value
    .sort((a, b) => {
      // Primero sin ficha social
      const aConFicha = a.tiene_ficha_completa ? 1 : 0
      const bConFicha = b.tiene_ficha_completa ? 1 : 0
      
      if (aConFicha !== bConFicha) {
        return aConFicha - bConFicha
      }
      
      // Luego por nombre A-Z
      const nombreA = `${a.nombres} ${a.apellidos}`.toLowerCase()
      const nombreB = `${b.nombres} ${b.apellidos}`.toLowerCase()
      return nombreA.localeCompare(nombreB)
    })
})

// Clientes filtrados por búsqueda
const clientesFiltrados = computed(() => {
  return clientesSinFicha.value.filter(c => {
    const nombre = `${c.nombres} ${c.apellidos}`.toLowerCase()
    const busqueda = searchCliente.value.toLowerCase()
    return nombre.includes(busqueda) || c.rut.includes(busqueda)
  })
})

// Verificar si los datos están completos
const datosCompletos = computed(() => {
  return (fichaForm.value.hogar.luz !== null && fichaForm.value.hogar.luz !== undefined) &&
         (fichaForm.value.hogar.agua !== null && fichaForm.value.hogar.agua !== undefined) &&
         fichaForm.value.salud.enfermedad &&
         fichaForm.value.redes.redes_conoce &&
         familiaresActuales.value.length > 0 &&
         fichaForm.value.registroSocial.actualizado
})

// ==================== FUNCIONES ====================

// Cargar TODOS los clientes (con o sin ficha social)
async function cargarClientesSinFicha() {
  try {
    const response = await api.get('/clientes/')
    const clientes = response.data.results || response.data || []
    todosLosClientes.value = clientes.map(cliente => ({
      ...cliente,
      // Verificar si tiene ficha social completa
      tiene_ficha_completa: 
        cliente.informacion_salud && 
        cliente.redes_conocidas && 
        cliente.hogar
    }))
  } catch (error) {
    console.error('Error cargando clientes:', error)
    alert('Error cargando la lista de clientes')
  }
}

// Seleccionar cliente y cargar su información
async function seleccionarCliente(cliente) {
  clienteSeleccionado.value = cliente
  modoEdicion.value = false  // Mostrar en modo lectura por defecto
  cargandoDatos.value = true
  
  // Reinicializar formulario
  fichaForm.value = {
    hogar: { luz: null, agua: null, rol: '' },
    salud: { enfermedad: '', toma_medicamentos: false, medicamentos: '', controles_medicos: '' },
    redes: { redes_conoce: '', redes_participa: '', redes_apoyo: '' },
    registroSocial: { posee_registro: false, puntaje: '', actualizado: false, fecha_actualizacion: '' },
    anotaciones: { necesidades: '', observaciones: '', recomendaciones: '' }
  }
  registrosExistentes.value = { hogar_id: null, salud_id: null, redes_id: null, anotaciones_id: null, registroSocial_id: null }
  familiaresActuales.value = []
  
  try {
    // Obtener cliente completo desde la API para datos actualizados
    const clienteActualizado = await api.get(`/clientes/${cliente.id}/`)
    const clienteData = clienteActualizado.data
    
    console.log('Datos del cliente completo:', clienteData)
    
    // 1. CARGAR HOGAR
    let hogarId = null
    if (clienteData.hogar && clienteData.hogar.id) {
      hogarId = clienteData.hogar.id
      registrosExistentes.value.hogar_id = hogarId
      fichaForm.value.hogar = {
        luz: clienteData.hogar.luz || null,
        agua: clienteData.hogar.agua || null,
        rol: clienteData.hogar.rol || ''
      }
    } else {
      // Intentar obtener desde endpoint específico
      const hogar = await fichaSocialAPI.obtenerHogarPorCliente(cliente.id)
      if (hogar) {
        hogarId = hogar.id
        registrosExistentes.value.hogar_id = hogar.id
        fichaForm.value.hogar = {
          luz: hogar.luz || null,
          agua: hogar.agua || null,
          rol: hogar.rol || ''
        }
      }
    }

    // 2. CARGAR SALUD
    let salud = null
    if (clienteData.informacion_salud && clienteData.informacion_salud.id) {
      salud = clienteData.informacion_salud
    } else {
      // Intenta cargar desde el endpoint específico
      salud = await fichaSocialAPI.obtenerInformacionSaludPorCliente(cliente.id)
    }
    
    if (salud) {
      registrosExistentes.value.salud_id = salud.id
      fichaForm.value.salud = {
        enfermedad: salud.enfermedad || '',
        toma_medicamentos: salud.toma_medicamentos || false,
        medicamentos: salud.medicamentos || '',
        controles_medicos: salud.controles_medicos || ''
      }
    }

    // 3. CARGAR REDES
    let redes = null
    if (clienteData.redes_conocidas && clienteData.redes_conocidas.id) {
      redes = clienteData.redes_conocidas
    } else {
      // Intenta cargar desde el endpoint específico
      redes = await fichaSocialAPI.obtenerRedesPorCliente(cliente.id)
    }
    
    if (redes) {
      registrosExistentes.value.redes_id = redes.id
      fichaForm.value.redes = {
        redes_conoce: redes.redes_conoce || '',
        redes_participa: redes.redes_participa || '',
        redes_apoyo: redes.redes_apoyo || ''
      }
    }

    // 4. CARGAR REGISTRO SOCIAL
    let registroSocial = null
    if (clienteData.registro_social && clienteData.registro_social.id) {
      registroSocial = clienteData.registro_social
    } else {
      // Intenta cargar desde el endpoint específico
      registroSocial = await fichaSocialAPI.obtenerRegistroSocialPorCliente(cliente.id)
    }
    
    if (registroSocial) {
      registrosExistentes.value.registroSocial_id = registroSocial.id
      fichaForm.value.registroSocial = {
        posee_registro: registroSocial.posee_registro || false,
        puntaje: registroSocial.puntaje || '',
        actualizado: registroSocial.actualizado || false,
        fecha_actualizacion: registroSocial.fecha_actualizacion || ''
      }
    }

    // 5. CARGAR ANOTACIONES
    let anotaciones = null
    if (clienteData.anotaciones && Array.isArray(clienteData.anotaciones) && clienteData.anotaciones.length > 0) {
      anotaciones = clienteData.anotaciones[0]
    } else if (hogarId) {
      // Intenta cargar desde el endpoint específico
      anotaciones = await fichaSocialAPI.obtenerAnotaciones(hogarId)
    }
    
    if (anotaciones) {
      registrosExistentes.value.anotaciones_id = anotaciones.id
      fichaForm.value.anotaciones = {
        necesidades: anotaciones.necesidades || '',
        observaciones: anotaciones.observaciones || '',
        recomendaciones: anotaciones.recomendaciones || ''
      }
    }

    // 6. CARGAR FAMILIARES
    if (hogarId) {
      try {
        const familiares = await fichaSocialAPI.obtenerCargaFamiliarPorHogar(hogarId)
        familiaresActuales.value = Array.isArray(familiares) ? familiares : (familiares || [])
      } catch (e) {
        console.warn('No se pudieron cargar familiares:', e)
        familiaresActuales.value = []
      }
    }

  } catch (error) {
    console.error('Error cargando información del cliente:', error)
    alert('Error al cargar la información del cliente. Revisa la consola para más detalles.')
  } finally {
    cargandoDatos.value = false
  }
}

// ==================== GUARDAR SECCIONES ====================

// Guardar hogar
async function guardarHogar() {
  try {
    if (registrosExistentes.value.hogar_id) {
      await fichaSocialAPI.actualizarHogar(registrosExistentes.value.hogar_id, fichaForm.value.hogar)
    } else {
      const response = await fichaSocialAPI.crearHogar({
        persona_principal: clienteSeleccionado.value.id,
        ...fichaForm.value.hogar
      })
      registrosExistentes.value.hogar_id = response.id
    }
    alert('✓ Información del hogar guardada')
  } catch (error) {
    console.error('Error guardando hogar:', error)
    alert('Error al guardar la información del hogar')
  }
}

// Guardar salud
async function guardarSalud() {
  try {
    if (registrosExistentes.value.salud_id) {
      await fichaSocialAPI.actualizarInformacionSalud(registrosExistentes.value.salud_id, {
        persona: clienteSeleccionado.value.id,
        ...fichaForm.value.salud
      })
    } else {
      const response = await fichaSocialAPI.crearInformacionSalud({
        persona: clienteSeleccionado.value.id,
        ...fichaForm.value.salud
      })
      registrosExistentes.value.salud_id = response.id
    }
    alert('✓ Información de salud guardada')
  } catch (error) {
    console.error('Error guardando salud:', error)
    alert('Error al guardar la información de salud')
  }
}

// Guardar redes
async function guardarRedes() {
  try {
    if (registrosExistentes.value.redes_id) {
      await fichaSocialAPI.actualizarRedes(registrosExistentes.value.redes_id, {
        persona: clienteSeleccionado.value.id,
        ...fichaForm.value.redes
      })
    } else {
      const response = await fichaSocialAPI.crearRedes({
        persona: clienteSeleccionado.value.id,
        ...fichaForm.value.redes
      })
      registrosExistentes.value.redes_id = response.id
    }
    alert('✓ Redes de apoyo guardadas')
  } catch (error) {
    console.error('Error guardando redes:', error)
    alert('Error al guardar las redes de apoyo')
  }
}

// Guardar registro social
async function guardarRegistroSocial() {
  try {
    if (registrosExistentes.value.registroSocial_id) {
      await fichaSocialAPI.actualizarRegistroSocial(registrosExistentes.value.registroSocial_id, {
        persona: clienteSeleccionado.value.id,
        ...fichaForm.value.registroSocial
      })
    } else {
      const response = await fichaSocialAPI.crearRegistroSocial({
        persona: clienteSeleccionado.value.id,
        ...fichaForm.value.registroSocial
      })
      registrosExistentes.value.registroSocial_id = response.id
    }
    alert('✓ Registro Social de Hogares guardado')
  } catch (error) {
    console.error('Error guardando registro social:', error)
    alert('Error al guardar el registro social')
  }
}

// Guardar anotaciones
async function guardarAnotaciones() {
  try {
    if (registrosExistentes.value.anotaciones_id) {
      await fichaSocialAPI.actualizarAnotaciones(registrosExistentes.value.anotaciones_id, {
        hogar: registrosExistentes.value.hogar_id,
        ...fichaForm.value.anotaciones
      })
    } else {
      const response = await fichaSocialAPI.crearAnotaciones({
        hogar: registrosExistentes.value.hogar_id,
        ...fichaForm.value.anotaciones
      })
      registrosExistentes.value.anotaciones_id = response.id
    }
    alert('✓ Anotaciones guardadas')
  } catch (error) {
    console.error('Error guardando anotaciones:', error)
    alert('Error al guardar las anotaciones')
  }
}

// Agregar familiar a la carga familiar
async function agregarFamiliar() {
  if (!nuevoFamiliar.value.nombre || !nuevoFamiliar.value.parentesco) {
    alert('Complete al menos el nombre y parentesco')
    return
  }

  try {
    const response = await fichaSocialAPI.agregarFamiliar({
      hogar: registrosExistentes.value.hogar_id,
      ...nuevoFamiliar.value
    })
    
    familiaresActuales.value.push(response)
    
    // Limpiar formulario
    nuevoFamiliar.value = {
      parentesco: '',
      nombre: '',
      edad: '',
      rut: '',
      ocupacion: '',
      escolaridad: ''
    }
    
    alert('✓ Familiar agregado correctamente')
  } catch (error) {
    console.error('Error agregando familiar:', error)
    alert('Error al agregar el familiar')
  }
}

// Eliminar familiar
async function eliminarFamiliar(familiarId) {
  if (!confirm('¿Deseas eliminar este familiar?')) return

  try {
    await fichaSocialAPI.eliminarFamiliar(familiarId)
    familiaresActuales.value = familiaresActuales.value.filter(f => f.id !== familiarId)
    alert('✓ Familiar eliminado')
  } catch (error) {
    console.error('Error eliminando familiar:', error)
    alert('Error al eliminar el familiar')
  }
}

// Enviar ficha social completa (resumen)
async function enviarFichaSocial() {
  enviando.value = true
  try {
    // Guardar todo de una vez
    await Promise.all([
      guardarHogar(),
      guardarSalud(),
      guardarRedes(),
      guardarRegistroSocial(),
      guardarAnotaciones()
    ])
    
    alert('✓ Ficha social completada correctamente')
    clienteSeleccionado.value = null
    await cargarClientesSinFicha()
  } catch (error) {
    console.error('Error completando ficha social:', error)
    alert('Error al completar la ficha social')
  } finally {
    enviando.value = false
  }
}

// ==================== CICLO DE VIDA ====================

onMounted(() => {
  cargarClientesSinFicha()
})
</script>


