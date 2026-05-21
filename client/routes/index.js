require("dotenv").config();
var express = require("express");
const request = require("request");
var router = express.Router();

const apiKey = process.env.API_KEY;
const apiBaseUrl = process.env.API_BASE_URL || "http://localhost:8000";
console.log(apiBaseUrl);
const mostPopularUrl = `${apiBaseUrl}/movie/now_playing?api_key=${apiKey}`;
const imageBaseUrl = "http://image.tmdb.org/t/p/w300";

router.use(function (req, res, next) {
  res.locals.imageBaseUrl = imageBaseUrl;
  next();
});

router.get("/", function (req, res, next) {
  console.log(mostPopularUrl);

  request.get(mostPopularUrl, (error, response, body) => {
    const parsedData = JSON.parse(body);
    res.render("index", {
      parsedData: parsedData.results,
      title: "Most Popular Movies",
    });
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

router.post("/search", function (req, res, next) {
  const searchTerm = encodeURI(req.body.movieSearch);
  const cat = req.body.cat;
  const movieUrl = `${apiBaseUrl}/search/${cat}?query=${searchTerm}&api_key=${apiKey}`;

  request.get(movieUrl, (error, response, body) => {
    const parsedData = JSON.parse(body);

    if (cat === "person") {
      parsedData.results = parsedData.results.reduce((acc, result) => {
        const knownForMovies = result.known_for.filter(
          (item) => item.media_type === "movie",
        );
        return acc.concat(knownForMovies);
      }, []);
    }

    res.render("index", {
      parsedData: parsedData.results,
      title: "Search Results",
    });
  });
});

module.exports = router;
