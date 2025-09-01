import React, { useState } from "react";
import axios from "axios";

const UrlList = () => {
  const [shortId, setShortId] = useState("");
  const [analytics, setAnalytics] = useState(null);

  const fetchAnalytics = async () => {
    const res = await axios.get(`http://localhost:5000/analytics/${shortId}`);
    setAnalytics(res.data);
  };

  return (
    <div className="mt-6 bg-white p-4 rounded shadow w-full max-w-md">
      <h2 className="text-lg font-semibold mb-4">Analytics</h2>
      <input
        type="text"
        placeholder="Enter Short ID..."
        value={shortId}
        onChange={(e) => setShortId(e.target.value)}
        className="border p-2 rounded w-full"
      />
      <button
        onClick={fetchAnalytics}
        className="bg-green-500 text-white p-2 rounded mt-2"
      >
        Get Analytics
      </button>

      {analytics && (
        <div className="mt-4">
          <p><strong>Total Clicks:</strong> {analytics.totalClicks}</p>
          <p><strong>Locations:</strong> {analytics.locationData.length}</p>
        </div>
      )}
    </div>
  );
};

export default UrlList;
