import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit';
import usuariosRoutes from './routes/usuarios.routes.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();
app.set('trust proxy', 1);
app.use(helmet());

app.use(cors({
  origin: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  maxAge: 600
}));

app.use(express.json({ limit: '10kb' }));

app.get('/api/salud', (req, res) => {
  res.json({ estado: 'ok' });
});

const limitador = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { mensaje: 'Demasiadas peticiones, intente más tarde' }
});

app.use('/api/usuarios', limitador, usuariosRoutes);
app.use(notFound);
app.use(errorHandler);

// ESTO ES LO QUE FALTABA: Encender el servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
