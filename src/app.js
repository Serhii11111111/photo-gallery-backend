const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const photoRoutes = require('./routes/photoRoutes');
const collectionRoutes = require('./routes/collectionRoutes');

const app = express();

app.use(express.json());

// Маршрути
app.use('/api/auth', authRoutes);
app.use('/api/photos', photoRoutes);
app.use('/api/collections', collectionRoutes);

// Обробка неіснуючих маршрутів
app.use((req, res) => {
  res.status(404).json({ message: 'Маршрут не знайдено' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущено на порту ${PORT}`);
});

module.exports = app;