import apiclient from './client'

//En este modulo en especifico se definen las llamadas a la API relacionadas con los usuarios

export const useAPi = {
    getAll: (params) => apiclient.get('/users', { params }),
    getById: (id) => apiclient.get(`/users/${id}`),
    create: (data) => apiclient.post('/users', data),
    update: (id, data) => apiclient.put(`/users/${id}`, data),
    delete: (id) => apiclient.delete(`/users/${id}`)
}