import Subscription from '../models/Subscription.js';
import User from '../models/User.js';
import { sendSuccess, sendError } from '../utils/response.js';

export const getPlans = async (req, res) => {
  try {
    const plans = await Subscription.find({ active: true });
    sendSuccess(res, plans);
  } catch (err) {
    sendError(res, err);
  }
};

export const subscribe = async (req, res) => {
  try {
    const { planId } = req.body;
    const plan = await Subscription.findById(planId);
    if (!plan) return sendError(res, 'Plan not found', 404);

    const user = await User.findById(req.user.id);
    user.subscription = planId;
    user.role = plan.type === 'BUSINESS' ? 'BUSINESS' : user.role;
    await user.save();

    sendSuccess(res, user, `Successfully subscribed to ${plan.name}`);
  } catch (err) {
    sendError(res, err);
  }
};

// Admin only: Seed initial plans
export const seedPlans = async (req, res) => {
  try {
    const plans = [
      { name: 'Basic', type: 'CUSTOMER', tier: 'BASIC', price: 99, benefits: ['Standard Collections', '48hr Support'] },
      { name: 'Premium', type: 'CUSTOMER', tier: 'PREMIUM', price: 249, benefits: ['Exclusive Drops', '8K Assets', 'Priority Support'] },
      { name: 'API Starter', type: 'BUSINESS', tier: 'STARTER', price: 499, usageLimit: 100000, benefits: ['Read-only API', '99.9% SLA'] },
      { name: 'API Pro', type: 'BUSINESS', tier: 'PRO', price: 4999, usageLimit: 10000000, benefits: ['Full API Access', 'Custom Endpoints', 'Dedicated Infra'] }
    ];

    await Subscription.deleteMany({});
    const createdPlans = await Subscription.insertMany(plans);
    sendSuccess(res, createdPlans, 'Plans seeded successfully', 201);
  } catch (err) {
    sendError(res, err);
  }
};
