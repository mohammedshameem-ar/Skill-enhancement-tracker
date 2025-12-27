import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors()); // enable frontend access

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

// ✅ LeetCode route
app.get("/leetcode/:username", async (req, res) => {
  const { username } = req.params;

  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        username
        submitStats {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables: { username } }),
    });

    const data = await response.json();
    res.json(data.data.matchedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch from LeetCode" });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));