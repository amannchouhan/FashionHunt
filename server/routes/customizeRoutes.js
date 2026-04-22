import express from 'express';
import { saveDesign, getMyDesigns, getDesignById } from '../controllers/customizeController.js';
import { protect } from '../middlewares/authMiddleware.js';
import upload from '../middlewares/uploadMiddleware.js';

const router = express.Router();

router.post('/', protect, upload.single('image'), saveDesign);
router.get('/my', protect, getMyDesigns);
router.get('/:id', protect, getDesignById);

export default router;
