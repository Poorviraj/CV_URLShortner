const express = require("express");
const router = express.Router();
const { createShortUrl, redirectUrl, getAnalytics } = require("../controllers/urlController");

router.post("/shorten", createShortUrl);
router.get("/:shortId", redirectUrl);
router.get("/analytics/:shortId", getAnalytics);

module.exports = router;
