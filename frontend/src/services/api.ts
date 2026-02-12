import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Create axios instance
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    register: (data: any) => api.post('/auth/register', data),
    login: (data: any) => api.post('/auth/login', data),
};

// Products API
export const productsAPI = {
    getAll: (params?: any) => api.get('/products', { params }),
    getById: (id: string) => api.get(`/products/${id}`),
    create: (data: any) => api.post('/products', data),
    update: (id: string, data: any) => api.put(`/products/${id}`, data),
    delete: (id: string) => api.delete(`/products/${id}`),
    uploadImage: (file: File) => {
        const formData = new FormData();
        formData.append('file', file);
        return api.post('/products/upload-image', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
    },
};

// Orders API
export const ordersAPI = {
    create: (data: any) => api.post('/orders', data),
    getMyOrders: () => api.get('/orders/me'),
    getSellerOrders: () => api.get('/orders/seller'),
    getById: (id: string) => api.get(`/orders/${id}`),
};

// Admin API
export const adminAPI = {
    getAllUsers: () => api.get('/admin/users'),
    getAllOrders: () => api.get('/admin/orders'),
    getAllSellers: () => api.get('/admin/sellers'),
    toggleSellerBlock: (sellerId: string, block: boolean) =>
        api.put(`/admin/sellers/${sellerId}/block`, null, { params: { block } }),
};

export default api;
