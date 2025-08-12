import express, { Application, Request, Response } from 'express';
import morgan from 'morgan';
import transcriptionRoutes from './routes/transcriptionRoutes';
import { errorHandler } from './middleware/errorHandler';
import { MESSAGES } from './constants/messages';

const app: Application = express();

app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req: Request, res: Response) => {
  res.send(MESSAGES.INFO.API_ROOT);
});

// Mount routes
app.use('/', transcriptionRoutes);

// Error handler
app.use(errorHandler);

export default app;