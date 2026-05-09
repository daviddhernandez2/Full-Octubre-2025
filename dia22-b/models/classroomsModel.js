const { readCSV } = require('../csv');

// Función para listar classroom (solo leer el CSV)
const listClassrooms = () => {
  const classrooms = readCSV('classrooms');
  return classrooms; // devuelve un array de objetos
};

module.exports = {
  listClassrooms
};