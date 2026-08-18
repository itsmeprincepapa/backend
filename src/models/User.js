// src/models/User.js
// Requêtes SQL brutes pour la table users (staff : admin / réceptionniste).

const { pool } = require('../config/db');

// Ne renvoie jamais le champ password au reste de l'application
function formatUser(row) {
  return {
    id: String(row.id),
    nom: row.nom,
    prenom: row.prenom,
    email: row.email,
    role: row.role,
  };
}

async function findByEmail(email) {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0] || null; // renvoie la ligne complète (avec password) pour vérification du login
}

async function findById(id) {
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
  return rows[0] ? formatUser(rows[0]) : null;
}

async function update(id, updates) {
  const fields = [];
  const values = [];

  const allowed = ['nom', 'prenom', 'email'];
  for (const key of allowed) {
    if (updates[key] !== undefined) {
      fields.push(`${key} = ?`);
      values.push(updates[key]);
    }
  }

  if (fields.length === 0) return findById(id);

  values.push(id);
  await pool.query(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, values);
  return findById(id);
}

module.exports = { findByEmail, findById, update, formatUser };
