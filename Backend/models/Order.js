// backend/models/Order.js
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  items: [{
    product: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'Product' 
    },
    name: String,
    quantity: Number,
    price: Number,
    image: String
  }],
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zip: String,
    country: String
  },
  paymentMethod: { 
    type: String, 
    required: true 
  },
  paymentResult: {
    id: String,
    status: String,
    updateTime: String
  },
  itemsPrice: { 
    type: Number, 
    required: true 
  },
  taxPrice: { 
    type: Number, 
    required: true 
  },
  shippingPrice: { 
    type: Number, 
    required: true 
  },
  totalPrice: { 
    type: Number, 
    required: true 
  },
  isPaid: { 
    type: Boolean, 
    default: false 
  },
  paidAt: Date,
  isDelivered: { 
    type: Boolean, 
    default: false 
  },
  deliveredAt: Date,
  status: { 
    type: String, 
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);