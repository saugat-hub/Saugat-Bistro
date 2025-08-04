import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import userRouter from './routes/userRoutes.js';
import productRouter from './routes/productRoutes.js';
import reservationRouter from './routes/reservations.js';
import tableRouter from './routes/tables.js';
import contactRouter from './routes/contactRoutes.js';
import { connectDB } from './config/db.js';

dotenv.config();

// Connect to database
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/reservations', reservationRouter);
app.use('/api/tables', tableRouter);
app.use('/api/contact', contactRouter);

// Health check
app.get('/', (req, res) => {
  res.send('API working');
});

// Serve uploaded files
app.use('/uploads', express.static('uploads'));

// Start server always
const PORT = process.env.PORT || 5005;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

export default app;
