import { Router } from 'express';
import {
  createBed,
  getAllBeds,
  getBedById,
  updateBed,
  updateBedAvailability,
  deleteBed,
} from '../controllers/bed.controller';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../types/index';

const router = Router();

router.get('/', getAllBeds);
router.get('/:id', getBedById);

router.post('/', authenticate, authorize(UserRole.ADMIN, UserRole.HOSPITAL), createBed);
router.put('/:id', authenticate, authorize(UserRole.ADMIN, UserRole.HOSPITAL), updateBed);
router.patch('/:id/availability', authenticate, authorize(UserRole.ADMIN, UserRole.HOSPITAL), updateBedAvailability);
router.delete('/:id', authenticate, authorize(UserRole.ADMIN), deleteBed);

export default router;
