import { Router } from 'express';
import { EstablishmentController } from '../controllers/establishment.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { Role } from '../enums/roles.enum';

const router = Router();
const controller = new EstablishmentController();

router.get('/', controller.getAll.bind(controller));
router.get('/:id', controller.getById.bind(controller));

router.post(
  '/',
  authMiddleware([Role.USER, Role.OWNER]),
  controller.create.bind(controller)
);

router.put('/:id', authMiddleware([Role.OWNER]), controller.update.bind(controller));
router.delete('/:id', authMiddleware([Role.OWNER]), controller.delete.bind(controller));

router.patch('/:id/moderate', authMiddleware([Role.ADMIN]), controller.moderate.bind(controller));


router.get('/:id/stats', authMiddleware([Role.OWNER, Role.ADMIN]), controller.getStats.bind(controller));

export default router;