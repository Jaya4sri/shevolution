const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: false // Make required if you need it during registration
  },
  phone: {
    type: String,
    required: false
  },
  password: {
    type: String,
    required: true
  },
  periodCycleDays: {
    type: Number,
    default: 28
  },
  profilePicUrl: {
    type: String,
    default: '' // Optional - default can be a placeholder image path
  },
  activity: [
    {
      date: {
        type: Date,
        required: true
      },
      isPeriod: {
        type: Boolean,
        default: false
      }
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Optionally add methods or statics here if needed

module.exports = mongoose.model('User', UserSchema);
