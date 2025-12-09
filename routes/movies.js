/**
 * Маршруты для работы с фильмами
 */

const express = require('express');
const router = express.Router();
const moviesController = require('../controllers/moviesController');

// GET /movies - получить список всех фильмов (с поддержкой фильтрации)
router.get('/', moviesController.getAllMovies);

// GET /movies/:id - получить фильм по ID
router.get('/:id', moviesController.getMovieById);

// POST /movies - создать новый фильм
router.post('/', moviesController.createMovie);

// PUT /movies/:id - обновить фильм по ID
router.put('/:id', moviesController.updateMovie);

// DELETE /movies/:id - удалить фильм по ID
router.delete('/:id', moviesController.deleteMovie);

module.exports = router;

