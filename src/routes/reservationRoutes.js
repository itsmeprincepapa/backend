// src/routes/reservationRoutes.js

const express = require('express');
const router = express.Router();
const {
  create, getAll, suivi, accepter, refuser, checkIn, checkOut,
} = require('../controllers/reservationController');
const { protect } = require('../middlewares/authMiddleware');

// Routes publiques
router.post('/', create);                 // formulaire de réservation
router.get('/suivi', suivi);               // suivi par référence + téléphone

// Routes protégées (staff)
router.get('/', protect, getAll);
router.patch('/:id/accepter', protect, accepter);
router.patch('/:id/refuser', protect, refuser);
router.patch('/:id/checkin', protect, checkIn);
router.patch('/:id/checkout', protect, checkOut);

module.exports = router;
