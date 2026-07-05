import { useState } from "react";
import CopyButton from "./CopyButton";

export default function ParamExplorer({ config }) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(config.params.map((p) => [p.name, p.default]))
  );

  const code = `from sklearn.linear_model import ${config.model}

model = ${config.model}(
${config.params
  .map(
    (p) =>
      `    ${p.name}=${
        typeof values[p.name] === "string" ? `"${values[p.name]}"` : values[p.name]
      }`
  )
  .join(",\n")}
)
model.fit(X_train, y_train)`;

  return (
    <div className="border border-orange-200 bg-orange-50 p-4 mb-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
          ⚡ Interactive Parameter Explorer
        </span>
        <span className="text-xs text-orange-400">— tweak values, see generated code</span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {config.params.map((param) => (
          <div key={param.name} className="bg-white border border-orange-100 p-3">
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm font-mono font-semibold text-gray-800">{param.name}</label>
              <span className="text-xs font-mono text-orange-600 bg-orange-50 px-1.5 py-0.5 border border-orange-200">
                {values[param.name]}
              </span>
            </div>
            <p className="text-xs text-gray-500 mb-2 leading-4">{param.desc}</p>

            {param.type === "select" ? (
              <select
                value={values[param.name]}
                onChange={(e) =>
                  setValues((v) => ({ ...v, [param.name]: e.target.value }))
                }
                className="text-xs border border-gray-300 px-2 py-1 w-full focus:outline-none focus:border-orange-400 bg-white font-mono"
              >
                {param.options.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                type="range"
                min={param.min}
                max={param.max}
                step={param.step}
                value={values[param.name]}
                onChange={(e) =>
                  setValues((v) => ({
                    ...v,
                    [param.name]:
                      param.type === "int"
                        ? parseInt(e.target.value)
                        : parseFloat(e.target.value),
                  }))
                }
                className="w-full accent-orange-500"
              />
            )}
          </div>
        ))}
      </div>

      <div className="border border-orange-200">
        <div className="flex items-center justify-between bg-orange-100 px-3 py-1.5 border-b border-orange-200">
          <span className="text-xs font-mono text-orange-700">Generated code</span>
          <CopyButton text={code} />
        </div>
        <pre className="bg-white p-4 text-sm font-mono text-gray-800 overflow-x-auto leading-6">
          {code}
        </pre>
      </div>
    </div>
  );
}