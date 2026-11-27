import { pool } from '../config/db.js';

const COLUMNAS = 'id, nombre, correo, telefono, activo, creado_en';

export const listar = async (req, res) => {
  const { rows } = await pool.query(
    `SELECT ${COLUMNAS} FROM usuarios ORDER BY id`
  );
  res.json(rows);
};

export const obtener = async (req, res) => {
  const { id } = req.params;
  const { rows } = await pool.query(
    `SELECT ${COLUMNAS} FROM usuarios WHERE id = $1`,
    [id]
  );
  if (rows.length === 0) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }
  res.json(rows[0]);
};

export const crear = async (req, res) => {
  const { nombre, correo, telefono } = req.body;
  const { rows } = await pool.query(
    `INSERT INTO usuarios (nombre, correo, telefono)
     VALUES ($1, $2, $3)
     RETURNING ${COLUMNAS}`,
    [nombre, correo, telefono]
  );
  res.status(201).json(rows[0]);
};

export const actualizar = async (req, res) => {
  const { id } = req.params;
  const { nombre, correo, telefono } = req.body;
  const { rows } = await pool.query(
    `UPDATE usuarios
     SET nombre = $1, correo = $2, telefono = $3
     WHERE id = $4
     RETURNING ${COLUMNAS}`,
    [nombre, correo, telefono, id]
  );
  if (rows.length === 0) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }
  res.json(rows[0]);
};

export const eliminar = async (req, res) => {
  const { id } = req.params;
  const { rowCount } = await pool.query(
    `DELETE FROM usuarios WHERE id = $1`,
    [id]
  );
  if (rowCount === 0) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }
  res.status(204).send();
};
