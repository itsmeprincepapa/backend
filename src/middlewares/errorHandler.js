// src/middlewares/errorHandler.js
// Middleware final : centralise le format des réponses d'erreur.
// Chaque controller peut soit appeler next(err), soit lancer une erreur avec err.statusCode.

function notFound(req, res, next) {
  res.status(404).json({ message: `Route non trouvée : ${req.method} ${req.originalUrl}` });
}

function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  console.error(err);
  res.status(statusCode).json({
    message: err.message || 'Erreur interne du serveur.',
  });
}

module.exports = { notFound, errorHandler };
