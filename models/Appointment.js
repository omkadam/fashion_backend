import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  clientName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  serviceType: {
    type: String,
    required: true,
    enum: ['Personal Styling', 'Wardrobe Consultation', 'Shopping Assistance', 'Event Styling', 'Virtual Consultation']
  },
  preferredDate: {
    type: Date,
    required: true
  },
  preferredTime: {
    type: String,
    required: true
  },
  budget: {
    type: String,
    enum: ['< ₹10k', '₹10k - ₹25k', '₹25k - ₹50k', '> ₹50k']
  },
  message: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    default: 'pending'
  },
  notes: {
    type: String,
    default: ''
  }
}, { timestamps: true });

export default mongoose.model('Appointment', appointmentSchema);
