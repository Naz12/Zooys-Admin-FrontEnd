import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import toast from 'react-hot-toast';

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 errors (unauthorized)
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('admin_refresh_token');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/admin/auth/refresh`, {
            refreshToken,
          });
          
          const { token, refreshToken: newRefreshToken } = response.data;
          localStorage.setItem('admin_token', token);
          localStorage.setItem('admin_refresh_token', newRefreshToken);
          
          // Retry original request
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_refresh_token');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    // Handle other errors
    const message = error.response?.data?.message || error.message || 'An error occurred';
    
    // Don't show toast for 401 errors (handled above)
    if (error.response?.status !== 401) {
      toast.error(message);
    }

    return Promise.reject(error);
  }
);

// Generic API methods
export const api = {
  get: <T = any>(url: string, config?: AxiosRequestConfig): Promise<T> =>
    apiClient.get(url, config).then((response) => response.data),
  
  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> =>
    apiClient.post(url, data, config).then((response) => response.data),
  
  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> =>
    apiClient.put(url, data, config).then((response) => response.data),
  
  patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> =>
    apiClient.patch(url, data, config).then((response) => response.data),
  
  delete: <T = any>(url: string, config?: AxiosRequestConfig): Promise<T> =>
    apiClient.delete(url, config).then((response) => response.data),
};

// Authentication API
export const authApi = {
  login: (credentials: { email: string; password: string }) => {
    console.log('API: Making login request to:', `${API_BASE_URL}/admin/login`);
    console.log('API: Request payload:', credentials);
    return api.post('/admin/login', credentials);
  },
  
  logout: () =>
    api.post('/admin/auth/logout'),
  
  getMe: () =>
    api.get('/admin/auth/me'),
  
  changePassword: (data: { current_password: string; new_password: string; new_password_confirmation: string }) =>
    api.post('/admin/auth/password/change', data),
  
  refreshToken: (refreshToken: string) =>
    api.post('/admin/auth/refresh', { refreshToken }),
};

// Dashboard API
export const dashboardApi = {
  getDashboard: () =>
    api.get('/admin/dashboard'),
  
  getStats: () =>
    api.get('/admin/dashboard/stats'),
  
  getAnalytics: () =>
    api.get('/admin/dashboard/analytics'),
  
  getRevenue: () =>
    api.get('/admin/dashboard/revenue'),
  
  getUsers: () =>
    api.get('/admin/dashboard/users'),
  
  getSubscriptions: () =>
    api.get('/admin/dashboard/subscriptions'),
};

// Users API
export const usersApi = {
  getUsers: (params?: { page?: number; limit?: number; search?: string; status?: string }) =>
    api.get('/admin/users', { params }),
  
  getUser: (id: string) =>
    api.get(`/admin/users/${id}`),
  
  createUser: (data: any) =>
    api.post('/admin/users', data),
  
  updateUser: (id: string, data: any) =>
    api.put(`/admin/users/${id}`, data),
  
  deleteUser: (id: string) =>
    api.delete(`/admin/users/${id}`),
  
  activateUser: (id: string) =>
    api.post(`/admin/users/${id}/activate`),
  
  deactivateUser: (id: string) =>
    api.post(`/admin/users/${id}/deactivate`),
  
  suspendUser: (id: string) =>
    api.post(`/admin/users/${id}/suspend`),
  
  getUserSubscriptions: (id: string) =>
    api.get(`/admin/users/${id}/subscriptions`),
  
  getUserUsage: (id: string) =>
    api.get(`/admin/users/${id}/usage`),
  
  getUserActivity: (id: string) =>
    api.get(`/admin/users/${id}/activity`),
  
  bulkActivateUsers: (userIds: string[]) =>
    api.post('/admin/users/bulk/activate', { user_ids: userIds }),
  
  bulkDeactivateUsers: (userIds: string[]) =>
    api.post('/admin/users/bulk/deactivate', { user_ids: userIds }),
  
  bulkDeleteUsers: (userIds: string[]) =>
    api.post('/admin/users/bulk/delete', { user_ids: userIds }),
};

// Plans API
export const plansApi = {
  getPlans: (params?: { page?: number; limit?: number; search?: string; status?: string }) =>
    api.get('/admin/plans', { params }),
  
  getPlan: (id: string) =>
    api.get(`/admin/plans/${id}`),
  
  createPlan: (data: any) =>
    api.post('/admin/plans', data),
  
  updatePlan: (id: string, data: any) =>
    api.put(`/admin/plans/${id}`, data),
  
  deletePlan: (id: string) =>
    api.delete(`/admin/plans/${id}`),
  
  activatePlan: (id: string) =>
    api.post(`/admin/plans/${id}/activate`),
  
  deactivatePlan: (id: string) =>
    api.post(`/admin/plans/${id}/deactivate`),
  
  getPlanSubscriptions: (id: string) =>
    api.get(`/admin/plans/${id}/subscriptions`),
  
  getPlanAnalytics: (id: string) =>
    api.get(`/admin/plans/${id}/analytics`),
};

// Subscriptions API
export const subscriptionsApi = {
  getSubscriptions: (params?: { page?: number; limit?: number; search?: string; status?: string }) =>
    api.get('/admin/subscriptions', { params }),
  
  getSubscription: (id: string) =>
    api.get(`/admin/subscriptions/${id}`),
  
  createSubscription: (data: any) =>
    api.post('/admin/subscriptions', data),
  
  updateSubscription: (id: string, data: any) =>
    api.put(`/admin/subscriptions/${id}`, data),
  
  deleteSubscription: (id: string) =>
    api.delete(`/admin/subscriptions/${id}`),
  
  activateSubscription: (id: string) =>
    api.post(`/admin/subscriptions/${id}/activate`),
  
  cancelSubscription: (id: string) =>
    api.post(`/admin/subscriptions/${id}/cancel`),
  
  pauseSubscription: (id: string) =>
    api.post(`/admin/subscriptions/${id}/pause`),
  
  resumeSubscription: (id: string) =>
    api.post(`/admin/subscriptions/${id}/resume`),
  
  upgradeSubscription: (id: string, planId: string) =>
    api.post(`/admin/subscriptions/${id}/upgrade`, { planId }),
  
  downgradeSubscription: (id: string, planId: string) =>
    api.post(`/admin/subscriptions/${id}/downgrade`, { planId }),
  
  getSubscriptionAnalytics: () =>
    api.get('/admin/subscriptions/analytics/overview'),
  
  getRevenueAnalytics: () =>
    api.get('/admin/subscriptions/analytics/revenue'),
  
  getChurnAnalytics: () =>
    api.get('/admin/subscriptions/analytics/churn'),
  
  getConversionAnalytics: () =>
    api.get('/admin/subscriptions/analytics/conversion'),
};

// Tools API
export const toolsApi = {
  getTools: (params?: { page?: number; limit?: number; search?: string; status?: string }) =>
    api.get('/admin/tools', { params }),
  
  getTool: (id: string) =>
    api.get(`/admin/tools/${id}`),
  
  createTool: (data: any) =>
    api.post('/admin/tools', data),
  
  updateTool: (id: string, data: any) =>
    api.put(`/admin/tools/${id}`, data),
  
  deleteTool: (id: string) =>
    api.delete(`/admin/tools/${id}`),
  
  activateTool: (id: string) =>
    api.post(`/admin/tools/${id}/activate`),
  
  deactivateTool: (id: string) =>
    api.post(`/admin/tools/${id}/deactivate`),
  
  getToolUsage: (id: string) =>
    api.get(`/admin/tools/${id}/usage`),
  
  getToolAnalytics: (id: string) =>
    api.get(`/admin/tools/${id}/analytics`),
  
  getToolUsers: (id: string) =>
    api.get(`/admin/tools/${id}/users`),
};

// Visitors API
export const visitorsApi = {
  getVisitors: (params?: { page?: number; limit?: number; dateRange?: string }) =>
    api.get('/admin/visitors', { params }),
  
  getVisitorAnalytics: () =>
    api.get('/admin/visitors/analytics'),
  
  getGeographicData: () =>
    api.get('/admin/visitors/geographic'),
  
  getDemographicData: () =>
    api.get('/admin/visitors/demographic'),
  
  getBehaviorData: () =>
    api.get('/admin/visitors/behavior'),
  
  getTrafficSources: () =>
    api.get('/admin/visitors/sources'),
  
  getDeviceData: () =>
    api.get('/admin/visitors/devices'),
  
  exportVisitorData: (params?: { format?: string; dateRange?: string }) =>
    api.get('/admin/visitors/export', { params }),
};

// Reports API
export const reportsApi = {
  exportUsers: (params?: { format?: string; filters?: any }) =>
    api.get('/admin/reports/users', { params }),
  
  exportSubscriptions: (params?: { format?: string; filters?: any }) =>
    api.get('/admin/reports/subscriptions', { params }),
  
  exportRevenue: (params?: { format?: string; dateRange?: string }) =>
    api.get('/admin/reports/revenue', { params }),
  
  exportAnalytics: (params?: { format?: string; dateRange?: string }) =>
    api.get('/admin/reports/analytics', { params }),
  
  exportUsage: (params?: { format?: string; dateRange?: string }) =>
    api.get('/admin/reports/usage', { params }),
};

// System API
export const systemApi = {
  getSystemHealth: () =>
    api.get('/admin/system/health'),
  
  getSystemLogs: (params?: { page?: number; limit?: number; level?: string }) =>
    api.get('/admin/system/logs', { params }),
  
  getSystemPerformance: () =>
    api.get('/admin/system/performance'),
  
  getCacheStatus: () =>
    api.get('/admin/system/cache'),
  
  clearCache: () =>
    api.post('/admin/system/cache/clear'),
  
  getDatabaseStatus: () =>
    api.get('/admin/system/database'),
  
  setMaintenanceMode: (enabled: boolean) =>
    api.post('/admin/system/maintenance', { enabled }),
};

export default api;
