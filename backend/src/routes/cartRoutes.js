import express from 'express';
import Cart from '../models/Cart.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

// Get cart
router.get(
  '/',
  authenticate,
  asyncHandler(async (req, res) => {
    let cart = await Cart.findOne({ user: req.user._id })
      .populate('items.product')
      .populate('classes.class');

    if (!cart) {
      cart = await Cart.create({ user: req.user._id });
    }

    res.status(200).json({ success: true, cart });
  })
);

// Add to cart
router.post(
  '/add-product',
  authenticate,
  asyncHandler(async (req, res) => {
    const { productId, quantity } = req.body;

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = await Cart.create({ user: req.user._id });
    }

    const existingItem = cart.items.find((item) => item.product.toString() === productId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }

    await cart.save();

    res.status(200).json({ success: true, cart });
  })
);

// Remove from cart
router.delete(
  '/remove-product/:productId',
  authenticate,
  asyncHandler(async (req, res) => {
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = cart.items.filter((item) => item.product.toString() !== req.params.productId);

    await cart.save();

    res.status(200).json({ success: true, cart });
  })
);

// Clear cart
router.delete(
  '/clear',
  authenticate,
  asyncHandler(async (req, res) => {
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = [];
    cart.classes = [];
    await cart.save();

    res.status(200).json({ success: true, message: 'Cart cleared' });
  })
);

export default router;
