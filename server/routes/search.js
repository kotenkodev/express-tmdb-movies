require("dotenv").config();
var express = require("express");
var router = express.Router();

const Movie = require("../models/Movie");
const Person = require("../models/Person");

function queryRequired(req, res, next) {
  const searchTerm = req.query.query;

  if (!searchTerm) {
    return res.status(400).json({ message: "Query parameter is required" });
  }

  next();
}

router.use(queryRequired);

router.get("/movie", async function (req, res, next) {
  const searchTerm = req.query.query;

  try {
    const results = await Movie.find({
      $or: [
        { title: { $regex: searchTerm, $options: "i" } },
        { overview: { $regex: searchTerm, $options: "i" } },
      ],
    });
    res.json({ results });
  } catch (err) {
    next(err);
  }
});

router.get("/person", async function (req, res, next) {
  const searchTerm = req.query.query;

  try {
    const results = await Person.find({
      name: { $regex: searchTerm, $options: "i" },
    });
    res.json({ results });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
