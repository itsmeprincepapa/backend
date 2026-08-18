// src/config/db.js
// Pool de connexions MySQL, réutilisé par tous les modèles.
// Un pool évite d'ouvrir/fermer une connexion à chaque requête.

const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Petite vérification au démarrage pour échouer vite si la config est mauvaise
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connexion à MySQL réussie');
    connection.release();
  } catch (err) {
    console.error('❌ Impossible de se connecter à MySQL :', err.message);
    process.exit(1);
  }
}

module.exports = { pool, testConnection };
