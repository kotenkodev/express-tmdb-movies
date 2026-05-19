require("dotenv").config();
var express = require("express");
const request = require("request");
var router = express.Router();

const apiKey = process.env.API_KEY;
const apiBaseUrl = "http://api.themoviedb.org/3";
const nowPlayingUrl = `${apiBaseUrl}/movie/now_playing?api_key=${apiKey}`;
const imageBaseUrl = "https://image.tmdb.org/t/p/w300";

router.use(function (req, res, next) {
  res.locals.imageBaseUrl = imageBaseUrl;
  next();
});

router.get("/", function (req, res, next) {
  request.get(nowPlayingUrl, (error, response, body) => {
    const parsedData = JSON.parse(body);
    res.render("index", { parsedData: parsedData.results });
  });
});

router.get("/movies/:id", function (req, res, next) {
  const movieId = req.params.id;
  const thisMovieUrl = `${apiBaseUrl}/movie/${movieId}?api_key=${apiKey}`;

  request.get(thisMovieUrl, (error, response, body) => {
    const parsedData = JSON.parse(body);
    res.render("single-movie", { parsedData: parsedData });
  });
});

module.exports = router;
