import { Router } from 'express';
import {
  recommendHospital,
  calculateSeverityScore,
  predictBedAvailability,
} from '../controllers/ai.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

router.post('/recommend', authenticate, recommendHospital);
router.post('/severity', authenticate, calculateSeverityScore);
router.post('/predict-beds', authenticate, predictBedAvailability);

export default router;
