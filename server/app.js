require("dotenv").config();
var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
const helmet = require("helmet");
const mongoose = require("mongoose");

var indexRouter = require("./routes/index");
var movieRouter = require("./routes/movie");
var searchRouter = require("./routes/search");

const apiKey = process.env.API_KEY;
const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/movieSite";

mongoose
  .connect(mongoUri)
  .then(() => console.log("Connected to MongoDB..."))
  .catch((err) => console.error("Could not connect to MongoDB...", err));

var app = express();
app.use(helmet());

app.use((req, res, next) => {
  if (req.path === "/") {
    return next();
  }

  if (
    req.path.startsWith("/stylesheets") ||
    req.path.startsWith("/javascripts") ||
    req.path.startsWith("/images")
  ) {
    return next();
  }

  if (req.query.api_key != apiKey) {
    return res.status(401).json({ message: "Invalid API key" });
  }
  next();
});

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/movie", movieRouter);
app.use("/search", searchRouter);

app.use(function (req, res, next) {
  next(createError(404));
});

app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
