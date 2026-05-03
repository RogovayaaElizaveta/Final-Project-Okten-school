import express from 'express';
import cors from 'cors';
import routes from './routes';
import { errorMiddleware } from './middlewares/error.middleware';
import { setupSwagger } from './docs/swagger';

export const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', routes);

setupSwagger(app);

app.use(errorMiddleware);