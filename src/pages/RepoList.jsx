import React, { useEffect, useState } from "react";
import "./universal.css";
const RepoList = ({ username }) => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const token = import.meta.env.VITE_GITHUB_TOKEN;
// replace with your personal access token

  fetch(`https://api.github.com/users/${username}/repos`, {
    headers: {
      Authorization: `Bearer ${token}`,  // ✅ correct format
      Accept: "application/vnd.github.v3+json"
    },
  })
    .then((res) => res.json())
    .then((data) => {
      
      if (Array.isArray(data)) setRepos(data);
      setLoading(false);
    })
    .catch((error) => {
      console.error("Error fetching repos:", error);
      setLoading(false);
    });
}, [username]);


  if (loading) return <p>Loading repositories...</p>;
  if (!repos.length) return <p>No repositories found.</p>;

  return (
    <div style={styles.grid} className="repo-list">
      {repos.map((repo) => (
        <div key={repo.id} style={styles.card} className="repo-card">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.repoName}
          >
            {repo.name}
          </a>
          <p style={styles.description}>{repo.description || "No description"}</p>
          <div style={styles.stats}>
            ⭐ {repo.stargazers_count} | 🍴 {repo.forks_count}
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  card: {
    padding: "20px",
    borderRadius: "12px",
    backgroundColor: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "pointer",
  },
  repoName: {
    fontSize: "1.2rem",
    fontWeight: "600",
    color: "#1d4ed8",
    textDecoration: "none",
  },
  description: {
    fontSize: "0.9rem",
    color: "#4b5563",
    marginTop: "8px",
  },
  stats: {
    fontSize: "0.8rem",
    color: "#9ca3af",
    marginTop: "10px",
  },
};

export default RepoList;
