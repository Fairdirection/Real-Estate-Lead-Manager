const http = require('http');
const mongoose = require('mongoose');
const app = require('./app');
const chalk = require('chalk');
const logger = require('./utils/logger');
const { initSocket } = require('./services/socket.service');

const PORT = process.env.PORT || 3000;
const DB = process.env.MONGODB_URI;

const server = http.createServer(app);

// Initialize Socket.io
initSocket(server);

mongoose
  .connect(DB)
  .then(() => {
    console.log(chalk.bgGreen.white.bold('  DB connection successful!  '));
    logger.info('DB connection successful!');
  })
  .catch((err) => {
    console.error(chalk.bgRed.white.bold('  DB connection failed!  '), err);
    logger.error('DB connection failed!', err);
  });

server.listen(PORT, '0.0.0.0', () => {
  console.log(chalk.bgCyan.white.bold(`  Server is running on port ${PORT}  `));
  logger.info(`Server started on port ${PORT}`);
});

