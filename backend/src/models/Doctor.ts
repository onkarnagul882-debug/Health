import mongoose, { Schema } from 'mongoose';
import { IDoctor } from '../types/index';

const doctorSchema = new Schema<IDoctor>(
  {
    hospitalId: {
      type: Schema.Types.ObjectId,
      ref: 'Hospital',
      required: [true, 'Hospital ID is required'],
    },
    name: {
      type: String,
      required: [true, 'Doctor name is required'],
      trim: true,
    },
    image: {
      type: String,
    },
    specialization: {
      type: String,
      required: [true, 'Specialization is required'],
      trim: true,
    },
    experience: {
      type: Number,
      default: 0,
    },
    availability: {
      type: Boolean,
      default: true,
    },
    shiftTiming: {
      start: { type: String, required: true },
      end: { type: String, required: true },
    },
    emergencyDuty: {
      type: Boolean,
      default: false,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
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

doctorSchema.index({ hospitalId: 1, specialization: 1 });

const Doctor = mongoose.model<IDoctor>('Doctor', doctorSchema);
export default Doctor;
