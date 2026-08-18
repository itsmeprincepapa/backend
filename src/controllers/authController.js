// src/controllers/authController.js

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// POST /api/auth/login
async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email et mot de passe requis.' });
    }

    const userRow = await User.findByEmail(email);
    if (!userRow) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    const passwordValide = await bcrypt.compare(password, userRow.password);
    if (!passwordValide) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    const user = User.formatUser(userRow);

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({ token, user });
  } catch (err) {
    next(err);
  }
}

// GET /api/auth/me (protégée)
async function me(req, res, next) {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur introuvable.' });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
}

// PUT /api/auth/profile (protégée)
async function updateProfile(req, res, next) {
  try {
    const { nom, prenom, email } = req.body;
    const user = await User.update(req.user.id, { nom, prenom, email });
    res.json(user);
  } catch (err) {
    next(err);
  }
}

module.exports = { login, me, updateProfile };
