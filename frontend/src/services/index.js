import apiClient from './api';

export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (email, password) => apiClient.post('/auth/login', { email, password }),
  logout: () => {
    localStorage.removeItem('token');
  },
};

export const productService = {
  getProducts: (params) => apiClient.get('/products', { params }),
  getProduct: (id) => apiClient.get(`/products/${id}`),
  createProduct: (data) => apiClient.post('/products', data),
  updateProduct: (id, data) => apiClient.put(`/products/${id}`, data),
  deleteProduct: (id) => apiClient.delete(`/products/${id}`),
};

export const classService = {
  getClasses: (params) => apiClient.get('/classes', { params }),
  getClass: (id) => apiClient.get(`/classes/${id}`),
  createClass: (data) => apiClient.post('/classes', data),
  updateClass: (id, data) => apiClient.put(`/classes/${id}`, data),
  enrollClass: (id) => apiClient.post(`/classes/${id}/enroll`),
};

export const cartService = {
  getCart: () => apiClient.get('/cart'),
  addProduct: (productId, quantity) =>
    apiClient.post('/cart/add-product', { productId, quantity }),
  removeProduct: (productId) =>
    apiClient.delete(`/cart/remove-product/${productId}`),
  clearCart: () => apiClient.delete('/cart/clear'),
};

export const orderService = {
  createOrder: (data) => apiClient.post('/orders', data),
  getOrders: () => apiClient.get('/orders'),
  getOrder: (id) => apiClient.get(`/orders/${id}`),
  getAllOrders: (params) => apiClient.get('/admin/all', { params }),
  updateOrderStatus: (id, data) => apiClient.put(`/orders/${id}/status`, data),
};

export const paymentService = {
  createRazorpayOrder: (data) => apiClient.post('/payments/create-order', data),
  verifyPayment: (data) => apiClient.post('/payments/verify-payment', data),
};

export const userService = {
  getProfile: () => apiClient.get('/users/profile'),
  updateProfile: (data) => apiClient.put('/users/profile', data),
  addToWishlist: (productId) => apiClient.post(`/users/wishlist/add/${productId}`),
  removeFromWishlist: (productId) =>
    apiClient.delete(`/users/wishlist/remove/${productId}`),
};
