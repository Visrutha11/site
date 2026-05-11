import express from 'express';
import Class from '../models/Class.js';
import { authenticate, authorize } from '../middleware/authMiddleware.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

// Get all classes
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const { category, minPrice, maxPrice, page = 1, limit = 10 } = req.query;

    let filter = {};

    if (category) filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }

    const skip = (page - 1) * limit;
    const classes = await Class.find(filter)
      .populate('instructor', 'firstName lastName profilePicture')
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Class.countDocuments(filter);

    res.status(200).json({
      success: true,
      classes,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
      },
    });
  })
);

// Get single class
router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const trainingClass = await Class.findById(req.params.id)
      .populate('instructor', 'firstName lastName profilePicture')
      .populate('reviews.userId', 'firstName lastName');

    if (!trainingClass) {
      return res.status(404).json({ message: 'Class not found' });
    }

    res.status(200).json({ success: true, class: trainingClass });
  })
);

// Create class (Instructor/Admin only)
router.post(
  '/',
  authenticate,
  authorize('instructor', 'admin'),
  asyncHandler(async (req, res) => {
    const { title, description, category, price, maxStudents, startDate, endDate } = req.body;

    const trainingClass = await Class.create({
      title,
      description,
      category,
      instructor: req.user._id,
      instructorName: `${req.user.firstName} ${req.user.lastName}`,
      price,
      maxStudents,
      startDate,
      endDate,
      ...req.body,
    });

    res.status(201).json({ success: true, class: trainingClass });
  })
);

// Update class (Instructor/Admin only)
router.put(
  '/:id',
  authenticate,
  authorize('instructor', 'admin'),
  asyncHandler(async (req, res) => {
    let trainingClass = await Class.findById(req.params.id);

    if (!trainingClass) {
      return res.status(404).json({ message: 'Class not found' });
    }

    if (trainingClass.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this class' });
    }

    trainingClass = await Class.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, class: trainingClass });
  })
);

// Enroll in class
router.post(
  '/:id/enroll',
  authenticate,
  asyncHandler(async (req, res) => {
    const trainingClass = await Class.findById(req.params.id);

    if (!trainingClass) {
      return res.status(404).json({ message: 'Class not found' });
    }

    if (trainingClass.enrolledStudents.includes(req.user._id)) {
      return res.status(400).json({ message: 'Already enrolled in this class' });
    }

    if (trainingClass.enrolledStudents.length >= trainingClass.maxStudents) {
      return res.status(400).json({ message: 'Class is full' });
    }

    trainingClass.enrolledStudents.push(req.user._id);
    await trainingClass.save();

    res.status(200).json({ success: true, message: 'Successfully enrolled in class' });
  })
);

export default router;
