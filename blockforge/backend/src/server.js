import app from './app.js';
import { DEFAULT_PORT } from './config/constants.js';
import { logger } from './utils/logger.js';

const PORT = process.env.PORT || DEFAULT_PORT;

app.listen(PORT, () => {
  logger.info(`BlockForge API listening on http://localhost:${PORT}`);
});
