import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import path from 'path';

// Importar rotas
import articlesRoutes from './routes/articles';
import booksRoutes from './routes/books';
import assessmentsRoutes from './routes/assessments';

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares de segurança
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      scriptSrc: ["'self'"]
    }
  }
}));

// CORS - permitir requisições do frontend
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://menteepensamento.com'] // Substituir pelo domínio real em produção
    : ['http://localhost:3000', 'http://localhost:5173'], // Vite dev server
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requisições por IP
  message: {
    error: 'Muitas requisições deste IP, tente novamente em alguns minutos.'
  }
});

app.use(limiter);

// Rate limiting específico para avaliações (mais restritivo)
const assessmentLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 5, // máximo 5 avaliações por minuto
  message: {
    error: 'Limite de avaliações atingido. Aguarde um minuto antes de tentar novamente.'
  }
});

// Middlewares gerais
app.use(compression()); // Compressão gzip
app.use(morgan('combined')); // Logging
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Servir arquivos estáticos (imagens, etc.)
app.use('/images', express.static(path.join(__dirname, '../public/images')));

// Rotas da API
app.use('/api/articles', articlesRoutes);
app.use('/api/books', booksRoutes);
app.use('/api/assessments', assessmentLimiter, assessmentsRoutes);

// Rota de health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Rota de informações sobre a API
app.get('/api', (req, res) => {
  res.json({
    name: 'Mente & Pensamento API',
    version: '1.0.0',
    description: 'API para blog de filosofia e neurociências com ferramentas de neuroavaliação',
    endpoints: {
      articles: '/api/articles',
      books: '/api/books',
      assessments: '/api/assessments',
      health: '/api/health'
    }
  });
});

// Servir frontend em produção
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
  });
}

// Middleware de tratamento de erros
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  
  res.status(err.status || 500).json({
    success: false,
    error: process.env.NODE_ENV === 'production' 
      ? 'Erro interno do servidor' 
      : err.message,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
  });
});

// Middleware para rotas não encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Rota não encontrada'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🧠 Servidor Mente & Pensamento rodando na porta ${PORT}`);
  console.log(`📚 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 API: http://localhost:${PORT}/api`);
  if (process.env.NODE_ENV !== 'production') {
    console.log(`🌐 Health Check: http://localhost:${PORT}/api/health`);
  }
});

export default app;
