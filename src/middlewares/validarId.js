export function validarId(req, res, next) {
  const { id } = req.params;
  if (!/^[1-9]\d*$/.test(id)) {
    return res.status(400).json({ mensaje: 'El id debe ser un entero positivo' });
  }
  next();
}
