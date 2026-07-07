import express from 'express';
import cors from 'cors';
import { APP_NAME, API_VERSION } from './config/constants.js';
import { notFoundHandler, errorHandler } from './utils/errors.js';
import chainRoutes from './routes/chain.routes.js';
import walletRoutes from './routes/wallet.routes.js';
import transactionRoutes from './routes/transaction.routes.js';
import miningRoutes from './routes/mining.routes.js';
import statsRoutes from './routes/stats.routes.js';
import p2pRoutes from './routes/p2p.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: APP_NAME,
    version: API_VERSION,
    timestamp: new Date().toISOString()
  });
});

app.use('/api/chain', chainRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/mining', miningRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/p2p', p2pRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
