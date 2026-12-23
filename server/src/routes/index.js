import { Router } from 'express';
import authRoutes from './authRoutes.js';
import contentRoutes from './contentRoutes.js';
import { healthController } from '../controllers/healthController.js';
const router = Router();
router.get('/health', healthController);
router.use('/auth', authRoutes);
router.use('/content', contentRoutes);
export default router;
