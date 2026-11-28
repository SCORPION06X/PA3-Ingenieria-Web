const db = require('../config/db');
const table = 'estudiantes';
const fields = ["codigo", "nombres", "apellidos", "correo", "carrera"];
async function listar() {
  const [rows] = await db.query(`SELECT * FROM ${table} ORDER BY id DESC`);
  return rows;
}
async function buscar(id) {
  const [rows] = await db.execute(`SELECT * FROM ${table} WHERE id = ?`, [id]);
  return rows[0] || null;
}
async function crear(data) {
  const columns = fields.join(', ');
  const placeholders = fields.map(() => '?').join(', ');
  const values = fields.map((field) => data[field]);
  const [result] = await db.execute(
    `INSERT INTO ${table} (${columns}) VALUES (${placeholders})`, values
  );
  return buscar(result.insertId);
}
async function actualizar(id, data) {
  const assignments = fields.map((field) => `${field} = ?`).join(', ');
  const values = fields.map((field) => data[field]);
  const [result] = await db.execute(
    `UPDATE ${table} SET ${assignments} WHERE id = ?`, [...values, id]
  );
  return result.affectedRows ? buscar(id) : null;
}
async function eliminar(id) {
  const [result] = await db.execute(`DELETE FROM ${table} WHERE id = ?`, [id]);
  return result.affectedRows > 0;
}
module.exports = { listar, buscar, crear, actualizar, eliminar };
