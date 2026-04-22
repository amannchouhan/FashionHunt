import mongoose from 'mongoose';

const designSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['T-SHIRT', 'HOODIE', 'OVERSIZED'],
    required: true
  },
  text: {
    type: String,
    trim: true
  },
  textColor: {
    type: String,
    default: '#FFFFFF'
  },
  imageUrl: {
    type: String // Path to uploaded image
  },
  placement: {
    type: String,
    enum: ['FRONT', 'BACK', 'BOTH'],
    default: 'FRONT'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Design = mongoose.model('Design', designSchema);
export default Design;
