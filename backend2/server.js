const express = require("express");
const fetch = require("node-fetch");
const cheerio = require("cheerio");
const app = express();

const USER_AGENT = "Mozilla/5.0";

async function getHTML(url) {
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  return await res.text();
}

app.get("/api/hackerrank/:handle", async (req, res) => {
  try {
    const handle = req.params.handle;
    const html = await getHTML(`https://www.hackerrank.com/${handle}`);
    const $ = require("cheerio").load(html);
    const name = $("h1.profile-heading").text().trim();
    const avatar = $(".profile-image img").attr("src");
    const badges = $(".badge-title").map((i, el) => $(el).text().trim()).get();
    res.json({ name, avatar, badges });
  } catch {
    res.status(500).json({ error: "Failed to fetch HackerRank" });
  }
});

app.get("/api/codechef/:handle", async (req, res) => {
  try {
    const handle = req.params.handle;
    const html = await getHTML(`https://www.codechef.com/users/${handle}`);
    const $ = require("cheerio").load(html);
    const name = $("h2").first().text().trim();
    const rating = $(".rating-number").text().trim();
    const stars = $(".rating-star").text().trim();
    const avatar = $(".profile-image").attr("src");
    res.json({ name, rating, stars, avatar });
  } catch {
    res.status(500).json({ error: "Failed to fetch CodeChef" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
