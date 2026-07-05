import { useState } from "react";
import CopyButton from "./CopyButton";

export default function CodeBlock({ code, output }) {
  const [tab, setTab] = useState("code");

  return (
    <div className="border border-gray-200 mb-4">
      <div className="flex items-center justify-between bg-gray-50 border-b border-gray-200 px-3 py-1.5">
        <div className="flex gap-1">
          <button
            onClick={() => setTab("code")}
            className={`text-xs px-2 py-0.5 border ${
              tab === "code"
                ? "border-orange-300 bg-orange-50 text-orange-700 font-medium"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Code
          </button>
          {output && (
            <button
              onClick={() => setTab("output")}
              className={`text-xs px-2 py-0.5 border ${
                tab === "output"
                  ? "border-orange-300 bg-orange-50 text-orange-700 font-medium"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Output
            </button>
          )}
        </div>
        <CopyButton text={tab === "output" && output ? output : code} />
      </div>
      <pre className="bg-gray-100 p-4 text-sm font-mono overflow-x-auto leading-6 text-gray-800">
        <code>{tab === "output" && output ? output : code}</code>
      </pre>
    </div>
  );
}