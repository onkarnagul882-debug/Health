import mongoose, { Schema } from 'mongoose';
import { IBed } from '../types/index';

const bedSchema = new Schema<IBed>(
  {
    hospitalId: {
      type: Schema.Types.ObjectId,
      ref: 'Hospital',
      required: [true, 'Hospital ID is required'],
    },
    type: {
      type: String,
      enum: ['ICU', 'general', 'emergency', 'oxygen', 'ventilator'],
      required: [true, 'Bed type is required'],
    },
    total: {
      type: Number,
      required: [true, 'Total beds count is required'],
      min: 0,
    },
    available: {
      type: Number,
      required: [true, 'Available beds count is required'],
      min: 0,
    },
    ratePerDay: {
      type: Number,
      default: 0,
    },
    icuDetails: {
      ventilatorAvailable: { type: Boolean, default: false },
      dialysisAvailable: { type: Boolean, default: false },
      monitorType: { type: String },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

bedSchema.index({ hospitalId: 1, type: 1 });

const Bed = mongoose.model<IBed>('Bed', bedSchema);
export default Bed;
