import { useState } from "react";
import { NAV_ITEMS } from "./data/navItems";
import { PAGES } from "./data/pages";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import HomePage from "./pages/HomePage";
import DocPage from "./pages/DocPage";

export default function App() {
  const navIds = NAV_ITEMS.map((n) => n.id);
  const [activePage, setActivePage]   = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navigate = (id) => { setActivePage(id); window.scrollTo(0, 0); };
  const currentIdx = navIds.indexOf(activePage);
  const goPrev = () => { if (currentIdx > 0) navigate(navIds[currentIdx - 1]); };
  const goNext = () => { if (currentIdx < navIds.length - 1) navigate(navIds[currentIdx + 1]); };

  const page = PAGES[activePage] || null;
  const isHome = activePage === "home";

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-white">

      <Navbar
        onNavigate={navigate}
        onToggleSidebar={() => setSidebarOpen((s) => !s)}
      />

      <div className="flex flex-1">

        {/* Sidebar — hidden on home if you prefer, but kept for easy navigation */}
        {sidebarOpen && (
          <Sidebar activePage={activePage} onNavigate={navigate} />
        )}

        {/* Main content */}
        <main className="flex-1 min-w-0">
          {isHome ? (
            <HomePage navigate={navigate} />
          ) : (
            <DocPage
              page={page}
              activePage={activePage}
              navigate={navigate}
              goPrev={goPrev}
              goNext={goNext}
              currentIdx={currentIdx}
              navIds={navIds}
            />
          )}
        </main>

        {/* Right TOC — doc pages only */}
        {!isHome && page && (
          <aside className="w-44 shrink-0 hidden xl:block sticky top-12 self-start h-[calc(100vh-3rem)] overflow-y-auto border-l border-gray-200 px-4 py-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Sections
            </p>
            <ul className="space-y-2">
              {page.sections.map((s) => (
                <li key={s.heading}>
                  <a
                    href={`#${s.heading.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-xs text-gray-500 hover:text-orange-600 leading-4 block"
                  >
                    {s.heading}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}

      </div>
    </div>
  );
}