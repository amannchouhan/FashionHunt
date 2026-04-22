import express from 'express';
import { getPlans, subscribe, seedPlans } from '../controllers/subscriptionController.js';
import { protect, authorize } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', getPlans);
router.post('/subscribe', protect, subscribe);
router.post('/seed', protect, authorize('ADMIN'), seedPlans);

export default router;
