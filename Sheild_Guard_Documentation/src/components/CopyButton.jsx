import { useState } from "react";

export default function CopyButton({ text }) {
  const [state, setState] = useState("idle");

  const handle = () => {
    navigator.clipboard.writeText(text).then(() => {
      setState("copied");
      setTimeout(() => setState("idle"), 2000);
    });
  };

  return (
    <button
      onClick={handle}
      className={`text-xs px-2 py-0.5 border font-mono transition-colors ${
        state === "copied"
          ? "border-green-400 text-green-600 bg-green-50"
          : "border-gray-300 text-gray-400 hover:text-gray-700 bg-gray-50 hover:bg-gray-100"
      }`}
    >
      {state === "copied" ? "✓ Copied" : "Copy"}
    </button>
  );
}