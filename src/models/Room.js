// src/models/Room.js
// Requêtes SQL brutes pour la table rooms.

const { pool } = require('../config/db');

// Convertit une ligne MySQL en objet correspondant au type Room du frontend
function formatRoom(row) {
  return {
    id: String(row.id),
    numero: row.numero,
    type: row.type,
    prix: Number(row.prix),
    capacite: row.capacite,
    statut: row.statut,
    equipements: typeof row.equipements === 'string' ? JSON.parse(row.equipements) : (row.equipements || []),
    image: row.image,
    description: row.description,
  };
}

async function findAll() {
  const [rows] = await pool.query('SELECT * FROM rooms ORDER BY numero ASC');
  return rows.map(formatRoom);
}

async function findById(id) {
  const [rows] = await pool.query('SELECT * FROM rooms WHERE id = ?', [id]);
  return rows[0] ? formatRoom(rows[0]) : null;
}

async function create({ numero, type, prix, capacite, statut, equipements, image, description }) {
  const [result] = await pool.query(
    `INSERT INTO rooms (numero, type, prix, capacite, statut, equipements, image, description)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [numero, type, prix, capacite, statut || 'libre', JSON.stringify(equipements || []), image, description]
  );
  return findById(result.insertId);
}

async function update(id, updates) {
  const fields = [];
  const values = [];

  const allowed = ['numero', 'type', 'prix', 'capacite', 'statut', 'equipements', 'image', 'description'];
  for (const key of allowed) {
    if (updates[key] !== undefined) {
      fields.push(`${key} = ?`);
      values.push(key === 'equipements' ? JSON.stringify(updates[key]) : updates[key]);
    }
  }

  if (fields.length === 0) return findById(id);

  values.push(id);
  await pool.query(`UPDATE rooms SET ${fields.join(', ')} WHERE id = ?`, values);
  return findById(id);
}

async function remove(id) {
  await pool.query('DELETE FROM rooms WHERE id = ?', [id]);
}

module.exports = { findAll, findById, create, update, remove };
