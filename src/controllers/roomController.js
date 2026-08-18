// src/controllers/roomController.js

const Room = require('../models/Room');

// GET /api/rooms (public)
async function getAll(req, res, next) {
  try {
    const rooms = await Room.findAll();
    res.json(rooms);
  } catch (err) {
    next(err);
  }
}

// GET /api/rooms/:id (public)
async function getOne(req, res, next) {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: 'Chambre introuvable.' });
    res.json(room);
  } catch (err) {
    next(err);
  }
}

// POST /api/rooms (staff)
async function create(req, res, next) {
  try {
    const { numero, type, prix, capacite, statut, equipements, image, description } = req.body;

    if (!numero || !type || prix === undefined || capacite === undefined) {
      return res.status(400).json({ message: 'Champs requis : numero, type, prix, capacite.' });
    }

    const room = await Room.create({ numero, type, prix, capacite, statut, equipements, image, description });
    res.status(201).json(room);
  } catch (err) {
    next(err);
  }
}

// PUT /api/rooms/:id (staff)
async function update(req, res, next) {
  try {
    const room = await Room.update(req.params.id, req.body);
    if (!room) return res.status(404).json({ message: 'Chambre introuvable.' });
    res.json(room);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/rooms/:id (staff)
async function remove(req, res, next) {
  try {
    await Room.remove(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = { getAll, getOne, create, update, remove };
