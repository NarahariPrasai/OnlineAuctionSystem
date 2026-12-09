import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import pool from './config/db.js';
import errorHandler from './middleware/errorHandler.js';
import ApiError from './utils/ApiError.js';
import { sendSuccess } from './utils/response.js';
import authRoutes from './modules/auth/auth.routes.js';

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());



app.get('/api/v1/health', async (req, res) => {
  const [rows] = await pool.query(
    'SELECT 1 AS ok, @@version AS mysql_version, @@session.time_zone AS time_zone'
  );
  sendSuccess(res, rows[0], 'API and database are running');
});

app.use('/api/v1/auth', authRoutes);

app.use((req, res, next) => {
  next(new ApiError(404, 'NOT_FOUND', 'Route not found'));
});

app.use(errorHandler);

export default app;