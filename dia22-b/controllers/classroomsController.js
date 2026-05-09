const { listClassrooms } = require('../models/classroomsModel');

// GET /api/classrooms
const listClassroomController = (req, res) => {
  const classrooms = listClassrooms();
  res.status(200).json(classrooms);
};

module.exports = {
  listClassroomController
};