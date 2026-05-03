import { Router } from 'express';
import { NewsController } from '../controllers/news.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { Role } from '../enums/roles.enum';

const router = Router();
const controller = new NewsController();


router.get('/', controller.getAll.bind(controller));

// створення новини
router.post(
  '/',
  authMiddleware([Role.OWNER, Role.ADMIN]),
  controller.create.bind(controller)
);

export default router;