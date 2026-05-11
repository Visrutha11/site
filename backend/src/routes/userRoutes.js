import express from 'express';
import User from '../models/User.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

// Get user profile
router.get(
  '/profile',
  authenticate,
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id)
      .populate('enrolledClasses')
      .populate('wishlist');

    res.status(200).json({ success: true, user });
  })
);

// Update user profile
router.put(
  '/profile',
  authenticate,
  asyncHandler(async (req, res) => {
    const { firstName, lastName, phoneNumber, address } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        firstName,
        lastName,
        phoneNumber,
        address,
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, user });
  })
);

// Add to wishlist
router.post(
  '/wishlist/add/:productId',
  authenticate,
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (!user.wishlist.includes(req.params.productId)) {
      user.wishlist.push(req.params.productId);
      await user.save();
    }

    res.status(200).json({ success: true, message: 'Added to wishlist' });
  })
);

// Remove from wishlist
router.delete(
  '/wishlist/remove/:productId',
  authenticate,
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    user.wishlist = user.wishlist.filter((id) => id.toString() !== req.params.productId);
    await user.save();

    res.status(200).json({ success: true, message: 'Removed from wishlist' });
  })
);

export default router;
