import { Request, Response, NextFunction } from 'express';
import { AppError } from '../middleware/errorHandler';
import {
  getHospitalRecommendations,
  calculateSeverity,
  predictBedOccupancy,
} from '../services/ai.service';

export const recommendHospital = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { latitude, longitude, disease, bedType, patientId } = req.body;

    if (!latitude || !longitude || !disease) {
      throw new AppError('Latitude, longitude, and disease are required', 400);
    }

    const recommendations = await getHospitalRecommendations({
      latitude,
      longitude,
      disease,
      bedType,
      patientId,
    });

    const summary = {
      totalHospitalsFound: recommendations.length,
      topScore: recommendations.length > 0 ? recommendations[0].aiScore : 0,
      topHospital: recommendations.length > 0 ? recommendations[0].name : null,
      averageScore:
        recommendations.length > 0
          ? parseFloat(
              (
                recommendations.reduce((sum, r) => sum + r.aiScore, 0) / recommendations.length
              ).toFixed(2)
            )
          : 0,
    };

    res.status(200).json({
      success: true,
      message: 'AI recommendations generated successfully',
      data: {
        recommendations,
        summary,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const calculateSeverityScore = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { type, description, age, hasExistingConditions } = req.body;

    if (!type || !description) {
      throw new AppError('Emergency type and description are required', 400);
    }

    const result = calculateSeverity({ type, description, age, hasExistingConditions });

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const predictBedAvailability = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { hospitalId } = req.body;

    const predictions = await predictBedOccupancy(hospitalId);

    res.status(200).json({
      success: true,
      message: 'Bed occupancy predictions generated',
      data: predictions,
    });
  } catch (error) {
    next(error);
  }
};
