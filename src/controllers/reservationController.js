// src/controllers/reservationController.js

const Reservation = require('../models/Reservation');

// POST /api/reservations (public — formulaire de réservation, sans connexion)
async function create(req, res, next) {
  try {
    const { roomId, nomClient, telephoneClient, emailClient, dateArrivee, dateDepart } = req.body;

    if (!roomId || !nomClient || !telephoneClient || !emailClient || !dateArrivee || !dateDepart) {
      return res.status(400).json({ message: 'Tous les champs sont requis.' });
    }

    const reservation = await Reservation.create({
      roomId, nomClient, telephoneClient, emailClient, dateArrivee, dateDepart,
    });

    res.status(201).json({ reservation, reference: reservation.reference });
  } catch (err) {
    next(err);
  }
}

// GET /api/reservations (staff)
async function getAll(req, res, next) {
  try {
    const reservations = await Reservation.findAll();
    res.json(reservations);
  } catch (err) {
    next(err);
  }
}

// GET /api/reservations/suivi?reference=RES-4821&telephone=771234567 (public)
async function suivi(req, res, next) {
  try {
    const { reference, telephone } = req.query;

    if (!reference || !telephone) {
      return res.status(400).json({ message: 'Paramètres requis : reference, telephone.' });
    }

    const reservation = await Reservation.findByReferenceAndPhone(reference, telephone);
    if (!reservation) {
      return res.status(404).json({ message: 'Aucune réservation trouvée avec ces informations.' });
    }

    res.json(reservation);
  } catch (err) {
    next(err);
  }
}

// PATCH /api/reservations/:id/accepter (staff)
async function accepter(req, res, next) {
  try {
    const reservation = await Reservation.updateStatut(req.params.id, 'confirmee');
    res.json(reservation);
  } catch (err) {
    next(err);
  }
}

// PATCH /api/reservations/:id/refuser (staff)
async function refuser(req, res, next) {
  try {
    const reservation = await Reservation.updateStatut(req.params.id, 'refusee');
    res.json(reservation);
  } catch (err) {
    next(err);
  }
}

// PATCH /api/reservations/:id/checkin (staff)
async function checkIn(req, res, next) {
  try {
    const reservation = await Reservation.checkIn(req.params.id);
    if (!reservation) return res.status(404).json({ message: 'Réservation introuvable.' });
    res.json(reservation);
  } catch (err) {
    next(err);
  }
}

// PATCH /api/reservations/:id/checkout (staff)
async function checkOut(req, res, next) {
  try {
    const reservation = await Reservation.checkOut(req.params.id);
    if (!reservation) return res.status(404).json({ message: 'Réservation introuvable.' });
    res.json(reservation);
  } catch (err) {
    next(err);
  }
}

module.exports = { create, getAll, suivi, accepter, refuser, checkIn, checkOut };
