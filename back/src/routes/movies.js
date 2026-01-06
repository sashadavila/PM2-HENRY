// routes  movies.js


const express = require('express');
const router = express.Router();
const { getMovies, createMovieController } = require('../controllers/moviesController');
const validateMovie = require('../middlewares/validateMovie');





router.post('/',validateMovie, createMovieController);
router.get('/', getMovies);


module.exports = router;
