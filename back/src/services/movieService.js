//moviesService
const { Movie } = require('../models/moviesmodels');

const getAllMovies = async () => {
    try {
        const movies = await Movie.find();
        return movies;
    } catch (error) {
        throw new Error('Error fetching movies');
    }
};

const createMovie = async (movieData) => {
    const movie = new Movie(movieData);
    await movie.save();
    return movie;
};

module.exports = {
    getAllMovies,
    createMovie
};
