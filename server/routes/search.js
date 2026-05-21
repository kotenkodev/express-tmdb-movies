require("dotenv").config();
var express = require("express");
const request = require("request");
var router = express.Router();

const movies = require("../data/movies");
const people = require("../data/people");

function queryRequired(req, res, next) {
  const searchTerm = req.query.query;

  if (!searchTerm) {
    return res.status(400).json({ message: "Query parameter is required" });
  }

  next();
}

router.use(queryRequired);

router.get("/movie", function (req, res, next) {
  const searchTerm = encodeURI(req.query.query);

  const results = movies.filter((movies) => {
    let found = false;
    found = movies.overview.toLowerCase().includes(searchTerm.toLowerCase());
    found =
      found || movies.title.toLowerCase().includes(searchTerm.toLowerCase());
    return found;
  });

  res.json({ results });
});

router.get("/person", function (req, res, next) {
  const searchTerm = encodeURI(req.query.query);

  const results = people.filter((person) => {
    let found = person.name.toLowerCase().includes(searchTerm.toLowerCase());
    return found;
  });

  res.json({ results });
});

module.exports = router;
