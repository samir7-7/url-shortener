import { Router } from "express";
import {
  generateShortUrl,
  redirectToOriginalUrl,
} from "../controllers/url.controllers.js";
import { Url } from "../models/url.models.js";

const router = Router();

router.route("/").post(generateShortUrl);

router.route("/stats/:shortUrl").get(async (req, res) => {
  const { shortUrl } = req.params;
  try {
    const urlDoc = await Url.findOne({ shortUrl });
    if (!urlDoc) {
      return res.status(404).json({
        error: "Short URL not found",
      });
    }
    res.status(200).json({
      originalUrl: urlDoc.originalUrl,
      shortUrl: urlDoc.shortUrl,
      totalClicks: urlDoc.totalClicks,
    });
  } catch (error) {
    console.error("Error fetching URL stats:", error);
    res.status(500).json({
      error: "Internal Server Error",
    });
  }
});

// now I want that when user access the short URL, it should redirect to the original URL. For example, if the short URL is http://localhost:3000/abc, it should redirect to the original URL that was stored in the database for that short URL.
router.route("/:shortUrl").get(redirectToOriginalUrl);
export default router;
