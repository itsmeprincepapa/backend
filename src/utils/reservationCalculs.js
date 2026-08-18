// src/utils/reservationCalculs.js
// Reprend la logique de calcul déjà présente côté frontend (services/reservationService.ts)
// pour que le montant soit calculé de la même façon côté serveur (source de vérité).

function calculerNombreNuits(dateArrivee, dateDepart) {
  const arrivee = new Date(dateArrivee);
  const depart = new Date(dateDepart);
  const diffMs = depart.getTime() - arrivee.getTime();
  const nuits = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return nuits > 0 ? nuits : 0;
}

function calculerMontant(prix, nbNuits) {
  return prix * nbNuits;
}

module.exports = { calculerNombreNuits, calculerMontant };
