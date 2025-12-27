import React, { useEffect, useState } from "react";

export default function HackerRank() {
  const username = "chandraathithyam"; // 👈 your HackerRank username
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/hackerrank/${username}`);
        if (!res.ok) throw new Error("Failed to fetch HackerRank data");
        const json = await res.json();
        setData(json.data);
      } catch (err) {
        console.error("Error fetching HackerRank data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [username]);

  // 🌀 Loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center p-10">
        <p className="text-green-600 font-semibold animate-pulse">Loading HackerRank profile...</p>
      </div>
    );
  }

  // ❌ Error state
  if (error) {
    return (
      <div className="text-center bg-red-50 border border-red-300 rounded-xl p-6 text-red-600">
        <p>⚠️ Error: {error}</p>
      </div>
    );
  }

  // 🧠 If no data returned
  if (!data) {
    return (
      <div className="text-center bg-yellow-50 border border-yellow-300 rounded-xl p-6 text-yellow-700">
        <p>No HackerRank data found for <b>{username}</b>.</p>
      </div>
    );
  }

  // ✅ Profile card
  return (
    <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-300 rounded-2xl shadow-lg p-6 hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-500">
      <div className="flex flex-col items-center text-center">
        {/* Avatar */}
       

        {/* Profile Info */}
        {/* <p className="text-xl font-semibold text-green-800 mb-1">
          {data.name || username}
        </p>
        <p className="text-sm text-gray-600 mb-2">@{username}</p> */}

        {/* Badge Summary */}
        <div className="mt-2 text-green-700 font-medium">
          🏅 Total Badges: <span className="font-bold">{data.badgeCount || 0}</span>
        </div>

        {/* All Badges */}
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {data.stars && data.stars.length > 0 ? (
            data.stars.map((badge, index) => (
              <div
                key={index}
                className="px-4 py-2 bg-green-500 text-white rounded-full shadow-md flex items-center gap-1"
              >
                <span>{badge.title}</span>
                <span>{"⭐".repeat(badge.stars)}</span>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No badges found</p>
          )}
        </div>

        {/* Motivation */}
        {/* <div className="mt-6 bg-white rounded-xl p-4 shadow-inner w-full">
          <p className="text-green-700 font-semibold mb-1">
            Track your coding journey 🎯
          </p>
          <p className="text-sm text-gray-500">
            Keep solving challenges to earn more badges and improve your rank!
          </p>
        </div> */}
      </div>
    </div>
  );
}
