// src/routes/authRoutes.js

const express = require('express');
const router = express.Router();
const { login, me, updateProfile } = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/login', login);
router.get('/me', protect, me);
router.put('/profile', protect, updateProfile);

module.exports = router;
