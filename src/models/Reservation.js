// src/models/Reservation.js
// Requêtes SQL brutes pour la table reservations.

const { pool } = require('../config/db');
const Room = require('./Room');
const { genererReference } = require('../utils/generateReference');
const { calculerNombreNuits, calculerMontant } = require('../utils/reservationCalculs');

function formatReservation(row) {
  return {
    id: String(row.id),
    reference: row.reference,
    clientId: row.client_id !== null ? String(row.client_id) : null,
    roomId: String(row.room_id),
    nomClient: row.nom_client,
    telephoneClient: row.telephone_client,
    emailClient: row.email_client,
    dateArrivee: row.date_arrivee,
    dateDepart: row.date_depart,
    montant: Number(row.montant),
    statut: row.statut,
    dateCreation: row.date_creation,
  };
}

async function findAll() {
  const [rows] = await pool.query('SELECT * FROM reservations ORDER BY created_at DESC');
  return rows.map(formatReservation);
}

async function findById(id) {
  const [rows] = await pool.query('SELECT * FROM reservations WHERE id = ?', [id]);
  return rows[0] ? formatReservation(rows[0]) : null;
}

// Recherche publique utilisée par la page /suivi : référence + téléphone
async function findByReferenceAndPhone(reference, telephone) {
  const telephoneNettoye = telephone.replace(/\s/g, '');
  const [rows] = await pool.query(
    `SELECT * FROM reservations
     WHERE LOWER(TRIM(reference)) = LOWER(TRIM(?))
       AND REPLACE(telephone_client, ' ', '') = ?`,
    [reference, telephoneNettoye]
  );
  return rows[0] ? formatReservation(rows[0]) : null;
}

// Création publique (formulaire de réservation, sans connexion requise)
async function create({ roomId, nomClient, telephoneClient, emailClient, dateArrivee, dateDepart }) {
  const room = await Room.findById(roomId);
  if (!room) {
    const err = new Error('Chambre introuvable');
    err.statusCode = 404;
    throw err;
  }

  const nbNuits = calculerNombreNuits(dateArrivee, dateDepart);
  const montant = calculerMontant(room.prix, nbNuits);
  const reference = genererReference();
  const dateCreation = new Date().toISOString().slice(0, 10);

  const [result] = await pool.query(
    `INSERT INTO reservations
      (reference, client_id, room_id, nom_client, telephone_client, email_client,
       date_arrivee, date_depart, montant, statut, date_creation)
     VALUES (?, NULL, ?, ?, ?, ?, ?, ?, ?, 'en_attente', ?)`,
    [reference, roomId, nomClient, telephoneClient, emailClient, dateArrivee, dateDepart, montant, dateCreation]
  );

  return findById(result.insertId);
}

async function updateStatut(id, statut) {
  await pool.query('UPDATE reservations SET statut = ? WHERE id = ?', [statut, id]);
  return findById(id);
}

// Check-in : réservation -> en_cours, chambre -> occupee
async function checkIn(id) {
  const reservation = await findById(id);
  if (!reservation) return null;
  await Room.update(reservation.roomId, { statut: 'occupee' });
  return updateStatut(id, 'en_cours');
}

// Check-out : réservation -> terminee, chambre -> en_nettoyage
async function checkOut(id) {
  const reservation = await findById(id);
  if (!reservation) return null;
  await Room.update(reservation.roomId, { statut: 'en_nettoyage' });
  return updateStatut(id, 'terminee');
}

module.exports = {
  findAll,
  findById,
  findByReferenceAndPhone,
  create,
  updateStatut,
  checkIn,
  checkOut,
};
