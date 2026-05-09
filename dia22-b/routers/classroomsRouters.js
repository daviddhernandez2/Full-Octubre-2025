const express = require('express');
const { listClassroomController } = require('../controllers/classroomsController');

const router = express.Router();

// GET /api/classrooms
router.get('/', listClassroomController);

module.exports = router;