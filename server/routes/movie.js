require("dotenv").config();
var express = require("express");
const request = require("request");
var router = express.Router();

const movies = require("../data/movieDetails");

router.get("/:movieId", function (req, res, next) {
  const movieId = req.params.movieId;

  const movie = movies.find((movie) => movie.id === parseInt(movieId));

  if (!movie) {
    return res.status(404).json({ message: "Movie not found" });
  }

  res.json(movie);
});

router.get("/top_rated", function (req, res, next) {});

router.post("/:movieId/rating", function (req, res, next) {});

router.delete("/:movieId/rating", function (req, res, next) {});

module.exports = router;
