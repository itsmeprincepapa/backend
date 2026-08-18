// src/app.js
// Configuration de l'application Express : middlewares globaux + montage des routes.

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const roomRoutes = require('./routes/roomRoutes');
const clientRoutes = require('./routes/clientRoutes');
const reservationRoutes = require('./routes/reservationRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

const app = express();

// ---- Middlewares globaux ----
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
}));
app.use(express.json());

// ---- Route de test ----
app.get('/', (req, res) => {
  res.json({ message: 'API Hotel Buur Sine — opérationnelle.' });
});

// ---- Montage des routes ----
app.use('/api/auth', authRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/dashboard', dashboardRoutes);

// ---- Gestion des erreurs (toujours en dernier) ----
app.use(notFound);
app.use(errorHandler);

module.exports = app;
