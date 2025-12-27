import React from "react";
import RepoList from "./RepoList";
import LeetCodeStats from "./LeetCodeStats";
import HackerRank from "./HackerRank";
import CodeChef from "./CodeChef";
import "./universal.css";

function Universal() {
  return (
    <>
      {/* 🌟 Header */}
      <div className="bg-gradient-to-r from-blue-400 to-green-400 text-white px-10 py-3 rounded-xl shadow-md mb-12 text-center">
  
      </div>

      {/* 🧩 Dashboard Container */}
      <div className="dashboard-container">
        <div className="git">
          <section>
            <h2>GitHub Repositories</h2>
            <RepoList username="chandraathithyaM" />
          </section>
        </div>

        <div className="leet">
          <section>
            <h2>LeetCode</h2>
            <LeetCodeStats username="chandraathithyaM" />
          </section>
        </div>
       

<div className="hackerrank">
  <section>
    <h2>HackerRank</h2>
    <div className="hackerrank-content">
      <HackerRank />
    </div>
  </section>
</div>
<div className="codechef">
  <section>
    <h2>CodeChef</h2>
    <div className="codechef-content">
      <CodeChef />
    </div>
  </section>
</div>

      </div>

    
    </>
  );
}

export default Universal;
