const express = require('express');
const path = require('path');
const carRoutes = require('./routes/carRoutes');

const app = express();

// Parse incoming JSON request bodies.
app.use(express.json());

// Serve a simple frontend view from the public folder.
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Delegate /cars requests to the car router.
app.use('/cars', carRoutes);

module.exports = app;
