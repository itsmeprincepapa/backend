-- Schéma MySQL pour Hotel Buur Sine
-- Correspond aux types TypeScript définis côté frontend (src/types/*.ts)

CREATE DATABASE IF NOT EXISTS hotel_buur_sine
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE hotel_buur_sine;

-- ==========================================================
-- Table : users (staff : admin / réceptionniste)
-- Correspond à src/types/auth.types.ts (User)
-- ==========================================================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,          -- mot de passe hashé (bcrypt)
  role ENUM('admin', 'receptionniste') NOT NULL DEFAULT 'receptionniste',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ==========================================================
-- Table : rooms (chambres)
-- Correspond à src/types/room.types.ts (Room)
-- ==========================================================
CREATE TABLE IF NOT EXISTS rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  numero VARCHAR(20) NOT NULL UNIQUE,
  type ENUM('Standard', 'Confort', 'Suite', 'Suite Vue Lagune') NOT NULL,
  prix DECIMAL(10, 2) NOT NULL,
  capacite INT NOT NULL,
  statut ENUM('libre', 'occupee', 'en_nettoyage', 'hors_service') NOT NULL DEFAULT 'libre',
  equipements JSON DEFAULT NULL,            -- ex: ["Piscine", "Vue lagune"]
  image VARCHAR(255) DEFAULT NULL,
  description TEXT DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ==========================================================
-- Table : clients (fiches clients créées par le staff)
-- Correspond à src/types/client.types.ts (Client)
-- ==========================================================
CREATE TABLE IF NOT EXISTS clients (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  telephone VARCHAR(30) NOT NULL,
  email VARCHAR(150) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ==========================================================
-- Table : reservations
-- Correspond à src/types/reservation.types.ts (Reservation)
-- ==========================================================
CREATE TABLE IF NOT EXISTS reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  reference VARCHAR(20) NOT NULL UNIQUE,    -- ex: "RES-4821"
  client_id INT DEFAULT NULL,
  room_id INT NOT NULL,
  nom_client VARCHAR(150) NOT NULL,
  telephone_client VARCHAR(30) NOT NULL,
  email_client VARCHAR(150) NOT NULL,
  date_arrivee DATE NOT NULL,
  date_depart DATE NOT NULL,
  montant DECIMAL(10, 2) NOT NULL,
  statut ENUM('en_attente', 'confirmee', 'refusee', 'en_cours', 'terminee', 'annulee')
    NOT NULL DEFAULT 'en_attente',
  date_creation DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_reservation_client
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE SET NULL,
  CONSTRAINT fk_reservation_room
    FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ==========================================================
-- Table : sejours_historique
-- Correspond à src/types/client.types.ts (SejourHistorique)
-- Historique des séjours affiché sur la fiche client
-- ==========================================================
CREATE TABLE IF NOT EXISTS sejours_historique (
  id INT AUTO_INCREMENT PRIMARY KEY,
  client_id INT NOT NULL,
  reservation_id INT NOT NULL,
  date_arrivee DATE NOT NULL,
  date_depart DATE NOT NULL,
  montant DECIMAL(10, 2) NOT NULL,

  CONSTRAINT fk_sejour_client
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
  CONSTRAINT fk_sejour_reservation
    FOREIGN KEY (reservation_id) REFERENCES reservations(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================================
-- Données de départ : comptes staff (mots de passe à hasher via le script seed)
-- Voir sql/seed.js pour l'insertion avec bcrypt
-- ==========================================================
