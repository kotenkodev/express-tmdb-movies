const mongoose = require("mongoose");

const movieDetailSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  adult: Boolean,
  backdrop_path: String,
  belongs_to_collection: mongoose.Schema.Types.Mixed,
  budget: Number,
  genres: [mongoose.Schema.Types.Mixed],
  homepage: String,
  imdb_id: String,
  original_language: String,
  original_title: String,
  overview: String,
  popularity: Number,
  poster_path: String,
  production_companies: [mongoose.Schema.Types.Mixed],
  production_countries: [mongoose.Schema.Types.Mixed],
  release_date: String,
  revenue: Number,
  runtime: Number,
  spoken_languages: [mongoose.Schema.Types.Mixed],
  status: String,
  tagline: String,
  title: String,
  video: Boolean,
  vote_average: Number,
  vote_count: Number,
}, { collection: "moviesDetails" });

module.exports = mongoose.model("MovieDetail", movieDetailSchema);
