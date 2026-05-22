require("dotenv").config();
var express = require("express");
var router = express.Router();

const Movie = require("../models/Movie");
const MovieDetail = require("../models/MovieDetail");

router.param("movieId", (req, res, next, movieId) => {
  console.log(`Movie with id ${movieId} was requested`);
  next();
});

router.get("/now_playing", async function (req, res, next) {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;

  try {
    const results = await Movie.find()
      .sort({ popularity: -1 })
      .skip((page - 1) * limit)
      .limit(limit);
    res.json({ results });
  } catch (err) {
    next(err);
  }
});

router.get("/top_rated", async function (req, res, next) {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;

  try {
    const results = await MovieDetail.find()
      .sort({ vote_average: -1 })
      .skip((page - 1) * limit)
      .limit(limit);
    res.json({ results });
  } catch (err) {
    next(err);
  }
});

router.get("/:movieId", async function (req, res, next) {
  const movieId = req.params.movieId;

  try {
    const movie = await MovieDetail.findOne({ id: parseInt(movieId) });

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.json(movie);
  } catch (err) {
    next(err);
  }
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
