var express = require("express");
const request = require("request");
var router = express.Router();

const movies = require("../data/movies");

router.get("/most_popular", function (req, res, next) {
  const page = req.query.page || 1;
  const limit = req.query.limit || 20;
  console.log(page);

  let results = movies.filter((movie) => movie.most_popular);
  results = results.slice((page - 1) * limit, page * limit);
  res.json({ results });
});

module.exports = router;
