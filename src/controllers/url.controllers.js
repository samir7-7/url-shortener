import { createShortUrl, getNextSequence } from "../utils/index.js";
import { Url } from "../models/url.models.js";

const generateShortUrl = async (req, res) => {
  if (!req.body) {
    return res.status(400).json({
      error: "Request body is missing",
    });
  }
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({
      error: "URL is required",
    });
  }

  try {
    // get next unique number
    const seq = await getNextSequence("url_counter");

    // convert to base62
    const shortUrl = createShortUrl(seq);

    console.log("Generated short URL:", shortUrl);

    res.status(201).json({
      shortUrl,
    });

    const urlDoc = await Url.create({
      originalUrl: url,
      shortUrl,
      urlId: seq,
      totalClicks: 0,
    });

    console.log("URL document created:", urlDoc);
  } catch (error) {
    console.error("Error generating short URL:", error);

    res.status(500).json({
      error: "Internal Server Error",
    });
  }
};

const redirectToOriginalUrl = async (req, res) => {
  const { shortUrl } = req.params;
  try {
    const urlDoc = await Url.findOne({ shortUrl });
    if (!urlDoc) {
      return res.status(404).json({
        error: "Short URL not found",
      });
    }
    // Ensure the original URL has protocol, default to https if missing
    let redirectUrl = urlDoc.originalUrl;
    if (
      !redirectUrl.startsWith("http://") &&
      !redirectUrl.startsWith("https://")
    ) {
      redirectUrl = "https://" + redirectUrl;
    }

    // Increment clicks using findOneAndUpdate for atomicity and redirect with 302 (Found)
    // 301 redirects are cached by browsers, preventing future clicks from hitting the server.
    await Url.findOneAndUpdate({ shortUrl }, { $inc: { totalClicks: 1 } });

    res.redirect(302, redirectUrl);
  } catch (error) {
    console.error("Error finding short URL:", error);
    res.status(500).json({
      error: "Internal Server Error",
    });
  }
};

export { generateShortUrl, redirectToOriginalUrl };
