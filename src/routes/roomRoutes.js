// src/routes/roomRoutes.js

const express = require('express');
const router = express.Router();
const { getAll, getOne, create, update, remove } = require('../controllers/roomController');
const { protect } = require('../middlewares/authMiddleware');

// Routes publiques (consultées sur le site vitrine)
router.get('/', getAll);
router.get('/:id', getOne);

// Routes protégées (gestion staff)
router.post('/', protect, create);
router.put('/:id', protect, update);
router.delete('/:id', protect, remove);

module.exports = router;
