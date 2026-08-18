// src/controllers/clientController.js

const Client = require('../models/Client');

// GET /api/clients (staff)
async function getAll(req, res, next) {
  try {
    const clients = await Client.findAll();
    res.json(clients);
  } catch (err) {
    next(err);
  }
}

// GET /api/clients/:id (staff)
async function getOne(req, res, next) {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ message: 'Client introuvable.' });
    res.json(client);
  } catch (err) {
    next(err);
  }
}

// POST /api/clients (staff)
async function create(req, res, next) {
  try {
    const { nom, prenom, telephone, email } = req.body;

    if (!nom || !prenom || !telephone) {
      return res.status(400).json({ message: 'Champs requis : nom, prenom, telephone.' });
    }

    const client = await Client.create({ nom, prenom, telephone, email });
    res.status(201).json(client);
  } catch (err) {
    next(err);
  }
}

// PUT /api/clients/:id (staff)
async function update(req, res, next) {
  try {
    const client = await Client.update(req.params.id, req.body);
    if (!client) return res.status(404).json({ message: 'Client introuvable.' });
    res.json(client);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/clients/:id (staff)
async function remove(req, res, next) {
  try {
    await Client.remove(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = { getAll, getOne, create, update, remove };
