import express from 'express';
import { errorHandler } from './middleware/error-handler.ts';
import { notFound } from './middleware/not-found.ts';
import { apiRouter } from './routes/index.ts';


export const app = express();

app.disable('x-powered-by');
app.use(express.json());
app.use('/api', apiRouter);
app.use(notFound);
app.use(errorHandler);
