import { Router } from 'express';
import {
  createEmergencyRequest,
  getAllEmergencyRequests,
  getEmergencyById,
  assignResources,
  updateEmergencyStatus,
} from '../controllers/emergency.controller';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../types/index';

const router = Router();

router.post('/', authenticate, createEmergencyRequest);
router.get('/', authenticate, getAllEmergencyRequests);
router.get('/:id', authenticate, getEmergencyById);
router.patch('/:id/assign', authenticate, authorize(UserRole.ADMIN, UserRole.HOSPITAL), assignResources);
router.patch('/:id/status', authenticate, authorize(UserRole.ADMIN, UserRole.HOSPITAL, UserRole.AMBULANCE), updateEmergencyStatus);

export default router;
