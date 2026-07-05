import { Document, Types } from 'mongoose';

export enum UserRole {
  PATIENT = 'patient',
  HOSPITAL = 'hospital',
  AMBULANCE = 'ambulance',
  ADMIN = 'admin',
  EMERGENCY_CONTACT = 'emergency_contact',
}

export interface IUser extends Document {
  _id: Types.ObjectId;
  role: UserRole;
  name: string;
  email: string;
  phone: string;
  password: string;
  location?: {
    type: 'Point';
    coordinates: [number, number];
  };
  address?: string;
  image?: string;
  emergencyContacts?: Array<{
    name: string;
    phone: string;
    relation: string;
  }>;
  isActive: boolean;
  createdAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IBedCount {
  total: number;
  available: number;
}

export interface IHospital extends Document {
  _id: Types.ObjectId;
  name: string;
  address: string;
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  image?: string;
  images?: string[];
  rating: number;
  departments: string[];
  facilities: string[];
  doctors?: Types.ObjectId[];
  beds: {
    ICU: IBedCount;
    general: IBedCount;
    emergency: IBedCount;
    oxygen: IBedCount;
    ventilator: IBedCount;
  };
  waitTimes: {
    average: number;
    emergency: number;
  };
  contactInfo: {
    phone: string;
    email: string;
    website?: string;
  };
  isActive: boolean;
  createdAt: Date;
}

export interface IIcuDetails {
  ventilatorAvailable: boolean;
  dialysisAvailable: boolean;
  monitorType: string;
}

export interface IBed extends Document {
  _id: Types.ObjectId;
  hospitalId: Types.ObjectId;
  type: 'ICU' | 'general' | 'emergency' | 'oxygen' | 'ventilator';
  total: number;
  available: number;
  ratePerDay: number;
  icuDetails?: IIcuDetails;
  isActive: boolean;
  createdAt: Date;
}

export interface IShiftTiming {
  start: string;
  end: string;
}

export interface IDoctor extends Document {
  _id: Types.ObjectId;
  hospitalId: Types.ObjectId;
  name: string;
  image?: string;
  specialization: string;
  experience: number;
  availability: boolean;
  shiftTiming: IShiftTiming;
  emergencyDuty: boolean;
  phone: string;
  email: string;
  isActive: boolean;
  createdAt: Date;
}

export interface IAmbulance extends Document {
  _id: Types.ObjectId;
  name: string;
  driverName: string;
  driverPhone: string;
  vehicleNumber: string;
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  status: 'available' | 'busy' | 'offline';
  hospitalId?: Types.ObjectId;
  equipment: string[];
  isActive: boolean;
  createdAt: Date;
}

export type EmergencyStatus = 'pending' | 'accepted' | 'inProgress' | 'completed' | 'rejected';

export interface IEmergencyRequest extends Document {
  _id: Types.ObjectId;
  patientId: Types.ObjectId;
  patientName: string;
  type: string;
  description: string;
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  status: EmergencyStatus;
  hospitalId?: Types.ObjectId;
  ambulanceId?: Types.ObjectId;
  doctorId?: Types.ObjectId;
  bedType?: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  aiScore?: number;
  createdAt: Date;
}

export interface INotification extends Document {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  type: string;
  title: string;
  message: string;
  data?: Record<string, unknown>;
  read: boolean;
  createdAt: Date;
}

export interface IHospitalRecommendation {
  hospitalId: string;
  score: number;
  reason: string;
  distance: number;
  aiScore: number;
}

export interface IAIRecommendation extends Document {
  _id: Types.ObjectId;
  patientId: Types.ObjectId;
  disease: string;
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  recommendations: IHospitalRecommendation[];
  createdAt: Date;
}

export interface AuthRequest {
  userId: string;
  userRole: UserRole;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthRequest;
    }
  }
}
