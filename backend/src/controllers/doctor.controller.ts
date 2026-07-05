import { Request, Response, NextFunction } from 'express';
import Doctor from '../models/Doctor';
import Hospital from '../models/Hospital';
import { AppError } from '../middleware/errorHandler';

export const createDoctor = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { hospitalId } = req.body;

    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      throw new AppError('Hospital not found', 404);
    }

    const doctor = await Doctor.create(req.body);

    await Hospital.findByIdAndUpdate(hospitalId, {
      $push: { doctors: doctor._id },
    });

    res.status(201).json({
      success: true,
      message: 'Doctor created successfully',
      data: doctor,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllDoctors = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { hospitalId, specialization, availability, emergencyDuty } = req.query;
    const filter: Record<string, unknown> = { isActive: true };

    if (hospitalId) filter.hospitalId = hospitalId;
    if (specialization) filter.specialization = specialization;
    if (availability !== undefined) filter.availability = availability === 'true';
    if (emergencyDuty !== undefined) filter.emergencyDuty = emergencyDuty === 'true';

    const doctors = await Doctor.find(filter)
      .populate('hospitalId', 'name address')
      .sort({ experience: -1 });

    res.status(200).json({
      success: true,
      data: doctors,
    });
  } catch (error) {
    next(error);
  }
};

export const getDoctorById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate('hospitalId', 'name address phone');
    if (!doctor) {
      throw new AppError('Doctor not found', 404);
    }

    res.status(200).json({
      success: true,
      data: doctor,
    });
  } catch (error) {
    next(error);
  }
};

export const updateDoctor = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!doctor) {
      throw new AppError('Doctor not found', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Doctor updated successfully',
      data: doctor,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteDoctor = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!doctor) {
      throw new AppError('Doctor not found', 404);
    }

    await Hospital.findByIdAndUpdate(doctor.hospitalId, {
      $pull: { doctors: doctor._id },
    });

    res.status(200).json({
      success: true,
      message: 'Doctor deactivated successfully',
    });
  } catch (error) {
    next(error);
  }
};
