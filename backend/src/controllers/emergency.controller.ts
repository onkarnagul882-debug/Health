import { Request, Response, NextFunction } from 'express';
import EmergencyRequest from '../models/EmergencyRequest';
import Hospital from '../models/Hospital';
import Ambulance from '../models/Ambulance';
import Doctor from '../models/Doctor';
import { AppError } from '../middleware/errorHandler';
import { calculateSeverity } from '../services/ai.service';
import { smartDispatchAmbulance } from '../services/ambulance.service';
import {
  createNotification,
  notifyEmergencyTeam,
  sendPushNotification,
  sendSMSNotification,
} from '../services/notification.service';

export const createEmergencyRequest = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { patientId, patientName, type, description, location, bedType } = req.body;

    if (!req.user) {
      throw new AppError('Authentication required', 401);
    }

    const severityResult = calculateSeverity({
      type,
      description,
    });

    const priority = severityResult.level;

    const emergency = await EmergencyRequest.create({
      patientId: patientId || req.user.userId,
      patientName,
      type,
      description,
      location,
      status: 'pending',
      bedType: bedType || 'emergency',
      priority,
      aiScore: severityResult.score,
    });

    let ambulanceResult = null;
    if (location && location.coordinates) {
      try {
        ambulanceResult = await smartDispatchAmbulance({
          patientId: patientId || req.user.userId,
          emergencyId: emergency._id.toString(),
          patientLatitude: location.coordinates[1],
          patientLongitude: location.coordinates[0],
          patientPhone: req.body.phone || '',
          patientName,
          emergencyType: type,
        });
      } catch (error) {
        console.error('Ambulance dispatch error:', error);
      }
    }

    await createNotification({
      userId: patientId || req.user.userId,
      type: 'emergency_created',
      title: 'Emergency Request Created',
      message: `Your emergency request has been submitted. Priority: ${priority}. Severity Score: ${severityResult.score}/10.`,
      data: {
        emergencyId: emergency._id,
        severity: severityResult,
        ambulanceResult,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Emergency request created successfully',
      data: {
        emergency,
        severity: severityResult,
        ambulance: ambulanceResult,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getAllEmergencyRequests = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { status, priority, hospitalId, userId } = req.query;
    const filter: Record<string, unknown> = {};

    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (hospitalId) filter.hospitalId = hospitalId;
    if (userId) filter.patientId = userId;
    else if (req.user?.userRole === 'patient') {
      filter.patientId = req.user.userId;
    }

    const emergencies = await EmergencyRequest.find(filter)
      .populate('patientId', 'name phone')
      .populate('hospitalId', 'name address')
      .populate('ambulanceId', 'name vehicleNumber driverName')
      .populate('doctorId', 'name specialization')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: emergencies,
    });
  } catch (error) {
    next(error);
  }
};

export const getEmergencyById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const emergency = await EmergencyRequest.findById(req.params.id)
      .populate('patientId', 'name phone')
      .populate('hospitalId', 'name address contactInfo')
      .populate('ambulanceId', 'name vehicleNumber driverName driverPhone')
      .populate('doctorId', 'name specialization phone');

    if (!emergency) {
      throw new AppError('Emergency request not found', 404);
    }

    res.status(200).json({
      success: true,
      data: emergency,
    });
  } catch (error) {
    next(error);
  }
};

export const assignResources = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { hospitalId, ambulanceId, doctorId, bedType, status } = req.body;

    const emergency = await EmergencyRequest.findById(id);
    if (!emergency) {
      throw new AppError('Emergency request not found', 404);
    }

    const updateData: Record<string, unknown> = {};

    if (hospitalId) {
      const hospital = await Hospital.findById(hospitalId);
      if (!hospital) throw new AppError('Hospital not found', 404);
      updateData.hospitalId = hospitalId;
    }

    if (ambulanceId) {
      const ambulance = await Ambulance.findById(ambulanceId);
      if (!ambulance) throw new AppError('Ambulance not found', 404);
      await Ambulance.findByIdAndUpdate(ambulanceId, { status: 'busy' });
      updateData.ambulanceId = ambulanceId;
    }

    if (doctorId) {
      const doctor = await Doctor.findById(doctorId);
      if (!doctor) throw new AppError('Doctor not found', 404);
      updateData.doctorId = doctorId;
    }

    if (bedType) updateData.bedType = bedType;
    if (status) updateData.status = status;

    const updated = await EmergencyRequest.findByIdAndUpdate(id, updateData, { new: true });

    if (status === 'accepted' || status === 'inProgress') {
      await createNotification({
        userId: emergency.patientId.toString(),
        type: `emergency_${status}`,
        title: `Emergency Request ${status.charAt(0).toUpperCase() + status.slice(1)}`,
        message: `Your emergency request has been ${status}. ${
          hospitalId ? 'Resources have been assigned.' : ''
        }`,
        data: {
          emergencyId: id,
          ...updateData,
        },
      });

      if (hospitalId) {
        const hospital = await Hospital.findById(hospitalId);
        if (hospital?.contactInfo?.phone) {
          await sendSMSNotification(
            emergency.patientName,
            `Your emergency has been ${status} at ${hospital.name}. Contact: ${hospital.contactInfo.phone}`
          );
        }
      }
    }

    res.status(200).json({
      success: true,
      message: 'Resources assigned successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const updateEmergencyStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'accepted', 'inProgress', 'completed', 'rejected'];
    if (!validStatuses.includes(status)) {
      throw new AppError(`Invalid status. Must be one of: ${validStatuses.join(', ')}`, 400);
    }

    const emergency = await EmergencyRequest.findById(id);
    if (!emergency) {
      throw new AppError('Emergency request not found', 404);
    }

    emergency.status = status;
    await emergency.save();

    if (status === 'completed' && emergency.ambulanceId) {
      await Ambulance.findByIdAndUpdate(emergency.ambulanceId, { status: 'available' });
    }

    await createNotification({
      userId: emergency.patientId.toString(),
      type: `emergency_${status}`,
      title: `Emergency Status: ${status}`,
      message: `Your emergency request status has been updated to '${status}'.`,
      data: {
        emergencyId: id,
        status,
      },
    });

    res.status(200).json({
      success: true,
      message: `Emergency status updated to ${status}`,
      data: emergency,
    });
  } catch (error) {
    next(error);
  }
};
