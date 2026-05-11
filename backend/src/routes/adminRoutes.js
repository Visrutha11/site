import express from 'express';
import {
  getDashboard,
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllOrders,
  getOrderDetails,
  updateOrderStatus,
  getRevenueAnalytics,
  getAllUsers,
  updateUserRole,
  getPurchaseAnalytics,
} from '../controllers/adminController.js';
import { authenticate, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Middleware to ensure admin access for all routes
router.use(authenticate, authorize('admin'));

// DASHBOARD ROUTES
router.get('/dashboard', getDashboard);

// PRODUCT MANAGEMENT ROUTES
router.get('/products', getAllProducts);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

// ORDER MANAGEMENT ROUTES
router.get('/orders', getAllOrders);
router.get('/orders/:id', getOrderDetails);
router.put('/orders/:id/status', updateOrderStatus);

// ANALYTICS ROUTES
router.get('/analytics/revenue', getRevenueAnalytics);
router.get('/analytics/purchases', getPurchaseAnalytics);

// USER MANAGEMENT ROUTES
router.get('/users', getAllUsers);
router.put('/users/:id/role', updateUserRole);

export default router;

