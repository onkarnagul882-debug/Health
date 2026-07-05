import { Router } from 'express';
import {
  createDoctor,
  getAllDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
} from '../controllers/doctor.controller';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../types/index';

const router = Router();

router.get('/', getAllDoctors);
router.get('/:id', getDoctorById);

router.post('/', authenticate, authorize(UserRole.ADMIN, UserRole.HOSPITAL), createDoctor);
router.put('/:id', authenticate, authorize(UserRole.ADMIN, UserRole.HOSPITAL), updateDoctor);
router.delete('/:id', authenticate, authorize(UserRole.ADMIN), deleteDoctor);

export default router;
