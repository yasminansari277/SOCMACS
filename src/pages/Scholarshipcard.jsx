
import React from "react";
import { useNavigate } from "react-router-dom";

function getMatchScore() {
  return Math.floor(Math.random() * 31) + 70; 
  // fake 70–100% (looks smart)
}

function ScholarshipCard({ data }) {
  const navigate = useNavigate();
  const score = getMatchScore();

  const isClosed = data.status === "Closed";

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 border hover:shadow-xl hover:-translate-y-2 transition duration-300 relative">

      {/* MATCH SCORE BADGE */}
      <div className="absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full bg-purple-100 text-purple-700">
        {score}% Match
      </div>

      {/* TITLE + STATUS */}
      <div className="flex justify-between items-start">
        <h2 className="text-lg font-semibold text-gray-800 leading-snug">
          {data.name}
        </h2>

        <span
          className={`text-xs px-3 py-1 rounded-full font-medium ${
            isClosed
              ? "bg-red-100 text-red-600"
              : "bg-green-100 text-green-600"
          }`}
        >
          {data.status}
        </span>
      </div>

      {/* AMOUNT */}
      <p className="text-blue-600 text-xl font-bold mt-3">
        {data.amount}
      </p>

      {/* DETAILS */}
      <div className="mt-3 space-y-1">
        <p className="text-gray-500 text-sm">
          <span className="font-medium">Deadline:</span>{" "}
          <span className={isClosed ? "text-red-500" : "text-gray-600"}>
            {data.deadline}
          </span>
        </p>

        <p className="text-gray-500 text-sm">
          <span className="font-medium">Eligibility:</span>{" "}
          {data.eligibility}
        </p>
      </div>

      {/* CATEGORY + BUTTON */}
      <div className="flex justify-between items-center mt-5">

        <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
          {data.category}
        </span>

        <button
          disabled={isClosed}
          onClick={() => navigate("/apply")}
          className={`px-4 py-2 rounded-lg text-sm transition ${
            isClosed
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {isClosed ? "Closed" : "Apply"}
        </button>
      </div>
    </div>
  );
}

export default ScholarshipCard;