# Documentation de l'API — Hotel Buur Sine

Base URL (local) : `http://localhost:5000/api`
Base URL (production) : `https://<votre-app>.onrender.com/api`

Toutes les requêtes et réponses sont au format **JSON**.

Les routes protégées nécessitent un en-tête :
```
Authorization: Bearer <token>
```
Le token est obtenu via `POST /api/auth/login`.

---

## 1. Authentification

### `POST /api/auth/login`
Connexion du staff (admin ou réceptionniste).

**Protégée** : Non

**Corps de la requête**
```json
{
  "email": "admin@buursine.sn",
  "password": "admin123"
}
```

**Réponse `200`**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "1",
    "nom": "Ndiaye",
    "prenom": "Papa Mbacke",
    "email": "admin@buursine.sn",
    "role": "admin"
  }
}
```

**Réponse `401`** : `{ "message": "Email ou mot de passe incorrect." }`

---

### `GET /api/auth/me`
Récupère les infos de l'utilisateur connecté.

**Protégée** : Oui

**Réponse `200`**
```json
{ "id": "1", "nom": "Ndiaye", "prenom": "Papa Mbacke", "email": "admin@buursine.sn", "role": "admin" }
```

---

### `PUT /api/auth/profile`
Met à jour le profil (nom, prénom, email) de l'utilisateur connecté.

**Protégée** : Oui

**Corps de la requête**
```json
{ "nom": "Ndiaye", "prenom": "Papa", "email": "papa@buursine.sn" }
```

**Réponse `200`** : objet `User` mis à jour.

---

## 2. Chambres (`/api/rooms`)

### `GET /api/rooms`
Liste toutes les chambres. **Protégée** : Non (page publique "Chambres").

**Réponse `200`**
```json
[
  {
    "id": "1",
    "numero": "101",
    "type": "Standard",
    "prix": 25000,
    "capacite": 2,
    "statut": "libre",
    "equipements": ["Climatisation", "Wifi"],
    "image": "/images/chambre1.jpg",
    "description": "Chambre standard confortable."
  }
]
```

### `GET /api/rooms/:id`
Détail d'une chambre. **Protégée** : Non.

### `POST /api/rooms`
Crée une nouvelle chambre. **Protégée** : Oui.

**Corps de la requête**
```json
{
  "numero": "401",
  "type": "Confort",
  "prix": 45000,
  "capacite": 3,
  "statut": "libre",
  "equipements": ["Wifi", "Climatisation"],
  "image": "/images/chambre5.jpg",
  "description": "Chambre lumineuse au 4e étage."
}
```

**Réponse `201`** : objet `Room` créé.

### `PUT /api/rooms/:id`
Met à jour une chambre (champs partiels acceptés). **Protégée** : Oui.

### `DELETE /api/rooms/:id`
Supprime une chambre. **Protégée** : Oui. **Réponse `204`** (pas de contenu).

---

## 3. Réservations (`/api/reservations`)

### `POST /api/reservations`
Crée une demande de réservation (formulaire public, aucune connexion requise).

**Protégée** : Non

**Corps de la requête**
```json
{
  "roomId": "1",
  "nomClient": "Awa Diop",
  "telephoneClient": "77 123 45 67",
  "emailClient": "awa.diop@example.com",
  "dateArrivee": "2026-09-10",
  "dateDepart": "2026-09-13"
}
```

**Réponse `201`**
```json
{
  "reservation": {
    "id": "12",
    "reference": "RES-4821",
    "clientId": null,
    "roomId": "1",
    "nomClient": "Awa Diop",
    "telephoneClient": "77 123 45 67",
    "emailClient": "awa.diop@example.com",
    "dateArrivee": "2026-09-10",
    "dateDepart": "2026-09-13",
    "montant": 75000,
    "statut": "en_attente",
    "dateCreation": "2026-08-18"
  },
  "reference": "RES-4821"
}
```

### `GET /api/reservations`
Liste toutes les réservations. **Protégée** : Oui (staff, back-office).

### `GET /api/reservations/suivi?reference=RES-4821&telephone=771234567`
Recherche publique d'une réservation par référence + téléphone (page "Suivi").

**Protégée** : Non

**Réponse `200`** : objet `Reservation`, ou `404` si non trouvée.

### `PATCH /api/reservations/:id/accepter`
Le staff accepte une demande en attente → statut `confirmee`. **Protégée** : Oui.

### `PATCH /api/reservations/:id/refuser`
Le staff refuse une demande → statut `refusee`. **Protégée** : Oui.

### `PATCH /api/reservations/:id/checkin`
Check-in du client → réservation `en_cours`, chambre `occupee`. **Protégée** : Oui.

### `PATCH /api/reservations/:id/checkout`
Check-out du client → réservation `terminee`, chambre `en_nettoyage`. **Protégée** : Oui.

---

## 4. Clients (`/api/clients`)

Toutes les routes sont **protégées** (back-office staff uniquement).

### `GET /api/clients`
Liste tous les clients avec leur historique de séjours.

**Réponse `200`**
```json
[
  {
    "id": "3",
    "nom": "Fall",
    "prenom": "Moussa",
    "telephone": "78 111 22 33",
    "email": "moussa.fall@example.com",
    "historique": [
      { "reservationId": "5", "dateArrivee": "2026-05-01", "dateDepart": "2026-05-04", "montant": 90000 }
    ]
  }
]
```

### `GET /api/clients/:id`
Détail d'un client avec historique.

### `POST /api/clients`
Crée une fiche client.

**Corps de la requête**
```json
{ "nom": "Fall", "prenom": "Moussa", "telephone": "78 111 22 33", "email": "moussa.fall@example.com" }
```

### `PUT /api/clients/:id`
Met à jour une fiche client (champs partiels acceptés).

### `DELETE /api/clients/:id`
Supprime une fiche client. **Réponse `204`**.

---

## 5. Tableau de bord (`/api/dashboard`)

Toutes les routes sont **protégées** (staff).

### `GET /api/dashboard/stats`
**Réponse `200`**
```json
{
  "tauxOccupation": 62,
  "revenusDuJour": 145000,
  "reservationsEnAttente": 4,
  "reservationsRecentes": [ { "id": "12", "reference": "RES-4821", "...": "..." } ]
}
```

### `GET /api/dashboard/repartition-chambres`
**Réponse `200`**
```json
[
  { "statut": "libre", "nombre": 8 },
  { "statut": "occupee", "nombre": 5 },
  { "statut": "en_nettoyage", "nombre": 1 },
  { "statut": "hors_service", "nombre": 0 }
]
```

---

## Codes d'erreur communs

| Code | Signification |
|---|---|
| 400 | Champs requis manquants ou invalides |
| 401 | Token manquant, invalide, ou identifiants incorrects |
| 403 | Rôle insuffisant (ex : action réservée aux admins) |
| 404 | Ressource introuvable |
| 500 | Erreur serveur (ex : base de données injoignable) |
