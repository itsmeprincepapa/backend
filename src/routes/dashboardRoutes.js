// src/routes/dashboardRoutes.js

const express = require('express');
const router = express.Router();
const { getStats, getRepartitionChambres } = require('../controllers/dashboardController');
const { protect } = require('../middlewares/authMiddleware');

router.use(protect);

router.get('/stats', getStats);
router.get('/repartition-chambres', getRepartitionChambres);

module.exports = router;
