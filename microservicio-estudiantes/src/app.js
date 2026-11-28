const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const routes = require('./routes/routes');
const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ servicio: 'estudiantes', estado: 'activo' }));
app.use('/api/estudiantes', routes);
app.use((req, res) => res.status(404).json({ mensaje: 'Ruta no encontrada' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ mensaje: 'Error interno del servidor' });
});
module.exports = app;
