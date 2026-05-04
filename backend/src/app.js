import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import apiRoutes from './routes/api.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || '*'
}));
app.use(morgan('dev'));
app.use(express.json());

app.use('/api', apiRoutes);

app.use(errorHandler);

export default app;
