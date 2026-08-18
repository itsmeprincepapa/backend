// src/utils/generateReference.js
// Génère une référence lisible du type RES-XXXX, identique au format déjà utilisé côté frontend.

function genererReference() {
  const nombre = Math.floor(1000 + Math.random() * 9000);
  return `RES-${nombre}`;
}

module.exports = { genererReference };
