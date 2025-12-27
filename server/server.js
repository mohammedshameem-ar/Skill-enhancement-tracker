import express from "express";
import fetch from "node-fetch";
import * as cheerio from "cheerio";
import cors from "cors";

const app = express();
app.use(cors());

// -------------------- CODECHEF --------------------
app.get("/api/codechef/:handle", async (req, res) => {
  try {
    const { handle } = req.params;
    const response = await fetch(`https://www.codechef.com/users/${handle}`);
    const html = await response.text();
    const $ = cheerio.load(html);

    const name = $("h2").first().text().trim();
    const rating = $(".rating-number").text().trim();
    const stars = $(".rating").first().text().trim();
    const country = $(".user-country-name").text().trim();
    const avatar = $(".profileImage").attr("src");

    res.json({
      ok: true,
      data: { handle, name, rating, stars, country, avatar },
    });
  } catch (err) {
    console.error("❌ CodeChef Error:", err.message);
    res.json({ ok: false, error: "Failed to fetch CodeChef profile" });
  }
});

// -------------------- HACKERRANK --------------------
app.get("/api/hackerrank/:handle", async (req, res) => {
  try {
    const { handle } = req.params;
    const response = await fetch(`https://www.hackerrank.com/${handle}`);
    const html = await response.text();
    const $ = cheerio.load(html);

    const name =
      $("h1.profile-heading").text().trim() ||
      $("meta[property='profile:username']").attr("content");
    const avatar = $(".profile-image img").attr("src");

    // ✅ Collect all badges
    const badges = $(".badge-title")
      .map((i, el) => $(el).text().trim())
      .get()
      .filter((b) => b.length > 0);

    // ✅ Extract badge + star count details
    const stars = $(".hacker-badge")
      .map((i, el) => {
        const title = $(el).find(".badge-title").text().trim();
        const starCount = $(el).find(".star").length;
        return { title, stars: starCount };
      })
      .get();

    const badgeCount = badges.length;

    res.json({
      ok: true,
      data: {
        handle,
        name,
        avatar,
        badges,
        badgeCount,
        stars,
      },
    });
  } catch (err) {
    console.error("❌ HackerRank Error:", err.message);
    res.json({ ok: false, error: "Failed to fetch HackerRank profile" });
  }
});

// -------------------- SERVER START --------------------
app.listen(5000, () => {
  console.log("✅ Backend running on http://localhost:5000");
});
