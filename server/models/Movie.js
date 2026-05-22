const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: String,
  overview: String,
  poster_path: String,
  backdrop_path: String,
  vote_average: Number,
  vote_count: Number,
  release_date: String,
  genre_ids: [Number],
  adult: Boolean,
  video: Boolean,
  popularity: Number,
  original_language: String,
  original_title: String,
});

module.exports = mongoose.model("Movie", movieSchema);
