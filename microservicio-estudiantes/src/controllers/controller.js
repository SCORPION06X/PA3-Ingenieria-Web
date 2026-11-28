const Model = require('../models/model');
const fields = ["codigo", "nombres", "apellidos", "correo", "carrera"];
const validar = (body) => fields.every((field) =>
  body[field] !== undefined && body[field] !== null && String(body[field]).trim() !== ''
);
exports.listar = async (req, res, next) => {
  try { res.json(await Model.listar()); } catch (e) { next(e); }
};
exports.buscar = async (req, res, next) => {
  try {
    const item = await Model.buscar(req.params.id);
    if (!item) return res.status(404).json({ mensaje: 'Estudiantes no encontrado' });
    res.json(item);
  } catch (e) { next(e); }
};
exports.crear = async (req, res, next) => {
  try {
    if (!validar(req.body)) return res.status(400).json({ mensaje: 'Todos los campos son obligatorios', campos: fields });
    const item = await Model.crear(req.body);
    res.status(201).json({ mensaje: 'Estudiantes registrado correctamente', data: item });
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ mensaje: 'El código o dato único ya existe' });
    next(e);
  }
};
exports.actualizar = async (req, res, next) => {
  try {
    if (!validar(req.body)) return res.status(400).json({ mensaje: 'Todos los campos son obligatorios', campos: fields });
    const item = await Model.actualizar(req.params.id, req.body);
    if (!item) return res.status(404).json({ mensaje: 'Estudiantes no encontrado' });
    res.json({ mensaje: 'Estudiantes actualizado correctamente', data: item });
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ mensaje: 'El código o dato único ya existe' });
    next(e);
  }
};
exports.eliminar = async (req, res, next) => {
  try {
    const eliminado = await Model.eliminar(req.params.id);
    if (!eliminado) return res.status(404).json({ mensaje: 'Estudiantes no encontrado' });
    res.status(200).json({ mensaje: 'Estudiantes eliminado correctamente' });
  } catch (e) { next(e); }
};
