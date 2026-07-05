import { Request, Response, NextFunction } from 'express';
import Hospital from '../models/Hospital';
import Bed from '../models/Bed';
import Doctor from '../models/Doctor';
import { AppError } from '../middleware/errorHandler';

export const createHospital = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const hospital = await Hospital.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Hospital created successfully',
      data: hospital,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllHospitals = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    const { search, department, minRating } = req.query;
    const filter: Record<string, unknown> = { isActive: true };

    if (search) {
      filter.name = { $regex: search as string, $options: 'i' };
    }
    if (department) {
      filter.departments = { $in: [department as string] };
    }
    if (minRating) {
      filter.rating = { $gte: parseFloat(minRating as string) };
    }

    const hospitals = await Hospital.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ rating: -1, name: 1 });

    const total = await Hospital.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: hospitals,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getHospitalById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const hospital = await Hospital.findById(req.params.id).populate('doctors');
    if (!hospital) {
      throw new AppError('Hospital not found', 404);
    }

    res.status(200).json({
      success: true,
      data: hospital,
    });
  } catch (error) {
    next(error);
  }
};

export const updateHospital = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const hospital = await Hospital.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!hospital) {
      throw new AppError('Hospital not found', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Hospital updated successfully',
      data: hospital,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteHospital = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const hospital = await Hospital.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!hospital) {
      throw new AppError('Hospital not found', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Hospital deactivated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getNearbyHospitals = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { latitude, longitude, maxDistance, bedType } = req.query;

    if (!latitude || !longitude) {
      throw new AppError('Latitude and longitude are required', 400);
    }

    const lat = parseFloat(latitude as string);
    const lng = parseFloat(longitude as string);
    const maxDist = parseInt(maxDistance as string) || 10000;

    const hospitals = await Hospital.aggregate([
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
        $match: { isActive: true },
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

    let result = hospitals;

    if (bedType) {
      const bedTypeKey = bedType as string;
      result = hospitals.filter((h) => {
        const beds = h.beds?.[bedTypeKey];
        return beds && beds.available > 0;
      });
    }

    res.status(200).json({
      success: true,
      count: result.length,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getHospitalBeds = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { hospitalId } = req.params;
    const beds = await Bed.find({ hospitalId, isActive: true });

    res.status(200).json({
      success: true,
      data: beds,
    });
  } catch (error) {
    next(error);
  }
};

export const getHospitalDoctors = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { hospitalId } = req.params;
    const { specialization, availability } = req.query;

    const filter: Record<string, unknown> = { hospitalId, isActive: true };
    if (specialization) filter.specialization = specialization;
    if (availability !== undefined) filter.availability = availability === 'true';

    const doctors = await Doctor.find(filter).sort({ experience: -1 });

    res.status(200).json({
      success: true,
      data: doctors,
    });
  } catch (error) {
    next(error);
  }
};
