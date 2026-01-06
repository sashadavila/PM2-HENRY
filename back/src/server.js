//server

const express = require('express');

const moviesRouter = require('./routes/movies');
const morgan= require('morgan');
const cors= require('cors');

const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use(cors());
// Usar el enrutador para las rutas de películas
app.use('/movies', moviesRouter);


module.exports = app;







