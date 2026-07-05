import { useState } from "react";

export default function FeedbackButtons() {
  const [voted, setVoted] = useState(null);

  if (voted) {
    return <span className="text-sm text-green-600">Thanks for your feedback!</span>;
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={() => setVoted("yes")}
        className="text-sm border border-gray-300 px-3 py-0.5 hover:bg-green-50 hover:border-green-400 hover:text-green-700 transition-colors"
      >
        👍 Yes
      </button>
      <button
        onClick={() => setVoted("no")}
        className="text-sm border border-gray-300 px-3 py-0.5 hover:bg-red-50 hover:border-red-300 hover:text-red-600 transition-colors"
      >
        👎 No
      </button>
    </div>
  );
}