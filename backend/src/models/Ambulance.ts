import mongoose, { Schema } from 'mongoose';
import { IAmbulance } from '../types/index';

const ambulanceSchema = new Schema<IAmbulance>(
  {
    name: {
      type: String,
      required: [true, 'Ambulance name is required'],
      trim: true,
    },
    driverName: {
      type: String,
      required: [true, 'Driver name is required'],
      trim: true,
    },
    driverPhone: {
      type: String,
      required: [true, 'Driver phone is required'],
      trim: true,
    },
    vehicleNumber: {
      type: String,
      required: [true, 'Vehicle number is required'],
      trim: true,
      unique: true,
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
    status: {
      type: String,
      enum: ['available', 'busy', 'offline'],
      default: 'available',
    },
    hospitalId: {
      type: Schema.Types.ObjectId,
      ref: 'Hospital',
    },
    equipment: [
      {
        type: String,
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

ambulanceSchema.index({ location: '2dsphere' });

const Ambulance = mongoose.model<IAmbulance>('Ambulance', ambulanceSchema);
export default Ambulance;
