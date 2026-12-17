import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import reportRoutes from './routes/reportRoutes.js';

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || true }));
app.use(express.json());
app.get('/', (_req, res) => res.json({ message: 'Smart Waste Management API is running.' }));
app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);
app.use((err, _req, res, _next) => res.status(500).json({ message: err.message || 'Server error.' }));
const PORT = process.env.PORT || 5000;
connectDB().then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)));
