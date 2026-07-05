import { Router } from 'express';
import {
  createAmbulance,
  getAllAmbulances,
  getAmbulanceById,
  updateAmbulance,
  deleteAmbulance,
  updateAmbulanceStatus,
  getNearbyAmbulances,
} from '../controllers/ambulance.controller';
import { authenticate, authorize } from '../middleware/auth';
import { UserRole } from '../types/index';

const router = Router();

router.get('/nearby', getNearbyAmbulances);

router.get('/', getAllAmbulances);
router.get('/:id', getAmbulanceById);

router.post('/', authenticate, authorize(UserRole.ADMIN, UserRole.HOSPITAL), createAmbulance);
router.put('/:id', authenticate, authorize(UserRole.ADMIN, UserRole.HOSPITAL), updateAmbulance);
router.patch('/:id/status', authenticate, authorize(UserRole.ADMIN, UserRole.HOSPITAL, UserRole.AMBULANCE), updateAmbulanceStatus);
router.delete('/:id', authenticate, authorize(UserRole.ADMIN), deleteAmbulance);

export default router;
