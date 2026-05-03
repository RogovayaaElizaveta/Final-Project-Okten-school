import { Router } from 'express';
import { ReviewController } from '../controllers/review.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();
const controller = new ReviewController();


router.get('/establishment/:establishmentId', controller.getByEstablishment.bind(controller));


router.post('/:establishmentId', authMiddleware(), controller.create.bind(controller));


router.delete('/:id', authMiddleware(), controller.delete.bind(controller));

export default router;