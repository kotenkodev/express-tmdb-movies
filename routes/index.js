require("dotenv").config();
var express = require("express");
var router = express.Router();

const apiKey = process.env.API_KEY;
const apiBaseUrl = "http://api.themoviedb.org/3";
const nowPlayingUrl = `${apiBaseUrl}/movie/now_playing?api_key=${apiKey}`;
const imageBaseUrl = "http://image.tmdb.org/t/p/w300";

router.get("/", function (req, res, next) {
  res.render("index", { title: "Express" });
});

module.exports = router;
