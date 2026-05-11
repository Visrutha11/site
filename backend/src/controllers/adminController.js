import Product from '../models/Product.js';
import Order from '../models/Order.js';
import User from '../models/User.js';
import Class from '../models/Class.js';
import { asyncHandler } from '../middleware/errorHandler.js';

/**
 * Get comprehensive admin dashboard with all metrics
 */
export const getDashboard = asyncHandler(async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Get statistics
  const totalProducts = await Product.countDocuments();
  const totalClasses = await Class.countDocuments();
  const totalUsers = await User.countDocuments();
  const totalOrders = await Order.countDocuments();

  // Get orders data
  const orders = await Order.aggregate([
    {
      $group: {
        _id: null,
        totalRevenue: { $sum: '$orderSummary.total' },
        totalOrders: { $sum: 1 },
      },
    },
  ]);

  // Get today's orders
  const todayOrders = await Order.countDocuments({
    createdAt: { $gte: today },
  });

  // Get pending orders
  const pendingOrders = await Order.countDocuments({
    orderStatus: { $in: ['pending', 'confirmed'] },
  });

  // Top selling products
  const topProducts = await Order.aggregate([
    { $unwind: '$items' },
    {
      $group: {
        _id: '$items.productId',
        totalSold: { $sum: '$items.quantity' },
        revenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } },
      },
    },
    { $sort: { totalSold: -1 } },
    { $limit: 5 },
    {
      $lookup: {
        from: 'products',
        localField: '_id',
        foreignField: '_id',
        as: 'productDetails',
      },
    },
  ]);

  // Category wise sales
  const categorySales = await Order.aggregate([
    { $unwind: '$items' },
    {
      $lookup: {
        from: 'products',
        localField: 'items.productId',
        foreignField: '_id',
        as: 'product',
      },
    },
    { $unwind: '$product' },
    {
      $group: {
        _id: '$product.category',
        totalSold: { $sum: '$items.quantity' },
        revenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } },
      },
    },
    { $sort: { revenue: -1 } },
  ]);

  res.status(200).json({
    success: true,
    data: {
      summary: {
        totalProducts,
        totalClasses,
        totalUsers,
        totalOrders,
        totalRevenue: orders[0]?.totalRevenue || 0,
        todayOrders,
        pendingOrders,
      },
      topProducts,
      categorySales,
    },
  });
});

/**
 * Get all products with admin controls
 */
export const getAllProducts = asyncHandler(async (req, res) => {
  const { category, inStock, page = 1, limit = 10, search } = req.query;

  let query = {};

  if (category) {
    query.category = category;
  }

  if (inStock === 'true') {
    query.stock = { $gt: 0 };
  } else if (inStock === 'false') {
    query.stock = { $lte: 0 };
  }

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (page - 1) * limit;

  const products = await Product.find(query)
    .select('+stock +sku')
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Product.countDocuments(query);

  res.status(200).json({
    success: true,
    data: products,
    pagination: {
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
    },
  });
});

/**
 * Create a new product (admin only)
 */
export const createProduct = asyncHandler(async (req, res) => {
  const { name, description, category, price, discountPrice, stock, images, sku } = req.body;

  // Validate required fields
  if (!name || !category || !price || stock === undefined) {
    return res.status(400).json({
      success: false,
      message: 'Please provide all required fields: name, category, price, stock',
    });
  }

  const product = await Product.create({
    name,
    description,
    category,
    price,
    discountPrice: discountPrice || price,
    stock,
    images: images || [],
    sku: sku || `SKU-${Date.now()}`,
    isActive: true,
  });

  res.status(201).json({
    success: true,
    message: 'Product created successfully',
    data: product,
  });
});

/**
 * Update product details
 */
export const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  // Find and update product
  const product = await Product.findByIdAndUpdate(
    id,
    { $set: updates },
    { new: true, runValidators: true }
  );

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Product updated successfully',
    data: product,
  });
});

/**
 * Delete product
 */
export const deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const product = await Product.findByIdAndDelete(id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Product deleted successfully',
  });
});

/**
 * Get all orders with filters
 */
export const getAllOrders = asyncHandler(async (req, res) => {
  const { status, userId, page = 1, limit = 10, startDate, endDate } = req.query;

  let query = {};

  if (status) {
    query.orderStatus = status;
  }

  if (userId) {
    query.user = userId;
  }

  if (startDate || endDate) {
    query.createdAt = {};
    if (startDate) {
      query.createdAt.$gte = new Date(startDate);
    }
    if (endDate) {
      query.createdAt.$lte = new Date(endDate);
    }
  }

  const skip = (page - 1) * limit;

  const orders = await Order.find(query)
    .populate('user', 'firstName lastName email phoneNumber')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Order.countDocuments(query);

  res.status(200).json({
    success: true,
    data: orders,
    pagination: {
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
    },
  });
});

/**
 * Get order details with items
 */
export const getOrderDetails = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const order = await Order.findById(id)
    .populate('user', 'firstName lastName email phoneNumber address')
    .populate('items.productId', 'name price images category');

  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found',
    });
  }

  res.status(200).json({
    success: true,
    data: order,
  });
});

/**
 * Update order status
 */
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { orderStatus, trackingNumber } = req.body;

  const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

  if (!validStatuses.includes(orderStatus)) {
    return res.status(400).json({
      success: false,
      message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
    });
  }

  const order = await Order.findById(id);

  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found',
    });
  }

  // Update status and tracking
  order.orderStatus = orderStatus;
  if (trackingNumber) {
    order.trackingNumber = trackingNumber;
  }

  // Add to status history
  order.statusHistory.push({
    status: orderStatus,
    timestamp: new Date(),
  });

  await order.save();

  res.status(200).json({
    success: true,
    message: 'Order status updated successfully',
    data: order,
  });
});

/**
 * Get revenue analytics
 */
export const getRevenueAnalytics = asyncHandler(async (req, res) => {
  const { startDate, endDate, groupBy = 'day' } = req.query;

  let query = { paymentStatus: 'completed' };
  let dateFormat = '%Y-%m-%d'; // daily

  if (startDate) {
    query.createdAt = { $gte: new Date(startDate) };
  }

  if (endDate) {
    if (!query.createdAt) query.createdAt = {};
    query.createdAt.$lte = new Date(endDate);
  }

  if (groupBy === 'month') {
    dateFormat = '%Y-%m';
  } else if (groupBy === 'week') {
    dateFormat = '%Y-week-%U';
  }

  const analytics = await Order.aggregate([
    { $match: query },
    {
      $group: {
        _id: { $dateToString: { format: dateFormat, date: '$createdAt' } },
        totalRevenue: { $sum: '$orderSummary.total' },
        totalOrders: { $sum: 1 },
        averageOrderValue: { $avg: '$orderSummary.total' },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  res.status(200).json({
    success: true,
    data: analytics,
  });
});

/**
 * Get users for admin management
 */
export const getAllUsers = asyncHandler(async (req, res) => {
  const { role, page = 1, limit = 10, search } = req.query;

  let query = {};

  if (role) {
    query.role = role;
  }

  if (search) {
    query.$or = [
      { firstName: { $regex: search, $options: 'i' } },
      { lastName: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (page - 1) * limit;

  const users = await User.find(query)
    .select('-password')
    .skip(skip)
    .limit(parseInt(limit));

  const total = await User.countDocuments(query);

  res.status(200).json({
    success: true,
    data: users,
    pagination: {
      total,
      pages: Math.ceil(total / limit),
      currentPage: page,
    },
  });
});

/**
 * Update user role
 */
export const updateUserRole = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  const validRoles = ['customer', 'instructor', 'admin'];

  if (!validRoles.includes(role)) {
    return res.status(400).json({
      success: false,
      message: `Invalid role. Must be one of: ${validRoles.join(', ')}`,
    });
  }

  const user = await User.findByIdAndUpdate(
    id,
    { role },
    { new: true }
  ).select('-password');

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'User role updated successfully',
    data: user,
  });
});

/**
 * Get purchase analytics by user
 */
export const getPurchaseAnalytics = asyncHandler(async (req, res) => {
  const { limit = 10 } = req.query;

  const purchaseData = await Order.aggregate([
    {
      $group: {
        _id: '$user',
        totalSpent: { $sum: '$orderSummary.total' },
        totalOrders: { $sum: 1 },
        avgOrderValue: { $avg: '$orderSummary.total' },
      },
    },
    { $sort: { totalSpent: -1 } },
    { $limit: parseInt(limit) },
    {
      $lookup: {
        from: 'users',
        localField: '_id',
        foreignField: '_id',
        as: 'userDetails',
      },
    },
    {
      $project: {
        _id: 1,
        totalSpent: 1,
        totalOrders: 1,
        avgOrderValue: 1,
        userEmail: { $arrayElemAt: ['$userDetails.email', 0] },
        userName: {
          $concat: [
            { $arrayElemAt: ['$userDetails.firstName', 0] },
            ' ',
            { $arrayElemAt: ['$userDetails.lastName', 0] },
          ],
        },
      },
    },
  ]);

  res.status(200).json({
    success: true,
    data: purchaseData,
  });
});
