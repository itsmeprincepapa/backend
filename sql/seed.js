// sql/seed.js
// Insère des données de départ : comptes staff (avec mot de passe hashé) et quelques chambres.
// Usage : node sql/seed.js

const bcrypt = require("bcryptjs");
const { pool } = require("../src/config/db");

async function seed() {
  try {
    // ---- Comptes staff ----
    const users = [
      {
        nom: "Ndiaye",
        prenom: "Papa Mbacke",
        email: "admin@buursine.sn",
        password: "admin123",
        role: "admin",
      },
      {
        nom: "Kane Thiam",
        prenom: "Fatou",
        email: "reception@buursine.sn",
        password: "reception123",
        role: "receptionniste",
      },
    ];

    for (const u of users) {
      const hashed = await bcrypt.hash(u.password, 10);
      await pool.query(
        `INSERT INTO users (nom, prenom, email, password, role)
         VALUES (?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE nom = VALUES(nom)`,
        [u.nom, u.prenom, u.email, hashed, u.role],
      );
    }
    console.log(
      "✅ Utilisateurs staff insérés (admin@buursine.sn / admin123, reception@buursine.sn / reception123)",
    );

    // ---- Chambres de départ (mêmes données que l'ancien mockRooms.ts du frontend,
    //      pour utiliser les vraies images déjà présentes dans public/images/) ----
    const rooms = [
      {
        numero: "101",
        type: "Standard",
        prix: 35000,
        capacite: 2,
        equipements: ["Climatisation", "Wifi"],
        image: "/images/chambre-standard-1.jpg",
        description: "Chambre confortable avec vue sur le jardin tropical.",
      },
      {
        numero: "102",
        type: "Standard",
        prix: 35000,
        capacite: 2,
        equipements: ["Climatisation", "Wifi"],
        image: "/images/chambre-standard-2.jpg",
        description: null,
      },
      {
        numero: "201",
        type: "Confort",
        prix: 55000,
        capacite: 3,
        equipements: ["Climatisation", "Wifi", "Mini-bar", "Terrasse"],
        image: "/images/chambre-confort-1.jpg",
        description:
          "Chambre spacieuse avec terrasse privée donnant sur la lagune.",
      },
      {
        numero: "202",
        type: "Confort",
        prix: 55000,
        capacite: 3,
        equipements: ["Climatisation", "Wifi", "Mini-bar"],
        image: "/images/chambre-confort-2.jpg",
        description: null,
      },
      {
        numero: "301",
        type: "Suite",
        prix: 85000,
        capacite: 4,
        equipements: [
          "Climatisation",
          "Wifi",
          "Mini-bar",
          "Salon privé",
          "Baignoire",
        ],
        image: "/images/suite-1.jpg",
        description:
          "Suite élégante avec salon séparé, idéale pour les familles.",
      },
      {
        numero: "401",
        type: "Suite Vue Lagune",
        prix: 120000,
        capacite: 2,
        equipements: [
          "Climatisation",
          "Wifi",
          "Ponton privé",
          "Vue lagune",
          "Piscine partagée",
        ],
        image: "/images/suite-lagune-1.jpg",
        description:
          "Les pieds dans l'eau : accès direct à la lagune depuis votre ponton privé.",
      },
      {
        numero: "402",
        type: "Suite Vue Lagune",
        prix: 120000,
        capacite: 2,
        equipements: ["Climatisation", "Wifi", "Ponton privé", "Vue lagune"],
        image: "/images/suite-lagune-2.jpg",
        description: null,
      },
    ];

    for (const r of rooms) {
      await pool.query(
        `INSERT INTO rooms (numero, type, prix, capacite, statut, equipements, image, description)
         VALUES (?, ?, ?, ?, 'libre', ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           type = VALUES(type),
           prix = VALUES(prix),
           capacite = VALUES(capacite),
           equipements = VALUES(equipements),
           image = VALUES(image),
           description = VALUES(description)`,
        [
          r.numero,
          r.type,
          r.prix,
          r.capacite,
          JSON.stringify(r.equipements),
          r.image,
          r.description,
        ],
      );
    }
    console.log("✅ Chambres de départ insérées");

    process.exit(0);
  } catch (err) {
    console.error("❌ Erreur lors du seed :", err.message);
    process.exit(1);
  }
}

seed();
