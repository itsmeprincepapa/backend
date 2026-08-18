// src/controllers/dashboardController.js
// Correspond à src/types/dashboard.types.ts (DashboardStats) côté frontend.

const { pool } = require('../config/db');
const Reservation = require('../models/Reservation');

// GET /api/dashboard/stats (staff)
async function getStats(req, res, next) {
  try {
    // Taux d'occupation : % de chambres avec statut "occupee"
    const [[{ totalRooms }]] = await pool.query('SELECT COUNT(*) AS totalRooms FROM rooms');
    const [[{ occupiedRooms }]] = await pool.query(
      "SELECT COUNT(*) AS occupiedRooms FROM rooms WHERE statut = 'occupee'"
    );
    const tauxOccupation = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;

    // Revenus du jour : somme des montants des réservations créées aujourd'hui
    const [[{ revenusDuJour }]] = await pool.query(
      `SELECT COALESCE(SUM(montant), 0) AS revenusDuJour
       FROM reservations
       WHERE date_creation = CURDATE()`
    );

    // Réservations en attente de traitement
    const [[{ reservationsEnAttente }]] = await pool.query(
      "SELECT COUNT(*) AS reservationsEnAttente FROM reservations WHERE statut = 'en_attente'"
    );

    // Les 5 réservations les plus récentes
    const toutesReservations = await Reservation.findAll();
    const reservationsRecentes = toutesReservations.slice(0, 5);

    res.json({
      tauxOccupation,
      revenusDuJour: Number(revenusDuJour),
      reservationsEnAttente,
      reservationsRecentes,
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/dashboard/repartition-chambres (staff) — pour un graphique de répartition par statut
async function getRepartitionChambres(req, res, next) {
  try {
    const [rows] = await pool.query(
      'SELECT statut, COUNT(*) AS nombre FROM rooms GROUP BY statut'
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

module.exports = { getStats, getRepartitionChambres };
