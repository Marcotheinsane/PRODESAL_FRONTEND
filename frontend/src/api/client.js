import axios from 'axios'

const getBaseURL = () => {
    // En producción (Vercel), usa la variable de entorno
    // En desarrollo, usa localhost
    return import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1'
}

const api = axios.create({
    baseURL: getBaseURL()
})

let isRefreshing = false
let failedQueue = []

const processQueue = (error, token = null) => {
    failedQueue.forEach(prom => {
        if (error) prom.reject(error)
        else prom.resolve(token)
    })
    isRefreshing = false
    failedQueue = []
}

api.interceptors.request.use(config => {
    const token = localStorage.getItem('access_token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

api.interceptors.response.use(
    response => response,
    error => {
        const originalRequest = error.config

        if (error.response?.status === 401 && !originalRequest._retry) {
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject })
                }).then(token => {
                    originalRequest.headers.Authorization = `Bearer ${token}`
                    return api(originalRequest)
                })
            }

            originalRequest._retry = true
            isRefreshing = true

            const refreshToken = localStorage.getItem('refresh_token')
            if (!refreshToken) {
                localStorage.removeItem('access_token')
                localStorage.removeItem('refresh_token')
                window.dispatchEvent(new CustomEvent('auth-error', { detail: { status: 401 } }))
                return Promise.reject(error)
            }

            return axios.post(`${getBaseURL()}/token/refresh/`, {
                refresh: refreshToken
            }).then(res => {
                const newToken = res.data.access
                localStorage.setItem('access_token', newToken)
                api.defaults.headers.common.Authorization = `Bearer ${newToken}`
                originalRequest.headers.Authorization = `Bearer ${newToken}`
                processQueue(null, newToken)
                return api(originalRequest)
            }).catch(err => {
                localStorage.removeItem('access_token')
                localStorage.removeItem('refresh_token')
                processQueue(err, null)
                window.dispatchEvent(new CustomEvent('auth-error', { detail: { status: 401 } }))
                return Promise.reject(err)
            })
        }

        return Promise.reject(error)
    }
)

export default api