import { createRouter, createWebHistory } from 'vue-router'
import DashboardLayout from '../layouts/DashboardLayout.vue'

const routes = [
    {
        path: '/',
        component: DashboardLayout,
        children: [
            {
                path: '',
                alias: 'dashboard',
                name: 'Dashboard',
                component: () => import('@/views/Dashboard.vue'),
            },
            {
                path: 'productores',
                name: 'Productores',
                component: () => import('@/views/Productores.vue'),
            },
            {
                path: 'productor',
                name: 'Productor',
                component: () => import('@/views/users.vue'),
            },
            {
                path: 'asuntos',
                name: 'Asuntos',
                component: () => import('@/views/asuntos.vue'),
            },
            {
                path: 'ficha-social',
                name: 'FichaSocial',
                component: () => import('@/views/FichaSocial.vue'),
            }
        ],
    }, {
        path: '/login',
        name: 'Login',
        component: () => import('@/views/Login.vue'),
    }
]

// una vez definidas las rutas, creo el router
const router = createRouter({
    history: createWebHistory(),
    routes,
})

// Proteger rutas: si intenta acceder a una ruta protegida sin token, redirige al login
router.beforeEach((to, from, next) => {
    const requiresAuth = to.matched.some(route => route.meta?.requiresAuth !== false) && to.path !== '/login'
    const hasToken = localStorage.getItem('access_token')

    if (to.path === '/login') {
        next()
    } else if (requiresAuth && !hasToken) {
        next('/login')
    } else {
        next()
    }
})

export default router