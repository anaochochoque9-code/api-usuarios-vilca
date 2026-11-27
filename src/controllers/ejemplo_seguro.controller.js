import { pool } from '../config/db.js';

export const crearSeguro = async (req, res, next) => {
  try {
    const { nombre, correo, telefono } = req.body;
    
    // 1. Validar datos
    if (!nombre || !correo) {
      return res.status(400).json({ mensaje: 'Faltan datos obligatorios (nombre, correo)' });
    }

    // 2. Consulta parametrizada (evita inyección SQL)
    const { rows } = await pool.query(
      `INSERT INTO usuarios (nombre, correo, telefono) 
       VALUES ($1, $2, $3) 
       RETURNING id, nombre, correo, telefono`,
      [nombre, correo, telefono || null]
    );

    // 3. Código 201 (Created)
    res.status(201).json(rows[0]);
  } catch (error) {
    // 4. Manejo de errores
    if (error.code === '23505') {
      return res.status(409).json({ mensaje: 'El correo ya está registrado' });
    }
    next(error); // El errorHandler se encarga del 500
  }
};