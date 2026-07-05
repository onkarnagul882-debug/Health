import mongoose, { Schema } from 'mongoose';
import { IEmergencyRequest } from '../types/index';

const emergencyRequestSchema = new Schema<IEmergencyRequest>(
  {
    patientId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Patient ID is required'],
    },
    patientName: {
      type: String,
      required: [true, 'Patient name is required'],
      trim: true,
    },
    type: {
      type: String,
      required: [true, 'Emergency type is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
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
    status: {
      type: String,
      enum: ['pending', 'accepted', 'inProgress', 'completed', 'rejected'],
      default: 'pending',
    },
    hospitalId: {
      type: Schema.Types.ObjectId,
      ref: 'Hospital',
    },
    ambulanceId: {
      type: Schema.Types.ObjectId,
      ref: 'Ambulance',
    },
    doctorId: {
      type: Schema.Types.ObjectId,
      ref: 'Doctor',
    },
    bedType: {
      type: String,
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
    },
    aiScore: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

emergencyRequestSchema.index({ location: '2dsphere' });
emergencyRequestSchema.index({ status: 1, createdAt: -1 });

const EmergencyRequest = mongoose.model<IEmergencyRequest>('EmergencyRequest', emergencyRequestSchema);
export default EmergencyRequest;
