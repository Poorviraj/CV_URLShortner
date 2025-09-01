const mongoose = require("mongoose");

const UrlSchema = new mongoose.Schema({
  originalUrl: { type: String, required: true },
  shortId: { type: String, required: true, unique: true },
  clicks: { type: Number, default: 0 },
  locationData: [{ country: String, date: { type: Date, default: Date.now } }],
}, { timestamps: true });

module.exports = mongoose.model("Url", UrlSchema);
