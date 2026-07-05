import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import config from './config/index';
import connectDatabase from './config/database';
import { errorHandler } from './middleware/errorHandler';

import authRoutes from './routes/auth.routes';
import hospitalRoutes from './routes/hospital.routes';
import bedRoutes from './routes/bed.routes';
import doctorRoutes from './routes/doctor.routes';
import ambulanceRoutes from './routes/ambulance.routes';
import emergencyRoutes from './routes/emergency.routes';
import aiRoutes from './routes/ai.routes';

const app = express();
const server = http.createServer(app);

const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true,
  },
});

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Smart Emergency Hospital Bed Availability and Patient Routing System API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/hospitals', hospitalRoutes);
app.use('/api/beds', bedRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/ambulances', ambulanceRoutes);
app.use('/api/emergency', emergencyRoutes);
app.use('/api/ai', aiRoutes);

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

app.use(errorHandler);

io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on('join', (room: string) => {
    socket.join(room);
    console.log(`Socket ${socket.id} joined room: ${room}`);
  });

  socket.on('leave', (room: string) => {
    socket.leave(room);
    console.log(`Socket ${socket.id} left room: ${room}`);
  });

  socket.on('emergency:update', (data) => {
    io.to(`hospital:${data.hospitalId}`).emit('emergency:new', data);
    io.to(`ambulance:${data.ambulanceId}`).emit('emergency:dispatch', data);
  });

  socket.on('bed:update', (data) => {
    io.to(`hospital:${data.hospitalId}`).emit('bed:availability', data);
  });

  socket.on('ambulance:location', (data) => {
    io.to(`emergency:${data.emergencyId}`).emit('ambulance:location', data);
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

const startServer = async () => {
  try {
    await connectDatabase();

    server.listen(config.PORT, () => {
      console.log(`\n=================================`);
      console.log(`  Server running on port ${config.PORT}`);
      console.log(`  Health: http://localhost:${config.PORT}/api/health`);
      console.log(`=================================\n`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export { app, server, io };
