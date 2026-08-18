// src/routes/clientRoutes.js

const express = require('express');
const router = express.Router();
const { getAll, getOne, create, update, remove } = require('../controllers/clientController');
const { protect } = require('../middlewares/authMiddleware');

// Toutes les routes clients sont réservées au staff
router.use(protect);

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;
