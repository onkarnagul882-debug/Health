import { Request, Response, NextFunction } from 'express';
import Bed from '../models/Bed';
import Hospital from '../models/Hospital';
import { AppError } from '../middleware/errorHandler';

export const createBed = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { hospitalId, type, total, available, ratePerDay, icuDetails } = req.body;

    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      throw new AppError('Hospital not found', 404);
    }

    const existingBed = await Bed.findOne({ hospitalId, type, isActive: true });
    if (existingBed) {
      throw new AppError(`Bed type '${type}' already exists for this hospital`, 400);
    }

    const bed = await Bed.create({ hospitalId, type, total, available, ratePerDay, icuDetails });

    if (hospital.beds && hospital.beds[type as keyof typeof hospital.beds]) {
      await Hospital.findByIdAndUpdate(hospitalId, {
        [`beds.${type}.total`]: total,
        [`beds.${type}.available`]: available,
      });
    }

    res.status(201).json({
      success: true,
      message: 'Bed created successfully',
      data: bed,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllBeds = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { hospitalId, type, availability } = req.query;
    const filter: Record<string, unknown> = { isActive: true };

    if (hospitalId) filter.hospitalId = hospitalId;
    if (type) filter.type = type;
    if (availability === 'available') filter.available = { $gt: 0 };
    if (availability === 'full') filter.available = 0;

    const beds = await Bed.find(filter).populate('hospitalId', 'name address');

    res.status(200).json({
      success: true,
      data: beds,
    });
  } catch (error) {
    next(error);
  }
};

export const getBedById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const bed = await Bed.findById(req.params.id).populate('hospitalId', 'name address phone');
    if (!bed) {
      throw new AppError('Bed not found', 404);
    }

    res.status(200).json({
      success: true,
      data: bed,
    });
  } catch (error) {
    next(error);
  }
};

export const updateBed = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const bed = await Bed.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!bed) {
      throw new AppError('Bed not found', 404);
    }

    if (req.body.total !== undefined || req.body.available !== undefined) {
      const updatedBed = await Bed.findById(bed._id);
      if (updatedBed) {
        await Hospital.findByIdAndUpdate(bed.hospitalId, {
          [`beds.${updatedBed.type}.total`]: updatedBed.total,
          [`beds.${updatedBed.type}.available`]: updatedBed.available,
        });
      }
    }

    res.status(200).json({
      success: true,
      message: 'Bed updated successfully',
      data: bed,
    });
  } catch (error) {
    next(error);
  }
};

export const updateBedAvailability = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { available, operation } = req.body;

    const bed = await Bed.findById(id);
    if (!bed) {
      throw new AppError('Bed not found', 404);
    }

    let newAvailable: number;

    if (operation === 'increase') {
      newAvailable = Math.min(bed.available + (available || 1), bed.total);
    } else if (operation === 'decrease') {
      newAvailable = Math.max(bed.available - (available || 1), 0);
    } else {
      newAvailable = available !== undefined ? available : bed.available;
    }

    newAvailable = Math.max(0, Math.min(newAvailable, bed.total));

    const updatedBed = await Bed.findByIdAndUpdate(
      id,
      { available: newAvailable },
      { new: true }
    );

    await Hospital.findByIdAndUpdate(bed.hospitalId, {
      [`beds.${bed.type}.available`]: newAvailable,
    });

    res.status(200).json({
      success: true,
      message: 'Bed availability updated successfully',
      data: updatedBed,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteBed = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const bed = await Bed.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!bed) {
      throw new AppError('Bed not found', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Bed deactivated successfully',
    });
  } catch (error) {
    next(error);
  }
};
