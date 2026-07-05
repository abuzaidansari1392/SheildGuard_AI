import { useState, useRef, useEffect } from "react";
import SearchDropdown from "./SearchDropdown";

export default function Navbar({ onNavigate, onToggleSidebar }) {
  const [search, setSearch]       = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="bg-gray-100 border-b border-gray-300 px-6 py-3 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="text-gray-500 hover:text-gray-700 text-lg leading-none select-none mr-1"
          title="Toggle sidebar"
        >
          ☰
        </button>
        <span
          onClick={() => onNavigate("home")}
          className="text-orange-500 font-bold text-base tracking-tight select-none cursor-pointer hover:text-orange-600"
        >
          SheildGuard AI
        </span>
        <span className="text-gray-400 text-sm hidden sm:inline">1.4 documentation</span>
      </div>

      <div className="relative" ref={searchRef}>
        <div className="flex items-center border border-gray-300 bg-white">
          <span className="text-gray-400 pl-2 text-sm select-none">🔍</span>
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setSearchOpen(true); }}
            onFocus={() => setSearchOpen(true)}
            placeholder="Search docs…"
            className="text-sm px-2 py-1.5 w-52 focus:outline-none bg-transparent"
          />
          {search && (
            <button
              onClick={() => { setSearch(""); setSearchOpen(false); }}
              className="text-gray-400 hover:text-gray-600 pr-2 text-xs"
            >
              ✕
            </button>
          )}
        </div>

        {searchOpen && search && (
          <SearchDropdown
            query={search}
            onSelect={(id) => { onNavigate(id); setSearch(""); }}
            onClose={() => setSearchOpen(false)}
          />
        )}
      </div>
    </header>
  );
}