import React, { useEffect, useState } from "react";

function LeetCodeStats({ username }) {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:4000/leetcode/${username}`)
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error("Error fetching:", err));
  }, [username]);

  if (!stats) return <p>Loading...</p>;

  const solved = stats?.submitStats?.acSubmissionNum || [];
  const total = solved.find((d) => d.difficulty === "All")?.count ?? 0;
  const easy = solved.find((d) => d.difficulty === "Easy")?.count ?? 0;
  const medium = solved.find((d) => d.difficulty === "Medium")?.count ?? 0;
  const hard = solved.find((d) => d.difficulty === "Hard")?.count ?? 0;

  return (
    <div style={styles.card}>
      <h3 style={styles.username}>LeetCode Stats</h3>
      <div style={styles.grid}>
        <div style={{ ...styles.statBox, backgroundColor: "#ede7e7ff" }}>
          <p>Total</p>
          <p style={styles.count}>{total}</p>
        </div>
        <div style={{ ...styles.statBox, backgroundColor: "#096e00ff" }}>
          <p>Easy</p>
          <p style={styles.count}>{easy}</p>
        </div>
        <div style={{ ...styles.statBox, backgroundColor: "#ffbb00ff" }}>
          <p>Medium</p>
          <p style={styles.count}>{medium}</p>
        </div>
        <div style={{ ...styles.statBox, backgroundColor: "#de3939ff" }}>
          <p>Hard</p>
          <p style={styles.count}>{hard}</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    padding: "20px",
    borderRadius: "12px",
    backgroundColor: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  },
  username: {
    fontSize: "1.5rem",
    fontWeight: "600",
    marginBottom: "20px",
  },
  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },
  statBox: {
    flex: "1 1 120px",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
    fontWeight: "600",
    transition: "transform 0.2s",
  },
  count: {
    fontSize: "1.5rem",
    marginTop: "5px",
  },
};

export default LeetCodeStats;
