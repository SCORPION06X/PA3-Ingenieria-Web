require('dotenv').config();
const app = require('./app');
const pool = require('./config/db');
const PORT = process.env.PORT || 3000;
async function iniciar() {
  try {
    await pool.query('SELECT 1');
    app.listen(PORT, () => console.log(`Servidor activo en http://localhost:${PORT}`));
  } catch (error) {
    console.error('No se pudo conectar con MySQL:', error.message);
    process.exit(1);
  }
}
iniciar();
