// sql/seed.js
// Insère des données de départ : comptes staff (avec mot de passe hashé) et quelques chambres.
// Usage : node sql/seed.js

const bcrypt = require('bcryptjs');
const { pool } = require('../src/config/db');

async function seed() {
  try {
    // ---- Comptes staff ----
    const users = [
      { nom: 'Ndiaye', prenom: 'Papa Mbacke', email: 'admin@buursine.sn', password: 'admin123', role: 'admin' },
      { nom: 'Kane Thiam', prenom: 'Fatou', email: 'reception@buursine.sn', password: 'reception123', role: 'receptionniste' },
    ];

    for (const u of users) {
      const hashed = await bcrypt.hash(u.password, 10);
      await pool.query(
        `INSERT INTO users (nom, prenom, email, password, role)
         VALUES (?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE nom = VALUES(nom)`,
        [u.nom, u.prenom, u.email, hashed, u.role]
      );
    }
    console.log('✅ Utilisateurs staff insérés (admin@buursine.sn / admin123, reception@buursine.sn / reception123)');

    // ---- Chambres de départ ----
    const rooms = [
      { numero: '101', type: 'Standard', prix: 25000, capacite: 2, equipements: ['Climatisation', 'Wifi'], image: '/images/chambre1.jpg', description: 'Chambre standard confortable.' },
      { numero: '102', type: 'Confort', prix: 40000, capacite: 2, equipements: ['Climatisation', 'Wifi', 'Mini-bar'], image: '/images/chambre2.jpg', description: 'Chambre confort avec vue jardin.' },
      { numero: '201', type: 'Suite', prix: 75000, capacite: 4, equipements: ['Climatisation', 'Wifi', 'Salon privé'], image: '/images/chambre3.jpg', description: 'Suite spacieuse pour familles.' },
      { numero: '301', type: 'Suite Vue Lagune', prix: 120000, capacite: 2, equipements: ['Piscine', 'Vue lagune', 'Ponton privé'], image: '/images/chambre4.jpg', description: 'Suite d\'exception avec vue sur la lagune.' },
    ];

    for (const r of rooms) {
      await pool.query(
        `INSERT INTO rooms (numero, type, prix, capacite, statut, equipements, image, description)
         VALUES (?, ?, ?, ?, 'libre', ?, ?, ?)
         ON DUPLICATE KEY UPDATE numero = VALUES(numero)`,
        [r.numero, r.type, r.prix, r.capacite, JSON.stringify(r.equipements), r.image, r.description]
      );
    }
    console.log('✅ Chambres de départ insérées');

    process.exit(0);
  } catch (err) {
    console.error('❌ Erreur lors du seed :', err.message);
    process.exit(1);
  }
}

seed();
