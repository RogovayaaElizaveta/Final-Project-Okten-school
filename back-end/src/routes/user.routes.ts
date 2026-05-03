import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { Role } from '../enums/roles.enum';

const router = Router();
const controller = new UserController();

router.get('/me', authMiddleware(), controller.getProfile.bind(controller));
router.put('/me', authMiddleware(), controller.updateProfile.bind(controller));

router.get('/', authMiddleware([Role.ADMIN, Role.SUPER_ADMIN]), controller.getAllUsers.bind(controller));

router.patch('/:id/ban', authMiddleware([Role.ADMIN]), controller.banUser.bind(controller));
router.patch('/:id/unban', authMiddleware([Role.ADMIN]), controller.unbanUser.bind(controller));

export default router;