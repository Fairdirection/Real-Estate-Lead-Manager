require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const { globalError, handleNotFound } = require('./middlewares/globalErrorHandler');
const authRouter = require('./routes/auth.route');
const formRouter = require('./routes/form.route');

// Initialize Listeners
require('./listeners/notification.listener');

const app = express();

// Middlewares
app.use(cookieParser());
app.use(express.json());
app.use(require('cors')());

app.use('/health', (req, res) => {
  res.status(200).send('OK');
});

// Routes
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/forms', formRouter);

app.use(handleNotFound);
app.use(globalError);

module.exports = app;
