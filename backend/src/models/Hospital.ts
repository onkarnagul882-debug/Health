import mongoose, { Schema } from 'mongoose';
import { IHospital } from '../types/index';

const hospitalSchema = new Schema<IHospital>(
  {
    name: {
      type: String,
      required: [true, 'Hospital name is required'],
      trim: true,
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true,
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        required: true,
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },
    image: {
      type: String,
    },
    images: [
      {
        type: String,
      },
    ],
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    departments: [
      {
        type: String,
      },
    ],
    facilities: [
      {
        type: String,
      },
    ],
    doctors: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Doctor',
      },
    ],
    beds: {
      ICU: {
        total: { type: Number, default: 0 },
        available: { type: Number, default: 0 },
      },
      general: {
        total: { type: Number, default: 0 },
        available: { type: Number, default: 0 },
      },
      emergency: {
        total: { type: Number, default: 0 },
        available: { type: Number, default: 0 },
      },
      oxygen: {
        total: { type: Number, default: 0 },
        available: { type: Number, default: 0 },
      },
      ventilator: {
        total: { type: Number, default: 0 },
        available: { type: Number, default: 0 },
      },
    },
    waitTimes: {
      average: { type: Number, default: 0 },
      emergency: { type: Number, default: 0 },
    },
    contactInfo: {
      phone: { type: String, required: true },
      email: { type: String, required: true },
      website: { type: String },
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

hospitalSchema.index({ location: '2dsphere' });

const Hospital = mongoose.model<IHospital>('Hospital', hospitalSchema);
export default Hospital;
