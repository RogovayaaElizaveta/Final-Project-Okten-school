import { Router } from 'express';
import { FavoriteController } from '../controllers/favorite.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { favoritesValidator } from '../validators/favorites.validator';

const router = Router();
const controller = new FavoriteController();

router.post(
  '/',
  authMiddleware(),
  validate(favoritesValidator.add),
  controller.add.bind(controller)
);

router.delete(
  '/',
  authMiddleware(),
  validate(favoritesValidator.remove),
  controller.remove.bind(controller)
);

router.get(
  '/me',
  authMiddleware(),
  controller.getMy.bind(controller)
);

export default router;