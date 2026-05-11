import express from 'express';
import Order from '../models/Order.js';
import { authenticate, authorize } from '../middleware/authMiddleware.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

// Create order
router.post(
  '/',
  authenticate,
  asyncHandler(async (req, res) => {
    const { items, shippingAddress, orderSummary } = req.body;

    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const order = await Order.create({
      orderId,
      user: req.user._id,
      items,
      shippingAddress,
      orderSummary,
      statusHistory: [
        {
          status: 'pending',
          notes: 'Order created',
        },
      ],
    });

    res.status(201).json({ success: true, order });
  })
);

// Get user orders
router.get(
  '/',
  authenticate,
  asyncHandler(async (req, res) => {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, orders });
  })
);

// Get single order
router.get(
  '/:id',
  authenticate,
  asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id).populate('items.product');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.status(200).json({ success: true, order });
  })
);

// Get all orders (Admin only)
router.get(
  '/admin/all',
  authenticate,
  authorize('admin'),
  asyncHandler(async (req, res) => {
    const { status, page = 1, limit = 10 } = req.query;

    let filter = {};
    if (status) filter.orderStatus = status;

    const skip = (page - 1) * limit;
    const orders = await Order.find(filter)
      .populate('user', 'firstName lastName email phoneNumber')
      .populate('items.product')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Order.countDocuments(filter);

    res.status(200).json({
      success: true,
      orders,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
      },
    });
  })
);

// Update order status (Admin only)
router.put(
  '/:id/status',
  authenticate,
  authorize('admin'),
  asyncHandler(async (req, res) => {
    const { status, trackingNumber, notes } = req.body;

    let order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.orderStatus = status;
    if (trackingNumber) order.trackingNumber = trackingNumber;

    order.statusHistory.push({
      status,
      notes,
    });

    if (status === 'delivered') {
      order.deliveredAt = new Date();
    }

    await order.save();

    res.status(200).json({ success: true, order });
  })
);

export default router;
