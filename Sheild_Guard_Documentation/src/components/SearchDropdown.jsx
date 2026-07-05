import { useMemo } from "react";
import { PAGES } from "../data/pages";

export default function SearchDropdown({ query, onSelect, onClose }) {
  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    const hits = [];

    for (const [id, page] of Object.entries(PAGES)) {
      if (page.title.toLowerCase().includes(q)) {
        hits.push({ id, label: page.title, sub: "Page" });
      }
      for (const s of page.sections) {
        if (s.heading.toLowerCase().includes(q)) {
          hits.push({ id, label: s.heading, sub: page.title });
        }
      }
    }
    return hits.slice(0, 8);
  }, [query]);

  if (!results.length) {
    return (
      <div className="absolute right-0 top-full mt-1 w-72 bg-white border border-gray-300 z-50 px-3 py-2 text-sm text-gray-400">
        No results for "{query}"
      </div>
    );
  }

  return (
    <div className="absolute right-0 top-full mt-1 w-72 bg-white border border-gray-300 z-50">
      {results.map((r, i) => (
        <button
          key={i}
          onClick={() => { onSelect(r.id); onClose(); }}
          className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 border-b border-gray-100 last:border-0 flex items-baseline gap-2"
        >
          <span className="text-gray-800">{r.label}</span>
          <span className="text-xs text-gray-400 ml-auto">{r.sub}</span>
        </button>
      ))}
    </div>
  );
}