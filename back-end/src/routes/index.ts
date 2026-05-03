import { Router } from 'express';

import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import establishmentRoutes from './establishment.routes';
import reviewRoutes from './review.routes';
import favoriteRoutes from './favorite.routes';
import pyachokRoutes from './pyachok.routes';
import newsRoutes from './news.routes';
import adminRoutes from './admin.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/establishments', establishmentRoutes);
router.use('/reviews', reviewRoutes);
router.use('/favorites', favoriteRoutes);
router.use('/pyachok', pyachokRoutes);
router.use('/news', newsRoutes);
router.use('/admin', adminRoutes);

export default router;