const express = require('express');
const personsRouter = require('./routers/personsRouters');
const classroomsRouter = require('./routers/classroomsRouters'); // luego creamos este

const app = express();
const PORT = 3000;

app.use(express.json());

// Rutas
app.use('/api/persons', personsRouter);
app.use('/api/classrooms', classroomsRouter);

// 404 genérico
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});