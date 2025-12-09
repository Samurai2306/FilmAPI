/**
 * Контроллер для обработки запросов к API фильмов
 */

// Хранилище фильмов в памяти
let movies = [
  {
    id: 1,
    title: "Интерстеллар",
    genre: "фантастика",
    year: 2014,
    rating: 8.6
  },
  {
    id: 2,
    title: "Побег из Шоушенка",
    genre: "драма",
    year: 1994,
    rating: 9.3
  },
  {
    id: 3,
    title: "Крестный отец",
    genre: "криминал",
    year: 1972,
    rating: 9.2
  }
];

let nextId = 4;

/**
 * Валидация данных фильма
 */
const validateMovie = (movie, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || movie.title !== undefined) {
    if (!movie.title || typeof movie.title !== 'string' || movie.title.trim() === '') {
      errors.push('title обязателен и должен быть непустой строкой');
    }
  }

  if (!isUpdate || movie.genre !== undefined) {
    if (!movie.genre || typeof movie.genre !== 'string' || movie.genre.trim() === '') {
      errors.push('genre обязателен и должен быть непустой строкой');
    }
  }

  if (!isUpdate || movie.year !== undefined) {
    if (movie.year === undefined || typeof movie.year !== 'number' || movie.year < 1888 || movie.year > new Date().getFullYear() + 1) {
      errors.push('year обязателен и должен быть валидным числом (год)');
    }
  }

  if (!isUpdate || movie.rating !== undefined) {
    if (movie.rating !== undefined && (typeof movie.rating !== 'number' || movie.rating < 0 || movie.rating > 10)) {
      errors.push('rating должен быть числом от 0 до 10');
    }
  }

  return errors;
};

/**
 * GET /movies - Получить список всех фильмов
 * Поддерживает фильтрацию по query-параметрам (genre)
 */
const getAllMovies = (req, res) => {
  try {
    let filteredMovies = [...movies];

    // Фильтрация по жанру
    if (req.query.genre) {
      filteredMovies = filteredMovies.filter(
        movie => movie.genre.toLowerCase() === req.query.genre.toLowerCase()
      );
    }

    res.json(filteredMovies);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка при получении списка фильмов' });
  }
};

/**
 * GET /movies/:id - Получить фильм по ID
 */
const getMovieById = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const movie = movies.find(m => m.id === id);

    if (!movie) {
      return res.status(404).json({ error: 'Фильм не найден' });
    }

    res.json(movie);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка при получении фильма' });
  }
};

/**
 * POST /movies - Добавить новый фильм
 */
const createMovie = (req, res) => {
  try {
    const validationErrors = validateMovie(req.body, false);
    
    if (validationErrors.length > 0) {
      return res.status(400).json({ 
        error: 'Ошибка валидации',
        details: validationErrors
      });
    }

    const newMovie = {
      id: nextId++,
      title: req.body.title.trim(),
      genre: req.body.genre.trim(),
      year: req.body.year,
      rating: req.body.rating || 0
    };

    movies.push(newMovie);
    res.status(201).json(newMovie);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка при создании фильма' });
  }
};

/**
 * PUT /movies/:id - Обновить фильм по ID
 */
const updateMovie = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const movieIndex = movies.findIndex(m => m.id === id);

    if (movieIndex === -1) {
      return res.status(404).json({ error: 'Фильм не найден' });
    }

    const existingMovie = movies[movieIndex];
    const updatedMovie = { ...existingMovie, ...req.body };

    // Валидация обновленных данных
    const validationErrors = validateMovie(updatedMovie, true);
    
    if (validationErrors.length > 0) {
      return res.status(400).json({ 
        error: 'Ошибка валидации',
        details: validationErrors
      });
    }

    // Очистка строковых полей
    if (updatedMovie.title) updatedMovie.title = updatedMovie.title.trim();
    if (updatedMovie.genre) updatedMovie.genre = updatedMovie.genre.trim();

    movies[movieIndex] = updatedMovie;
    res.json(updatedMovie);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка при обновлении фильма' });
  }
};

/**
 * DELETE /movies/:id - Удалить фильм по ID
 */
const deleteMovie = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const movieIndex = movies.findIndex(m => m.id === id);

    if (movieIndex === -1) {
      return res.status(404).json({ error: 'Фильм не найден' });
    }

    const deletedMovie = movies.splice(movieIndex, 1)[0];
    res.json({ message: 'Фильм удален', movie: deletedMovie });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка при удалении фильма' });
  }
};

module.exports = {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie
};

