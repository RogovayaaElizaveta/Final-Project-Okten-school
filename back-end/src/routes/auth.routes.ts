import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { validate } from '../middlewares/validate.middleware';
import { authValidator } from '../validators/auth.validator';

const router = Router();
const controller = new AuthController();

router.post('/register', validate(authValidator.register), controller.register.bind(controller));
router.post('/login', validate(authValidator.login), controller.login.bind(controller));

router.post('/refresh', controller.refresh.bind(controller));
router.post('/logout', controller.logout.bind(controller));

export default router;