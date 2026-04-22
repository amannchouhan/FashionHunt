import User from '../models/User.js';
import Order from '../models/Order.js';
import ApiKey from '../models/ApiKey.js';
import { sendSuccess, sendError } from '../utils/response.js';

export const getAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeSubs = await User.countDocuments({ subscription: { $ne: null } });
    const totalRevenue = await Order.aggregate([
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    sendSuccess(res, {
      totalUsers,
      activeSubs,
      revenue: totalRevenue[0]?.total || 0,
      timestamp: new Date()
    });
  } catch (err) {
    sendError(res, err);
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().populate('subscription').select('-password');
    sendSuccess(res, users);
  } catch (err) {
    sendError(res, err);
  }
};
