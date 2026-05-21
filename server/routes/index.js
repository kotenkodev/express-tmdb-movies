require("dotenv").config();
var express = require("express");
const request = require("request");
var router = express.Router();

const apiKey = process.env.API_KEY;

const movies = require("../data/movies");

router.get("/", function (req, res, next) {
  res.render("index", { title: "Movie API Documentation" });
});

router.get("/most_popular", function (req, res, next) {
  const page = req.query.page || 1;
  const limit = req.query.limit || 20;
  console.log(page);

  if (req.query.api_key != apiKey) {
    return res.status(401).json({ message: "Invalid API key" });
  }
  let results = movies.filter((movie) => movie.most_popular);
  results = results.slice((page - 1) * limit, page * limit);
  res.json({ results });
});

module.exports = router;
