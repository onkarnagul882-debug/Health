import { Router } from 'express';
import {
  createHospital,
  getAllHospitals,
  getHospitalById,
  updateHospital,
  deleteHospital,
  getNearbyHospitals,
  getHospitalBeds,
  getHospitalDoctors,
} from '../controllers/hospital.controller';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../types/index';

const router = Router();

router.get('/nearby', getNearbyHospitals);

router.get('/', getAllHospitals);
router.get('/:id', getHospitalById);
router.get('/:hospitalId/beds', getHospitalBeds);
router.get('/:hospitalId/doctors', getHospitalDoctors);

router.post('/', authenticate, authorize(UserRole.ADMIN, UserRole.HOSPITAL), createHospital);
router.put('/:id', authenticate, authorize(UserRole.ADMIN, UserRole.HOSPITAL), updateHospital);
router.delete('/:id', authenticate, authorize(UserRole.ADMIN), deleteHospital);

export default router;
