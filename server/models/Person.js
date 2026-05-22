const mongoose = require("mongoose");

const personSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  popularity: Number,
  profile_path: String,
  known_for: [mongoose.Schema.Types.Mixed],
  adult: Boolean,
}, { collection: "people" });

module.exports = mongoose.model("Person", personSchema);
