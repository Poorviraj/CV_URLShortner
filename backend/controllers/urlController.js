const Url = require("../models/Url");
const shortid = require("shortid");

exports.createShortUrl = async (req, res) => {
  const { originalUrl } = req.body;

  if (!originalUrl) {
    return res.status(400).json({ error: "Original URL is required" });
  }

  try {
    const shortId = shortid.generate();
    const newUrl = new Url({ originalUrl, shortId });
    await newUrl.save();

    res.json({ shortUrl: `http://localhost:5000/${shortId}`, originalUrl });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

exports.redirectUrl = async (req, res) => {
  try {
    const { shortId } = req.params;
    const url = await Url.findOne({ shortId });

    if (!url) return res.status(404).json({ error: "URL not found" });

    url.clicks++;
    url.locationData.push({ country: "Unknown" }); // Later add IP lookup
    await url.save();

    res.redirect(url.originalUrl);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

exports.getAnalytics = async (req, res) => {
  try {
    const { shortId } = req.params;
    const url = await Url.findOne({ shortId });

    if (!url) return res.status(404).json({ error: "URL not found" });

    res.json({
      totalClicks: url.clicks,
      locationData: url.locationData,
    });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};
