export type UserRole = 'patient' | 'hospital' | 'ambulance' | 'emergency_contact' | 'admin'

export type Gender = 'male' | 'female' | 'other'

export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-'

export type BedType = 'general' | 'icu' | 'nicu' | 'picu' | 'emergency' | 'operation_theatre' | 'recovery' | 'private' | 'deluxe'

export type BedStatus = 'available' | 'occupied' | 'maintenance' | 'reserved'

export type EmergencyType = 'cardiac' | 'stroke' | 'trauma' | 'respiratory' | 'neurological' | 'maternal' | 'pediatric' | 'burn' | 'poisoning' | 'other'

export type EmergencySeverity = 'critical' | 'urgent' | 'moderate' | 'low'

export type RequestStatus = 'pending' | 'accepted' | 'en_route' | 'arrived' | 'completed' | 'cancelled'

export type AmbulanceStatus = 'available' | 'en_route' | 'busy' | 'offline' | 'maintenance'

export type AmbulanceType = 'basic' | 'advanced' | 'mobile_icu' | 'helicopter'

export interface User {
  _id: string
  name: string
  email: string
  phone: string
  role: UserRole
  avatar?: string
  gender?: Gender
  bloodGroup?: BloodGroup
  dateOfBirth?: string
  address?: Address
  isVerified: boolean
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface Hospital {
  _id: string
  name: string
  email: string
  phone: string
  address: Address
  image?: string
  rating: number
  totalBeds: number
  availableBeds: number
  departments: string[]
  facilities: string[]
  beds: string[] | Bed[]
  doctors: string[] | Doctor[]
  ambulances: string[] | Ambulance[]
  isVerified: boolean
  isActive: boolean
  emergencyService: boolean
  establishedYear: number
  website?: string
  createdAt: string
  updatedAt: string
}

export interface Bed {
  _id: string
  hospitalId: string
  hospitalName: string
  bedNumber: string
  type: BedType
  status: BedStatus
  ward: string
  floor: number
  pricePerDay: number
  features: string[]
  lastMaintenance?: string
  createdAt: string
  updatedAt: string
}

export interface Doctor {
  _id: string
  userId?: string | User
  hospitalId: string | Hospital
  name: string
  email: string
  phone: string
  specialization: string
  department: string
  qualifications: string[]
  experience: number
  image?: string
  availability: {
    days: string[]
    startTime: string
    endTime: string
  }
  consultationFee: number
  rating: number
  isAvailable: boolean
  createdAt: string
  updatedAt: string
}

export interface Ambulance {
  _id: string
  hospitalId?: string | Hospital
  driverName: string
  driverPhone: string
  vehicleNumber: string
  type: AmbulanceType
  status: AmbulanceStatus
  currentLocation?: {
    lat: number
    lng: number
  }
  equipment: string[]
  isAvailable: boolean
  eta?: number
  createdAt: string
  updatedAt: string
}

export interface EmergencyRequest {
  _id: string
  userId: string | User
  patientName: string
  patientAge: number
  patientGender: Gender
  emergencyType: EmergencyType
  severity: EmergencySeverity
  description: string
  location: {
    lat: number
    lng: number
    address: string
  }
  hospitalId?: string | Hospital
  ambulanceId?: string | Ambulance
  status: RequestStatus
  assignedDoctor?: string | Doctor
  vitals?: {
    heartRate?: number
    bloodPressure?: string
    oxygenLevel?: number
    temperature?: number
    bloodSugar?: number
  }
  createdAt: string
  updatedAt: string
}

export interface Notification {
  _id: string
  userId: string | User
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error' | 'emergency'
  read: boolean
  link?: string
  createdAt: string
}

export interface AIRecommendation {
  _id: string
  userId?: string | User
  hospitalId?: string | Hospital
  emergencyType?: EmergencyType
  recommendedHospitals: {
    hospitalId: string | Hospital
    distance: number
    eta: number
    availableBeds: number
    matchScore: number
    reasons: string[]
  }[]
  severity: EmergencySeverity
  analysis: string
  createdAt: string
}

export interface HospitalDepartment {
  id: string
  name: string
  description: string
  icon: string
}

export interface HospitalFacility {
  id: string
  name: string
  icon: string
  available: boolean
}

export interface DashboardStats {
  totalHospitals: number
  totalBeds: number
  availableBeds: number
  occupiedBeds: number
  totalDoctors: number
  totalAmbulances: number
  activeEmergencies: number
  totalRequests: number
  pendingRequests: number
  completedRequests: number
}
