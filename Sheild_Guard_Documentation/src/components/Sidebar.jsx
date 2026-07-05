import { NAV_ITEMS } from "../data/navItems";
import { PAGES } from "../data/pages";

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <nav className="w-60 shrink-0 bg-white border-r border-gray-300 sticky top-12 self-start h-[calc(100vh-3rem)] overflow-y-auto">
      <div className="px-3 pt-5 pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 px-2">
          User Guide
        </p>

        <ul className="space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onNavigate(item.id)}
                className={`w-full text-left text-sm px-2 py-1.5 flex items-center gap-2 transition-colors ${
                  activePage === item.id
                    ? "bg-orange-50 text-orange-700 border-l-2 border-orange-500 font-medium"
                    : "text-gray-700 border-l-2 border-transparent hover:bg-gray-50 hover:border-gray-300"
                }`}
              >
                <span className="text-xs">{item.icon}</span>
                {item.label}
              </button>

              {/* Sub-section links for active page */}
              {activePage === item.id && (
                <ul className="ml-5 mt-0.5 space-y-0.5 mb-1">
                  {PAGES[item.id]?.sections.map((s) => (
                    <li key={s.heading}>
                      <a
                        href={`#${s.heading.toLowerCase().replace(/\s+/g, "-")}`}
                        className="block text-xs text-gray-500 py-0.5 px-2 hover:text-orange-600 truncate"
                      >
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-4 border-t border-gray-200">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 px-2">
            More
          </p>
          {["Changelog", "Contributing", "FAQ", "GitHub"].map((link) => (
            <button
              key={link}
              className="w-full text-left text-xs px-2 py-1 text-gray-500 hover:text-gray-700 hover:bg-gray-50 border-l-2 border-transparent"
            >
              {link}
            </button>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200 px-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Version
          </p>
          <select className="text-xs border border-gray-300 px-2 py-1 w-full focus:outline-none focus:border-orange-400 bg-white">
            <option>1.4 (stable)</option>
            <option>1.3</option>
            <option>1.2</option>
            <option>dev</option>
          </select>
        </div>
      </div>
    </nav>
  );
}