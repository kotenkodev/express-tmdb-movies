require("dotenv").config();
var express = require("express");
const request = require("request");
var router = express.Router();

router.get("/", function (req, res, next) {
  res.render("index", { title: "Movie API Documentation" });
});

module.exports = router;
