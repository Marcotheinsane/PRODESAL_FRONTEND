import apiclient from './client'

export const dashboardAPI = {
    getStats: () => apiclient.get('/dashboard/stats'),
    getChartData: (type) => apiclient.get(`/dashboard/charts/${type}`),
    getRecentActivity: () => apiclient.get('/dashboard/activity')
}