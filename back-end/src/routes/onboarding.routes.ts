import { Router } from 'express';
import { OnboardingController } from '../controllers/onboarding.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();
const controller = new OnboardingController();

//  показ попереджень при першому запуску
router.get(
  '/warnings',
  controller.getWarnings.bind(controller)
);

//  підтвердження 18+
router.post(
  '/confirm-age',
  authMiddleware(),
  controller.confirmAge.bind(controller)
);

//  прийняття умов
router.post(
  '/accept-terms',
  authMiddleware(),
  controller.acceptTerms.bind(controller)
);


router.get(
  '/status',
  authMiddleware(),
  controller.status.bind(controller)
);

export default router;