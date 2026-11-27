const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGEX_TELEFONO = /^\d{9}$/;

export function validarUsuario(req, res, next) {
  const { nombre, correo, telefono } = req.body ?? {};
  const errores = [];

  const nombreLimpio = typeof nombre === 'string' ? nombre.trim() : '';
  if (nombreLimpio.length < 3 || nombreLimpio.length > 80) {
    errores.push('El nombre debe tener entre 3 y 80 caracteres');
  }

  const correoLimpio = typeof correo === 'string' ? correo.trim() : '';
  if (!REGEX_CORREO.test(correoLimpio) || correoLimpio.length > 120) {
    errores.push('El correo no tiene un formato válido (máx. 120 caracteres)');
  }

  if (telefono !== undefined && telefono !== null && telefono !== '') {
    if (typeof telefono !== 'string' || !REGEX_TELEFONO.test(telefono)) {
      errores.push('El teléfono debe tener exactamente 9 dígitos');
    }
  }

  if (errores.length > 0) {
    return res.status(400).json({ mensaje: 'Datos no válidos', errores });
  }

  req.body.nombre = nombreLimpio;
  req.body.correo = correoLimpio.toLowerCase();
  req.body.telefono =
    telefono === undefined || telefono === null || telefono === ''
      ? null
      : telefono;

  next();
}
