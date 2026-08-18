# Hotel Buur Sine — Backend API

API REST construite avec **Express.js** et **MySQL** (requêtes SQL brutes via `mysql2`), pour le projet frontend [hotel-buur-sine](https://github.com/itsmeprincepapa/hotel-buur-sine).

## Installation

```bash
npm install
cp .env.example .env
# Remplir .env avec vos identifiants MySQL locaux
```

## Initialiser la base de données

```bash
npm run db:init    # crée la base + les tables (sql/schema.sql)
npm run db:seed     # insère les comptes staff + quelques chambres de départ
```

Comptes staff créés par le seed :
- `admin@buursine.sn` / `admin123` (rôle admin)
- `reception@buursine.sn` / `reception123` (rôle réceptionniste)

## Lancer le serveur

```bash
npm run dev    # avec nodemon (rechargement auto)
# ou
npm start
```

Le serveur démarre sur `http://localhost:5000` (ou le PORT défini dans `.env`).

## Structure du projet

```
src/
├── config/db.js          # pool de connexions MySQL
├── models/                # requêtes SQL brutes par entité
├── controllers/           # logique métier des routes
├── routes/                 # définition des endpoints Express
├── middlewares/            # auth JWT, gestion d'erreurs
├── utils/                  # génération de référence, calculs
└── app.js                  # configuration Express

sql/
├── schema.sql              # structure des tables
├── initDb.js                # exécute schema.sql
└── seed.js                   # données de départ

server.js                    # point d'entrée
```

## Documentation de l'API

Voir [API.md](./API.md) pour la liste complète des routes, méthodes, paramètres et exemples.
