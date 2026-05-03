import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware';
import { Role } from '../enums/roles.enum';
import { AnalyticsController } from '../controllers/analytics.controller';

const router = Router();
const controller = new AnalyticsController();


router.post(
  '/view/:establishmentId',
  authMiddleware(),
  controller.addView.bind(controller)
);

router.get(
  '/establishment/:id',
  authMiddleware([Role.OWNER, Role.ADMIN]),
  controller.getStats.bind(controller)
);

router.get(
  '/establishment/:id/daily',
  authMiddleware([Role.OWNER, Role.ADMIN]),
  controller.getViewsByDate.bind(controller)
);

router.get(
  '/global',
  authMiddleware([Role.SUPER_ADMIN]),
  controller.getGlobalStats.bind(controller)
);

export default router;