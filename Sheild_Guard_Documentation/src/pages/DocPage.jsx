import CollapsibleSection from "../components/CollapsibleSection";
import ParamExplorer from "../components/ParamExplorer";
import ApiTables from "../components/ApiTables";
import FeedbackButtons from "../components/FeedbackButtons";
import { NAV_ITEMS } from "../data/navItems";

export default function DocPage({ page, activePage, navigate, goPrev, goNext, currentIdx, navIds }) {
  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">

        {/* Breadcrumb */}
        <nav className="text-xs text-gray-400 mb-6 flex items-center gap-1">
          <button onClick={() => navigate("home")} className="hover:text-orange-500">
            scikit-learn
          </button>
          <span>›</span>
          <span className="text-gray-600">{page.title}</span>
        </nav>

        {/* Title */}
        <div className="flex items-start justify-between mb-4 gap-4">
          <h1 className="text-3xl font-semibold text-gray-900">{page.title}</h1>
          <div className="flex gap-2 shrink-0 mt-1">
            <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 font-mono whitespace-nowrap">
              v{page.version}
            </span>
            <button className="text-xs border border-gray-300 text-gray-500 px-2 py-0.5 hover:bg-gray-50">
              Edit
            </button>
          </div>
        </div>

        <p className="text-gray-700 mb-6 leading-7">{page.intro}</p>

        {/* Interactive param explorer */}
        {page.interactive?.type === "param-explorer" && (
          <ParamExplorer config={page.interactive} />
        )}

        {/* On-this-page TOC */}
        <div className="bg-gray-50 border border-gray-200 px-4 py-3 mb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            On this page
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {page.sections.map((s) => (
              <li key={s.heading}>
                <a
                  href={`#${s.heading.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-sm text-orange-600 hover:underline"
                >
                  {s.heading}
                </a>
              </li>
            ))}
            {page.tables?.map((t, i) => (
              <li key={`table-${i}`}>
                <a href={`#table-${i}`} className="text-sm text-orange-600 hover:underline">
                  {t.heading.split("—")[1]?.trim() ?? t.heading}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Sections */}
        <div className="mb-6">
          {page.sections.map((section, i) => (
            <CollapsibleSection
              key={i}
              heading={section.heading}
              text={section.text}
              code={section.code}
              output={section.output}
              defaultOpen={i === 0}
            />
          ))}
        </div>

        {/* API Reference tables */}
        {page.tables && <ApiTables tables={page.tables} />}

        {/* Note */}
        <div className="border-l-4 border-blue-400 bg-blue-50 px-4 py-3 mb-6">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> For more examples and detailed documentation, see the{" "}
            <button className="underline hover:text-blue-600">User Guide</button> and the{" "}
            <button className="underline hover:text-blue-600">full API reference</button>.
          </p>
        </div>

        {/* Feedback */}
        <div className="border border-gray-200 bg-gray-50 px-4 py-3 mb-8 flex items-center gap-4">
          <span className="text-sm text-gray-600">Was this page helpful?</span>
          <FeedbackButtons />
        </div>

        {/* Prev / Next */}
        <div className="flex justify-between items-center pt-6 border-t border-gray-200 text-sm">
          <button
            onClick={goPrev}
            disabled={currentIdx <= 0}
            className={`flex items-center gap-1 ${
              currentIdx <= 0 ? "text-gray-300 cursor-default" : "text-orange-600 hover:text-orange-700"
            }`}
          >
            ← {currentIdx > 0 ? NAV_ITEMS[currentIdx - 1].label : ""}
          </button>
          <span className="text-gray-400 text-xs font-mono">scikit-learn 1.4.0</span>
          <button
            onClick={goNext}
            disabled={currentIdx >= navIds.length - 1}
            className={`flex items-center gap-1 ${
              currentIdx >= navIds.length - 1 ? "text-gray-300 cursor-default" : "text-orange-600 hover:text-orange-700"
            }`}
          >
            {currentIdx < navIds.length - 1 ? NAV_ITEMS[currentIdx + 1].label : ""} →
          </button>
        </div>

      </div>
    </div>
  );
}