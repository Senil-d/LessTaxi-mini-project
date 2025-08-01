import mongoose from 'mongoose';

const dealSchema = new mongoose.Schema({
  location: {
    type: String,
    required: true,
    trim: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  reviews: {
    type: Number,
    default: 0
  },
  image: {
    type: String,
    required: true
  },
  features: {
    type: [String], 
    default: []
  },
  normalPrice: {
    type: String,
    required: true
  },
  discountedPrice: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  label: {
    type: String,
    trim: true
  },
  purchased: {
    type: Number,
    default: 0
  },
}, {
  timestamps: true 
});

const Deal = mongoose.model('Deal', dealSchema);
export default Deal;
