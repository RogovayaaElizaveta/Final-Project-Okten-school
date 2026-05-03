import { Router } from 'express';
import { PyachokController } from '../controllers/pyachok.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();
const controller = new PyachokController();


router.get('/', authMiddleware(), controller.getAll.bind(controller));


router.post('/', authMiddleware(), controller.create.bind(controller));


router.delete('/:id', authMiddleware(), controller.delete.bind(controller));

export default router;