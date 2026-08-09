const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for user's notes
userSchema.virtual('notes', {
  ref: 'Note',
  localField: '_id',
  foreignField: 'owner',
  match: { isDeleted: false } // only populate non-deleted notes
});

module.exports = mongoose.model('User', userSchema);
