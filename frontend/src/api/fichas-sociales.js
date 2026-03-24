// ==================== API para Fichas Sociales ====================
// Funciones centralizadas para manejar endpoints de fichas sociales

import api from './client.js'

// ==================== HOGAR ====================

// Obtener hogar por cliente
export async function obtenerHogarPorCliente(clienteId) {
    try {
        const response = await api.get(`/hogar/por-cliente/${clienteId}/`)
        return response.data
    } catch (error) {
        console.error('Error obteniendo hogar por cliente:', error)
        try {
            // Intentar ruta alternativa si la primera falla
            const response = await api.get(`/hogar/?persona_principal=${clienteId}`)
            const hogarPrimero = response.data.results ? response.data.results[0] : response.data[0]
            return hogarPrimero || null
        } catch (e) {
            return null
        }
    }
}

// Obtener hogar por ID
export async function obtenerHogarPorId(hogarId) {
    try {
        const response = await api.get(`/hogar/${hogarId}/`)
        return response.data
    } catch (error) {
        console.error('Error obteniendo hogar:', error)
        return null
    }
}

// Crear hogar
export async function crearHogar(datos) {
    try {
        const response = await api.post('/hogar/', datos)
        return response.data
    } catch (error) {
        console.error('Error creando hogar:', error)
        throw error
    }
}

// Actualizar hogar
export async function actualizarHogar(hogarId, datos) {
    try {
        const response = await api.patch(`/hogar/${hogarId}/`, datos)
        return response.data
    } catch (error) {
        console.error('Error actualizando hogar:', error)
        throw error
    }
}

// ==================== INFORMACIÓN DE SALUD ====================

// Obtener información de salud por cliente
export async function obtenerInformacionSaludPorCliente(clienteId) {
    try {
        const response = await api.get(`/informacion-salud/?persona=${clienteId}`)
        const saludPrimero = response.data.results ? response.data.results[0] : response.data[0]
        return saludPrimero || null
    } catch (error) {
        console.error('Error obteniendo salud por cliente:', error)
        return null
    }
}

// Obtener información de salud por ID
export async function obtenerInformacionSalud(saludId) {
    try {
        const response = await api.get(`/informacion-salud/${saludId}/`)
        return response.data
    } catch (error) {
        console.error('Error obteniendo salud:', error)
        return null
    }
}

// Crear información de salud
export async function crearInformacionSalud(datos) {
    try {
        const response = await api.post('/informacion-salud/', datos)
        return response.data
    } catch (error) {
        console.error('Error creando salud:', error)
        throw error
    }
}

// Actualizar información de salud
export async function actualizarInformacionSalud(saludId, datos) {
    try {
        const response = await api.patch(`/informacion-salud/${saludId}/`, datos)
        return response.data
    } catch (error) {
        console.error('Error actualizando salud:', error)
        throw error
    }
}

// ==================== REDES DE APOYO ====================

// Obtener redes de apoyo por cliente
export async function obtenerRedesPorCliente(clienteId) {
    try {
        const response = await api.get(`/redes-conocidas/?persona=${clienteId}`)
        const redesPrimero = response.data.results ? response.data.results[0] : response.data[0]
        return redesPrimero || null
    } catch (error) {
        console.error('Error obteniendo redes por cliente:', error)
        return null
    }
}

// Obtener redes de apoyo por ID
export async function obtenerRedes(redesId) {
    try {
        const response = await api.get(`/redes-conocidas/${redesId}/`)
        return response.data
    } catch (error) {
        console.error('Error obteniendo redes:', error)
        return null
    }
}

// Crear redes de apoyo
export async function crearRedes(datos) {
    try {
        const response = await api.post('/redes-conocidas/', datos)
        return response.data
    } catch (error) {
        console.error('Error creando redes:', error)
        throw error
    }
}

// Actualizar redes de apoyo
export async function actualizarRedes(redesId, datos) {
    try {
        const response = await api.patch(`/redes-conocidas/${redesId}/`, datos)
        return response.data
    } catch (error) {
        console.error('Error actualizando redes:', error)
        throw error
    }
}

// ==================== CARGA FAMILIAR ====================

// Obtener carga familiar por hogar
export async function obtenerCargaFamiliarPorHogar(hogarId) {
    try {
        const response = await api.get(`/carga-familiar/por-hogar/${hogarId}/`)
        return response.data || []
    } catch (error) {
        console.error('Error obteniendo carga familiar (ruta 1):', error)
        try {
            // Intentar ruta alternativa
            const response = await api.get(`/carga-familiar/?hogar=${hogarId}`)
            const familiares = response.data.results || response.data || []
            return Array.isArray(familiares) ? familiares : []
        } catch (e) {
            console.error('Error obteniendo carga familiar (ruta 2):', e)
            return []
        }
    }
}

// Agregar familiar
export async function agregarFamiliar(datos) {
    try {
        const response = await api.post('/carga-familiar/', datos)
        return response.data
    } catch (error) {
        console.error('Error agregando familiar:', error)
        throw error
    }
}

// Actualizar familiar
export async function actualizarFamiliar(familiarId, datos) {
    try {
        const response = await api.patch(`/carga-familiar/${familiarId}/`, datos)
        return response.data
    } catch (error) {
        console.error('Error actualizando familiar:', error)
        throw error
    }
}

// Eliminar familiar
export async function eliminarFamiliar(familiarId) {
    try {
        await api.delete(`/carga-familiar/${familiarId}/`)
        return true
    } catch (error) {
        console.error('Error eliminando familiar:', error)
        throw error
    }
}

// ==================== REGISTRO SOCIAL DE HOGARES ====================

// Obtener registro social por cliente
export async function obtenerRegistroSocialPorCliente(clienteId) {
    try {
        const response = await api.get(`/registro-social/?persona=${clienteId}`)
        const registroPrimero = response.data.results ? response.data.results[0] : response.data[0]
        return registroPrimero || null
    } catch (error) {
        console.error('Error obteniendo registro social por cliente:', error)
        return null
    }
}

// Obtener registro social por ID
export async function obtenerRegistroSocial(registroId) {
    try {
        const response = await api.get(`/registro-social/${registroId}/`)
        return response.data
    } catch (error) {
        console.error('Error obteniendo registro social:', error)
        return null
    }
}

// Crear registro social
export async function crearRegistroSocial(datos) {
    try {
        const response = await api.post('/registro-social/', datos)
        return response.data
    } catch (error) {
        console.error('Error creando registro social:', error)
        throw error
    }
}

// Actualizar registro social
export async function actualizarRegistroSocial(registroId, datos) {
    try {
        const response = await api.patch(`/registro-social/${registroId}/`, datos)
        return response.data
    } catch (error) {
        console.error('Error actualizando registro social:', error)
        throw error
    }
}

// ==================== ANOTACIONES ====================

// Obtener anotaciones por hogar
export async function obtenerAnotaciones(hogarId) {
    try {
        // Si hay endpoint específico
        const response = await api.get(`/anotaciones/?hogar=${hogarId}`)
        const anotacionesPrimero = response.data.results ? response.data.results[0] : response.data[0]
        return anotacionesPrimero || null
    } catch (error) {
        console.warn('No se encontraron anotaciones:', error)
        return null
    }
}

// Obtener anotaciones por cliente
export async function obtenerAnotacionesPorCliente(clienteId) {
    try {
        const response = await api.get(`/anotaciones/?cliente=${clienteId}`)
        const anotacionesPrimero = response.data.results ? response.data.results[0] : response.data[0]
        return anotacionesPrimero || null
    } catch (error) {
        console.warn('No se encontraron anotaciones para el cliente:', error)
        return null
    }
}

// Crear anotaciones
export async function crearAnotaciones(datos) {
    try {
        const response = await api.post('/anotaciones/', datos)
        return response.data
    } catch (error) {
        console.error('Error creando anotaciones:', error)
        throw error
    }
}

// Actualizar anotaciones
export async function actualizarAnotaciones(anotacionesId, datos) {
    try {
        const response = await api.patch(`/anotaciones/${anotacionesId}/`, datos)
        return response.data
    } catch (error) {
        console.error('Error actualizando anotaciones:', error)
        throw error
    }
}

// ==================== FUNCIÓN AUXILIAR ====================

// Cargar ficha social completa de un cliente
export async function cargarFichaSocialCompleta(clienteId) {
    try {
        // Obtener datos del cliente completo
        const clienteResponse = await api.get(`/clientes/${clienteId}/`)
        const cliente = clienteResponse.data

        return {
            cliente,
            hogar: cliente.hogar || null,
            salud: cliente.informacion_salud || null,
            redes: cliente.redes_conocidas || null,
            registroSocial: cliente.registro_social || null,
            anotaciones: cliente.anotaciones || [],
            familia: cliente.hogar ? await obtenerCargaFamiliarPorHogar(cliente.hogar.id) : []
        }
    } catch (error) {
        console.error('Error cargando ficha social completa:', error)
        throw error
    }
}
