import { Router } from 'express';
import { ComplaintsController } from '../controllers/complaints.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { Role } from '../enums/roles.enum';
import { validate } from '../middlewares/validate.middleware';
import { complaintsValidator } from '../validators/complaints.validator';

const router = Router();
const controller = new ComplaintsController();

router.post(
  '/',
  authMiddleware(),
  validate(complaintsValidator.create),
  controller.create.bind(controller)
);

router.get(
  '/',
  authMiddleware([Role.ADMIN, Role.SUPER_ADMIN]),
  controller.getAll.bind(controller)
);

router.patch(
  '/:id',
  authMiddleware([Role.ADMIN, Role.SUPER_ADMIN]),
  validate(complaintsValidator.moderate),
  controller.moderate.bind(controller)
);

export default router;