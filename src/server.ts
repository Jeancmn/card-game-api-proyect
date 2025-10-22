import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Importar rutas
import cardRoutes from './routes/cardRoutes';
import cityRoutes from './routes/cityRoutes';
import cardTypeRoutes from './routes/cardTypeRoutes';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'Cards & Cards API',
    version: '1.0.0',
    endpoints: {
      cards: '/api/cards',
      cities: '/api/cities',
      cardTypes: '/api/card-types'
    }
  });
});

app.use('/api/cards', cardRoutes);
app.use('/api/cities', cityRoutes);
app.use('/api/card-types', cardTypeRoutes);

// Manejo de errores 404
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

// Manejo de errores global
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!', message: err.message });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 API available at http://localhost:${PORT}`);
});

export default app;
