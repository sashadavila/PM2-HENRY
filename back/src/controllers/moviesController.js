//moviesControllers
const { getAllMovies , createMovie } = require('../services/movieService');

const getMovies = async (req, res) => {
    try {
        const movies = await getAllMovies();
        res.status(200).json({
            message: "todo ok",
            data: movies,
        });
    } catch (error) {
        res.status(500).json({
            message: "Error fetching movies",
            error: error.message,
        });
    }
};


const createMovieController = async (req, res) => {
    try {
        const body = req.body;
        const movie = await createMovie(body);
        res.status(201).json({
            message: "Película creada con éxito",
            data: movie
        });
    } catch (error) {
        res.status(500).json({
            message: "Error al crear la película",
            error: error.message
        });
    }
};

module.exports = {
    getMovies,
    createMovieController
};
