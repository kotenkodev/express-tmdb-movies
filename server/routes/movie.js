require("dotenv").config();
var express = require("express");
const request = require("request");
var router = express.Router();

const moviesDetails = require("../data/movieDetails");
const movies = require("../data/movies");

router.param("movieId", (req, res, next, movieId) => {
  console.log(`Movie with id ${movieId} was requested`);
  next();
});

router.get("/now_playing", function (req, res, next) {
  const page = req.query.page || 1;
  const limit = req.query.limit || 20;
  console.log(page);

  let results = movies.filter((movie) => movie.most_popular);
  results = results.slice((page - 1) * limit, page * limit);
  res.json({ results });
});

router.get("/top_rated", function (req, res, next) {
  const page = req.query.page || 1;
  const limit = req.query.limit || 20;
  let results = moviesDetails.sort((a, b) => {
    return b.vote_average - a.vote_average;
  });
  results = results.slice((page - 1) * limit, page * limit);
  res.json({ results });
});

router.get("/:movieId", function (req, res, next) {
  const movieId = req.params.movieId;

  const movie = moviesDetails.find((movie) => movie.id === parseInt(movieId));

  if (!movie) {
    return res.status(404).json({ message: "Movie not found" });
  }

  res.json(movie);
});

function requireJson(req, res, next) {
  if (!req.is("application/json")) {
    return res
      .status(400)
      .json({ message: "Content type must be application/json" });
  }
  next();
}

router.post("/:movieId/rating", requireJson, function (req, res, next) {
  const movieId = req.params.movieId;

  const userRating = req.body.rating;

  if (userRating < 0.5 || userRating > 10) {
    return res.status(400).json({
      message: "Invalid rating. Please enter a rating between 0.5 and 10.",
    });
  }

  res.json({
    message: `Rating of ${userRating} for movie with id ${movieId} received.`,
  });
});

router.delete("/:movieId/rating", requireJson, function (req, res, next) {
  const movieId = req.params.movieId;

  res.json({ message: `Rating for movie with id ${movieId} deleted.` });
});

module.exports = router;
