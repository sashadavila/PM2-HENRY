// src/middlewares/validateMovie.js

const validateMovie = (req, res, next) => {
    const { title, year, director, duration, genre, rate, poster } = req.body;

    // Verifica que todos los campos estén presentes
    if (!title || !year || !director || !duration || !genre || !rate || !poster) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    // Si todos los campos están presentes, pasa al siguiente middleware o controlador
    next();
};

module.exports = validateMovie;
