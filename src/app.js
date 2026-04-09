const express = require('express');
const cors = require('cors');
const schoolRoutes = require('./routes/schoolRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', schoolRoutes);

app.get('/health', (req, res) => res.json({ status: 'OK' }));

module.exports = app;
