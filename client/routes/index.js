require("dotenv").config();
var express = require("express");
const request = require("request");
var router = express.Router();

const apiKey = process.env.API_KEY;
const apiBaseUrl = process.env.API_BASE_URL || "http://127.0.0.1:8000";
const mostPopularUrl = `${apiBaseUrl}/movie/now_playing?api_key=${apiKey}`;
const imageBaseUrl = "http://image.tmdb.org/t/p/w300";

router.use(function (req, res, next) {
  res.locals.imageBaseUrl = imageBaseUrl;
  next();
});

router.get("/", function (req, res, next) {
  request.get(mostPopularUrl, (error, response, body) => {
    if (error || !body) {
      return res.render("index", {
        parsedData: [],
        title: "Error connecting to API",
      });
    }
    try {
      const parsedData = JSON.parse(body);
      res.render("index", {
        parsedData: parsedData.results || [],
        title: "Most Popular Movies",
      });
    } catch (e) {
      res.render("index", { parsedData: [], title: "Invalid API Response" });
    }
  });
});

router.get("/movies/:id", function (req, res, next) {
  const movieId = req.params.id;
  const thisMovieUrl = `${apiBaseUrl}/movie/${movieId}?api_key=${apiKey}`;

  request.get(thisMovieUrl, (error, response, body) => {
    if (error || !body) {
      return res.status(500).send("Error connecting to API");
    }
    try {
      const parsedData = JSON.parse(body);
      res.render("single-movie", { parsedData: parsedData });
    } catch (e) {
      res.status(500).send("Invalid API Response");
    }
  });
});

router.post("/search", function (req, res, next) {
  const searchTerm = encodeURI(req.body.movieSearch);
  const cat = req.body.cat;
  const movieUrl = `${apiBaseUrl}/search/${cat}?query=${searchTerm}&api_key=${apiKey}`;

  request.get(movieUrl, (error, response, body) => {
    if (error || !body) {
      return res.render("index", { parsedData: [], title: "Search Error" });
    }
    try {
      const parsedData = JSON.parse(body);

      if (cat === "person") {
        parsedData.results = (parsedData.results || []).reduce((acc, result) => {
          const knownForMovies = (result.known_for || []).filter(
            (item) => item.media_type === "movie",
          );
          return acc.concat(knownForMovies);
        }, []);
      }

      res.render("index", {
        parsedData: parsedData.results || [],
        title: "Search Results",
      });
    } catch (e) {
      res.render("index", { parsedData: [], title: "Invalid API Response" });
    }
  });
});

module.exports = router;
