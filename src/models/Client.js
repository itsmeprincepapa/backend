// src/models/Client.js
// Requêtes SQL brutes pour la table clients, avec l'historique des séjours joint.

const { pool } = require('../config/db');

function formatClient(row) {
  return {
    id: String(row.id),
    nom: row.nom,
    prenom: row.prenom,
    telephone: row.telephone,
    email: row.email,
  };
}

function formatSejour(row) {
  return {
    reservationId: String(row.reservation_id),
    dateArrivee: row.date_arrivee,
    dateDepart: row.date_depart,
    montant: Number(row.montant),
  };
}

// Récupère un client avec son historique de séjours (correspond au type Client du frontend)
async function attachHistorique(client) {
  const [rows] = await pool.query(
    'SELECT * FROM sejours_historique WHERE client_id = ? ORDER BY date_arrivee DESC',
    [client.id]
  );
  return { ...client, historique: rows.map(formatSejour) };
}

async function findAll() {
  const [rows] = await pool.query('SELECT * FROM clients ORDER BY nom ASC');
  const clients = rows.map(formatClient);
  return Promise.all(clients.map(attachHistorique));
}

async function findById(id) {
  const [rows] = await pool.query('SELECT * FROM clients WHERE id = ?', [id]);
  if (!rows[0]) return null;
  return attachHistorique(formatClient(rows[0]));
}

async function create({ nom, prenom, telephone, email }) {
  const [result] = await pool.query(
    'INSERT INTO clients (nom, prenom, telephone, email) VALUES (?, ?, ?, ?)',
    [nom, prenom, telephone, email]
  );
  return findById(result.insertId);
}

async function update(id, updates) {
  const fields = [];
  const values = [];

  const allowed = ['nom', 'prenom', 'telephone', 'email'];
  for (const key of allowed) {
    if (updates[key] !== undefined) {
      fields.push(`${key} = ?`);
      values.push(updates[key]);
    }
  }

  if (fields.length === 0) return findById(id);

  values.push(id);
  await pool.query(`UPDATE clients SET ${fields.join(', ')} WHERE id = ?`, values);
  return findById(id);
}

async function remove(id) {
  await pool.query('DELETE FROM clients WHERE id = ?', [id]);
}

module.exports = { findAll, findById, create, update, remove };
