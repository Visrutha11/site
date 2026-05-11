import express from 'express';
import Order from '../models/Order.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { createRazorpayOrder, verifyRazorpayPayment } from '../services/paymentService.js';

const router = express.Router();

// Create Razorpay order
router.post(
  '/create-order',
  authenticate,
  asyncHandler(async (req, res) => {
    const { orderId, amount } = req.body;

    if (!orderId || !amount) {
      return res.status(400).json({ message: 'Order ID and amount are required' });
    }

    const razorpayOrder = await createRazorpayOrder(amount, orderId);

    res.status(200).json({
      success: true,
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  })
);

// Verify payment
router.post(
  '/verify-payment',
  authenticate,
  asyncHandler(async (req, res) => {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, orderId } = req.body;

    const isSignatureValid = await verifyRazorpayPayment(
      razorpayPaymentId,
      razorpayOrderId,
      razorpaySignature
    );

    if (!isSignatureValid) {
      return res.status(400).json({ success: false, message: 'Invalid payment signature' });
    }

    // Update order status
    const order = await Order.findOne({ orderId });
    if (order) {
      order.paymentStatus = 'completed';
      order.orderStatus = 'confirmed';
      order.paymentDetails = {
        razorpayOrderId,
        razorpayPaymentId,
      };
      order.statusHistory.push({
        status: 'confirmed',
        notes: 'Payment received',
      });
      await order.save();
    }

    res.status(200).json({
      success: true,
      message: 'Payment verified successfully',
      order,
    });
  })
);

export default router;
