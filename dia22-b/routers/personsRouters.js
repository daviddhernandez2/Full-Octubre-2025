const express = require('express');
const {
  listPersonController,
  getPersonController,
  createPersonController,
  updatePersonController,
  deletePersonController
} = require('../controllers/personsController');

const router = express.Router();

// GET /api/persons
router.get('/', listPersonController);

// GET /api/persons/:id
router.get('/:id', getPersonController);

// POST /api/persons
router.post('/', createPersonController);

// PUT /api/persons/:id
router.put('/:id', updatePersonController);

// DELETE /api/persons/:id
router.delete('/:id', deletePersonController);

module.exports = router;