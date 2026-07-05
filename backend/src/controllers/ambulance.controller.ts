import { Request, Response, NextFunction } from 'express';
import Ambulance from '../models/Ambulance';
import { AppError } from '../middleware/errorHandler';

export const createAmbulance = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const ambulance = await Ambulance.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Ambulance created successfully',
      data: ambulance,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllAmbulances = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { status, hospitalId } = req.query;
    const filter: Record<string, unknown> = { isActive: true };

    if (status) filter.status = status;
    if (hospitalId) filter.hospitalId = hospitalId;

    const ambulances = await Ambulance.find(filter)
      .populate('hospitalId', 'name address')
      .sort({ status: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      data: ambulances,
    });
  } catch (error) {
    next(error);
  }
};

export const getAmbulanceById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const ambulance = await Ambulance.findById(req.params.id).populate('hospitalId', 'name address');
    if (!ambulance) {
      throw new AppError('Ambulance not found', 404);
    }

    res.status(200).json({
      success: true,
      data: ambulance,
    });
  } catch (error) {
    next(error);
  }
};

export const updateAmbulance = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const ambulance = await Ambulance.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!ambulance) {
      throw new AppError('Ambulance not found', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Ambulance updated successfully',
      data: ambulance,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAmbulance = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const ambulance = await Ambulance.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!ambulance) {
      throw new AppError('Ambulance not found', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Ambulance deactivated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const updateAmbulanceStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['available', 'busy', 'offline'].includes(status)) {
      throw new AppError('Invalid status. Must be: available, busy, or offline', 400);
    }

    const ambulance = await Ambulance.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!ambulance) {
      throw new AppError('Ambulance not found', 404);
    }

    res.status(200).json({
      success: true,
      message: `Ambulance status updated to ${status}`,
      data: ambulance,
    });
  } catch (error) {
    next(error);
  }
};

export const getNearbyAmbulances = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { latitude, longitude, maxDistance } = req.query;

    if (!latitude || !longitude) {
      throw new AppError('Latitude and longitude are required', 400);
    }

    const lat = parseFloat(latitude as string);
    const lng = parseFloat(longitude as string);
    const maxDist = parseInt(maxDistance as string) || 20000;

    const ambulances = await Ambulance.aggregate([
      {
        $geoNear: {
          near: {
            type: 'Point',
            coordinates: [lng, lat],
          },
          distanceField: 'distance',
          maxDistance: maxDist,
          spherical: true,
        },
      },
      {
        $match: {
          status: 'available',
          isActive: true,
        },
      },
      {
        $addFields: {
          distanceKm: { $divide: ['$distance', 1000] },
        },
      },
      {
        $sort: { distance: 1 },
      },
    ]);

    res.status(200).json({
      success: true,
      count: ambulances.length,
      data: ambulances,
    });
  } catch (error) {
    next(error);
  }
};
