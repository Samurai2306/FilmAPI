/**
 * Основной файл Express.js сервера
 * Приложение для управления списком фильмов
 */

const express = require('express');
const path = require('path');
const logger = require('./middleware/logger');
const moviesRoutes = require('./routes/movies');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware для обработки JSON в теле запроса
app.use(express.json());

// Middleware для логирования запросов
app.use(logger);

// Раздача статических файлов из папки public
app.use(express.static(path.join(__dirname, 'public')));

// Маршруты API для фильмов
app.use('/movies', moviesRoutes);

// Обработка 404 для несуществующих маршрутов API
app.use('/api/*', (req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
  console.log(`API доступно по адресу http://localhost:${PORT}/movies`);
});

module.exports = app;

