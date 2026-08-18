// sql/initDb.js
// Exécute le fichier schema.sql pour créer la base et les tables.
// Usage : npm run db:init

const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();

async function initDb() {
  const schemaPath = path.join(__dirname, 'schema.sql');
  const schema = fs.readFileSync(schemaPath, 'utf8');

  // Connexion sans préciser de base (le script la crée lui-même avec CREATE DATABASE)
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    multipleStatements: true,
  });

  try {
    console.log('⏳ Exécution de schema.sql ...');
    await connection.query(schema);
    console.log('✅ Base de données et tables créées avec succès.');
  } catch (err) {
    console.error('❌ Erreur lors de la création du schéma :', err.message);
  } finally {
    await connection.end();
  }
}

initDb();
