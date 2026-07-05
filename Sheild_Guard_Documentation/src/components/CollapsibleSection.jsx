import { useState } from "react";
import CodeBlock from "./CodeBlock";

export default function CollapsibleSection({ heading, text, code, output, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = heading.toLowerCase().replace(/\s+/g, "-");

  return (
    <section className="mb-0 border-t border-gray-100 pt-5 pb-1" id={id}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 w-full text-left group mb-2"
      >
        <span
          style={{
            display: "inline-block",
            transition: "transform 0.15s",
            transform: open ? "rotate(90deg)" : "rotate(0deg)",
          }}
          className="text-gray-400 text-xs select-none"
        >
          ▶
        </span>
        <h2 className="text-xl font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
          {heading}
        </h2>
        <a
          href={`#${id}`}
          onClick={(e) => e.stopPropagation()}
          className="ml-auto text-xs text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity font-mono hover:text-orange-400"
        >
          #{id}
        </a>
      </button>

      {open && (
        <div className="ml-5">
          <p className="text-gray-700 mb-4 leading-7">{text}</p>
          {code && <CodeBlock code={code} output={output} />}
        </div>
      )}
    </section>
  );
}