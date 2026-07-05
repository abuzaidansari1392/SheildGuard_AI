import { useState } from "react";

export default function ApiTables({ tables }) {
  const [search, setSearch] = useState("");
  const [sortState, setSortState] = useState({});

  const toggle = (ti, ci) => {
    setSortState((prev) => {
      const cur = prev[ti];
      if (cur?.col === ci)
        return { ...prev, [ti]: { col: ci, dir: cur.dir === "asc" ? "desc" : "asc" } };
      return { ...prev, [ti]: { col: ci, dir: "asc" } };
    });
  };

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-5 border-t border-gray-100 pt-6">
        <h2 className="text-xl font-semibold text-gray-900">Reference Tables</h2>
        <div className="flex items-center border border-gray-300 bg-white">
          <span className="text-gray-400 pl-2 text-xs select-none">🔍</span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter rows…"
            className="text-xs px-2 py-1.5 w-40 focus:outline-none bg-transparent"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-gray-400 hover:text-gray-600 pr-2 text-xs"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {tables.map((table, ti) => {
        const sort = sortState[ti];
        let rows = search.trim()
          ? table.rows.filter((r) =>
              r.some((c) => c.toLowerCase().includes(search.toLowerCase()))
            )
          : table.rows;

        if (sort) {
          rows = [...rows].sort((a, b) => {
            const cmp = a[sort.col].localeCompare(b[sort.col]);
            return sort.dir === "asc" ? cmp : -cmp;
          });
        }

        return (
          <div key={ti} className="mb-10" id={`table-${ti}`}>
            <h3 className="text-base font-semibold text-gray-800 mb-1 font-mono">
              {table.heading}
            </h3>
            <p className="text-sm text-gray-500 mb-3 leading-6">{table.description}</p>

            <div className="overflow-x-auto border border-gray-200">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-300">
                    {table.columns.map((col, ci) => (
                      <th
                        key={ci}
                        onClick={() => toggle(ti, ci)}
                        className="text-left px-3 py-2 font-semibold text-gray-700 text-xs uppercase tracking-wide cursor-pointer select-none hover:bg-gray-200 whitespace-nowrap border-r border-gray-200 last:border-r-0"
                      >
                        <span className="flex items-center gap-1">
                          {col}
                          <span className="text-gray-400 font-normal text-xs">
                            {sort?.col === ci ? (sort.dir === "asc" ? "▲" : "▼") : "↕"}
                          </span>
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={table.columns.length}
                        className="px-3 py-4 text-center text-gray-400 text-xs italic"
                      >
                        No rows match "{search}"
                      </td>
                    </tr>
                  ) : (
                    rows.map((row, ri) => (
                      <tr
                        key={ri}
                        className={`border-b border-gray-100 last:border-b-0 ${
                          ri % 2 === 0 ? "bg-white" : "bg-gray-50"
                        } hover:bg-orange-50 transition-colors`}
                      >
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={`px-3 py-2 border-r border-gray-100 last:border-r-0 leading-5 align-top ${
                              ci === 0
                                ? "font-mono text-xs text-orange-700 font-medium whitespace-nowrap"
                                : "text-xs text-gray-700"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              <div className="px-3 py-1.5 bg-gray-50 border-t border-gray-200 text-xs text-gray-400 flex justify-between">
                <span>
                  {rows.length} of {table.rows.length} rows
                  {search && (
                    <span className="text-orange-500"> matching "{search}"</span>
                  )}
                </span>
                <span>Click column headers to sort</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}