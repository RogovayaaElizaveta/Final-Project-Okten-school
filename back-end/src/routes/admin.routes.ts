import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { Role } from '../enums/roles.enum';

const router = Router();
const controller = new AdminController();


router.use(authMiddleware([Role.ADMIN, Role.SUPER_ADMIN]));


router.get('/establishments/pending', controller.getPending.bind(controller));
router.patch('/establishments/:id/approve', controller.approve.bind(controller));
router.patch('/establishments/:id/reject', controller.reject.bind(controller));


router.post('/owners', controller.createOwner.bind(controller));


router.patch('/users/:id/ban', controller.banUser.bind(controller));
router.patch('/users/:id/unban', controller.unbanUser.bind(controller));


router.get('/stats', controller.getStats.bind(controller));

export default router;