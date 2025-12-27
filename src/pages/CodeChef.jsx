import React, { useEffect, useState } from "react";

export default function CodeChef() {
  const username = "chandraathithyaM"; // 👈 Enter your CodeChef handle here
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/codechef/${username}`);
        const json = await res.json();
        setData(json.data);
      } catch (err) {
        console.error("Error fetching CodeChef data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [username]);

  if (loading)
    return (
      <div className="animate-pulse bg-white border border-blue-200 rounded-2xl shadow-md p-6 text-center">
        <p className="text-blue-700 font-semibold">Loading CodeChef Profile...</p>
      </div>
    );

  if (!data)
    return (
      <div className="bg-white border border-blue-200 rounded-2xl shadow-md p-6 text-center">
        <p className="text-red-500">No data found for {username}</p>
      </div>
    );

  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-300 rounded-2xl shadow-lg p-6 hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-500">
      {/* Header */}
      {/* Profile Content */}
      <div className="flex flex-col items-center text-center">
        {/* Avatar */}
        {/* <img
          src="https://cdn.iconscout.com/icon/free/png-256/free-codechef-3521502-2944988.png"
          alt="CodeChef Logo"
          className="w-20 h-20 mb-4 rounded-full border-4 border-blue-400 shadow-md bg-white"
        /> */}

        {/* Username */}
        <p className="text-xl font-semibold text-blue-800 mb-1">
          {data.username || username}
        </p>

        {/* Country */}
        {data.country && (
          <p className="text-sm text-gray-600 mb-2">
            🌍 {data.country}
          </p>
        )}

        {/* Stats Section */}
        <div className="mt-4 bg-white rounded-xl shadow-inner p-4 w-full">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-2 rounded-lg hover:bg-blue-50 transition-all">
              <p className="text-sm text-gray-500">Rating</p>
              <p className="text-lg font-bold text-blue-600">{data.rating || "N/A"}</p>
            </div>
            <div className="p-2 rounded-lg hover:bg-blue-50 transition-all">
              <p className="text-sm text-gray-500">Stars</p>
              <p className="text-lg font-bold text-yellow-500">
                {"⭐".repeat(data.stars ? Number(data.stars) : 0) || "N/A"}
              </p>
            </div>
            <div className="p-2 rounded-lg hover:bg-blue-50 transition-all">
              <p className="text-sm text-gray-500">Rank</p>
              <p className="text-lg font-bold text-green-600">
                {data.rank || "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* Message */}
        <div className="mt-6 text-blue-600 text-sm font-medium">
          Performance visualized by rating progress 📈
        </div>
      </div>
    </div>
  );
}
