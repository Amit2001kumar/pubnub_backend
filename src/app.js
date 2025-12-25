const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const contactRoutes = require('./routes/contact.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API WORKING FINE');
});

app.use('/api/auth', authRoutes);
app.use('/api/contact', contactRoutes);

module.exports = app;
