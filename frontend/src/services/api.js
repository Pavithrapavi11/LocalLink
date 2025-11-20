import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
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

// Auth API
export const authAPI = {
  sendOTP: (phone, userType) => api.post('/auth/send-otp', { phone, userType }),
  verifyOTP: (phone, otp) => api.post('/auth/verify-otp', { phone, otp }),
  completeProfile: (data) => api.post('/auth/complete-profile', data),
  getCurrentUser: () => api.get('/auth/me')
};

// Vendor API
export const vendorAPI = {
  getVendors: (params) => api.get('/vendors', { params }),
  getVendorById: (id) => api.get(`/vendors/${id}`),
  getMyProfile: () => api.get('/vendors/my/profile'),
  createOrUpdate: (formData) => api.post('/vendors', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteImage: (imageUrl) => api.delete('/vendors/image', { data: { imageUrl } })
};

// Review API
export const reviewAPI = {
  createReview: (data) => api.post('/reviews', data),
  getVendorReviews: (vendorId) => api.get(`/reviews/vendor/${vendorId}`),
  deleteReview: (reviewId) => api.delete(`/reviews/${reviewId}`)
};

// Category API
export const categoryAPI = {
  getCategories: () => api.get('/categories'),
  seedCategories: () => api.post('/categories/seed')
};

export default api;
