import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['CUSTOMER', 'BUSINESS'],
    required: true
  },
  tier: {
    type: String,
    required: true // e.g., 'BASIC', 'PREMIUM', 'STARTER', 'PRO'
  },
  price: {
    type: Number,
    required: true
  },
  benefits: [String],
  usageLimit: {
    type: Number, // For Business API keys
    default: 0
  },
  active: {
    type: Boolean,
    default: true
  }
});

const Subscription = mongoose.model('Subscription', subscriptionSchema);
export default Subscription;
