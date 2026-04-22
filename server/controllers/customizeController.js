import Design from '../models/Design.js';
import { sendSuccess, sendError } from '../utils/response.js';

export const saveDesign = async (req, res) => {
  try {
    const { type, text, textColor, placement } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const design = new Design({
      user: req.user.id,
      type,
      text,
      textColor,
      imageUrl,
      placement
    });

    await design.save();
    sendSuccess(res, design, 'Design saved successfully', 201);
  } catch (err) {
    sendError(res, err);
  }
};

export const getMyDesigns = async (req, res) => {
  try {
    const designs = await Design.find({ user: req.user.id }).sort('-createdAt');
    sendSuccess(res, designs);
  } catch (err) {
    sendError(res, err);
  }
};

export const getDesignById = async (req, res) => {
  try {
    const design = await Design.findById(req.params.id);
    if (!design) return sendError(res, 'Design not found', 404);
    sendSuccess(res, design);
  } catch (err) {
    sendError(res, err);
  }
};
