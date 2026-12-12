const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { errorHandler, notFound } = require('./middleware/error');

const app = express();
// "simple" stops ?status[$ne]=x from becoming a MongoDB operator object
app.set('query parser', 'simple');
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '50kb' }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/applications', require('./routes/applications'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api', require('./routes/tracking'));
app.use(notFound);
app.use(errorHandler);
module.exports = app;
