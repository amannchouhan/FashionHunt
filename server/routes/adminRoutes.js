import express from 'express';
import { getAnalytics, getAllUsers } from '../controllers/adminController.js';
import { protect, authorize } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/analytics', protect, authorize('ADMIN'), getAnalytics);
router.get('/users', protect, authorize('ADMIN'), getAllUsers);

export default router;
