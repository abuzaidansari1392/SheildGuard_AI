import { useState } from "react";
import { NAV_ITEMS } from "../data/navItems";
import CopyButton from "../components/CopyButton";

const FEATURES = [
  { icon: "🎯", title: "Classification",          navId: "supervised",      desc: "Identify which category an object belongs to. Applications: spam detection, image recognition.",                  example: "SVC, RandomForestClassifier, KNeighborsClassifier" },
  { icon: "📈", title: "Regression",               navId: "supervised",      desc: "Predict a continuous-valued attribute. Applications: drug response, stock prices.",                              example: "Ridge, Lasso, SVR, GradientBoostingRegressor" },
  { icon: "🔵", title: "Clustering",               navId: "unsupervised",    desc: "Automatic grouping of similar objects into sets. Applications: customer segmentation.",                          example: "KMeans, DBSCAN, AgglomerativeClustering" },
  { icon: "⬇️", title: "Dimensionality Reduction", navId: "unsupervised",    desc: "Reducing the number of random variables to consider. Applications: visualization.",                             example: "PCA, NMF, FeatureAgglomeration" },
  { icon: "⚙️", title: "Model Selection",           navId: "model-selection", desc: "Comparing, validating and choosing parameters and models. Applications: improved accuracy.",                    example: "GridSearchCV, cross_val_score, train_test_split" },
  { icon: "🔧", title: "Preprocessing",             navId: "api-reference",   desc: "Feature extraction and normalization. Applications: transforming input data for machine learning algorithms.",  example: "StandardScaler, MinMaxScaler, OneHotEncoder" },
];

const STATS = [
  { value: "50+",       label: "Algorithms" },
  { value: "1.4.0",    label: "Latest release" },
  { value: "BSD",       label: "License" },
  { value: "Python 3.8+", label: "Requirement" },
];

const PRINCIPLES = [
  { title: "Consistency",       body: "All objects share a common interface drawn from a limited set of methods. Estimators implement .fit(), predictors implement .predict(), and transformers implement .transform()." },
  { title: "Inspection",        body: "Constructor parameters and learned attributes are all public. Hyperparameters passed to constructors; learned attributes stored with a trailing underscore (e.g. coef_)." },
  { title: "Composition",       body: "Existing building blocks are reused as much as possible. Pipelines are built from sequences of transformers and an estimator." },
  { title: "Sensible defaults", body: "Whenever an operation requires a user-defined parameter, scikit-learn defines an appropriate default value to allow rapid prototyping." },
  { title: "Non-proliferation", body: "scikit-learn avoids defining a new class when an operation can be expressed as a NumPy array or SciPy sparse matrix." },
  { title: "Open source",       body: "Released under the BSD 3-Clause license. Free to use, modify and redistribute. No contributor license agreement required." },
];

const CHANGELOG = [
  { tag: "New",      color: "bg-green-100 text-green-700 border-green-300",   title: "HistGradientBoosting supports categorical features natively",  desc: "No need to encode categorical features before passing them to HistGradientBoosting estimators." },
  { tag: "Enhanced", color: "bg-blue-100 text-blue-700 border-blue-300",      title: "Array API support across estimators",                          desc: "Experimental support for Array API compatible inputs, enabling GPU acceleration via CuPy." },
  { tag: "New",      color: "bg-green-100 text-green-700 border-green-300",   title: "TunedThresholdClassifierCV",                                   desc: "A new meta-estimator to tune the decision threshold of a classifier using cross-validation." },
  { tag: "Improved", color: "bg-yellow-100 text-yellow-700 border-yellow-300",title: "Metadata routing — now stable",                               desc: "The metadata routing API has graduated from experimental to stable." },
  { tag: "New",      color: "bg-green-100 text-green-700 border-green-300",   title: "FixedThresholdClassifier",                                     desc: "Wraps a binary classifier and makes .predict() use a custom threshold instead of the default 0.5." },
];

const DEPS = [
  ["NumPy",         "1.17.3", "Array computation",                         "Yes"],
  ["SciPy",         "1.3.2",  "Scientific computing routines",             "Yes"],
  ["joblib",        "1.1.1",  "Lightweight pipelining and parallelism",    "Yes"],
  ["threadpoolctl", "2.0.0",  "Thread-pool control",                       "Yes"],
  ["matplotlib",    "3.1.3",  "Plotting utilities (sklearn.plot.*)",       "No"],
  ["pandas",        "1.0.5",  "DataFrame input support",                   "No"],
  ["Pillow",        "7.1.2",  "Image loading for datasets",                "No"],
  ["pyamg",         "4.0.0",  "Algebraic multigrid solvers",               "No"],
];

const QUICK_CODE = `from sklearn.datasets import load_iris
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)

clf = RandomForestClassifier(n_estimators=100)
clf.fit(X_train, y_train)
print(clf.score(X_test, y_test))  # 0.973...`;

export default function HomePage({ navigate }) {
  return (
    <div className="flex-1">
      {/* ── Hero ── */}
      <div className="bg-gray-50 border-b border-gray-200 px-10 py-14">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-orange-500 font-bold text-2xl tracking-tight">SheildGuard AI</span>
            <span className="text-xs bg-orange-100 text-orange-700 border border-orange-300 px-2 py-0.5 font-mono">v1.4.0</span>
          </div>
          <h1 className="text-4xl font-semibold text-gray-900 mb-4 leading-tight">
            SheildGuard AI use Python to secure your AI applications with ease and confidence.
          </h1>
          <p className="text-gray-600 text-lg leading-8 max-w-2xl mb-8">
            Simple and efficient tools for predictive data analysis. Accessible to everybody, and reusable in various contexts. Built on NumPy, SciPy, and matplotlib. Open source, commercially usable — BSD license.
          </p>

          {/* Stats */}
          <div className="flex gap-8 mb-8 border-t border-gray-200 pt-6">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="text-xl font-semibold text-gray-900 font-mono">{s.value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => navigate("getting-started")}
              className="bg-orange-500 text-white text-sm px-5 py-2 font-medium hover:bg-orange-600 transition-colors"
            >
              Getting Started →
            </button>
            <button
              onClick={() => navigate("api-reference")}
              className="border border-gray-400 text-gray-700 text-sm px-5 py-2 hover:bg-white transition-colors"
            >
              API Reference
            </button>
            <button
              onClick={() => navigate("installation")}
              className="border border-gray-300 text-gray-500 text-sm px-5 py-2 hover:bg-white transition-colors font-mono"
            >
              pip install scikit-learn
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-10 py-10">

        {/* Quick example */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-1">Quick example</h2>
          <p className="text-sm text-gray-500 mb-4">Train a classifier in five lines of code.</p>
          <div className="border border-gray-200">
            <div className="flex items-center justify-between bg-gray-50 border-b border-gray-200 px-3 py-1.5">
              <span className="text-xs text-gray-400 font-mono">Python</span>
              <CopyButton text={QUICK_CODE} />
            </div>
            <pre className="bg-gray-100 p-4 text-sm font-mono leading-6 text-gray-800 overflow-x-auto">
              {QUICK_CODE}
            </pre>
          </div>
        </section>

        {/* Feature list */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-1">What SheildGuard AI can do</h2>
          <p className="text-sm text-gray-500 mb-6">
            Six core capabilities, each with a consistent API across dozens of algorithms.
          </p>
          <div className="border border-gray-200">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className={`flex gap-4 px-5 py-4 hover:bg-gray-50 transition-colors ${
                  i !== FEATURES.length - 1 ? "border-b border-gray-100" : ""
                }`}
              >
                <div className="text-xl shrink-0 mt-0.5">{f.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="text-sm font-semibold text-gray-900">{f.title}</span>
                    <button
                      onClick={() => navigate(f.navId)}
                      className="text-xs text-orange-600 hover:underline"
                    >
                      View docs →
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 leading-5 mb-1">{f.desc}</p>
                  <p className="text-xs text-gray-400 font-mono">{f.example}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Design principles */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Design principles</h2>
          <div className="grid grid-cols-3 gap-6">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="border-t-2 border-orange-300 pt-3">
                <h3 className="text-sm font-semibold text-gray-800 mb-1">{p.title}</h3>
                <p className="text-xs text-gray-600 leading-5">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What's new */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">What's new in version 1.4</h2>
          <div className="border border-gray-200">
            {CHANGELOG.map((item, i) => (
              <div
                key={i}
                className={`flex gap-3 px-4 py-3 ${i !== CHANGELOG.length - 1 ? "border-b border-gray-100" : ""}`}
              >
                <span className={`text-xs border px-1.5 py-0.5 h-fit shrink-0 mt-0.5 font-medium ${item.color}`}>
                  {item.tag}
                </span>
                <div>
                  <p className="text-sm font-medium text-gray-800">{item.title}</p>
                  <p className="text-xs text-gray-500 leading-5 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dependencies table */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Dependencies</h2>
          <div className="overflow-x-auto border border-gray-200">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-300">
                  {["Package", "Min. version", "Purpose", "Required"].map((h) => (
                    <th
                      key={h}
                      className="text-left px-3 py-2 text-xs font-semibold text-gray-700 uppercase tracking-wide border-r border-gray-200 last:border-r-0"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DEPS.map(([pkg, ver, purpose, req], ri) => (
                  <tr
                    key={pkg}
                    className={`border-b border-gray-100 last:border-b-0 ${
                      ri % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } hover:bg-orange-50 transition-colors`}
                  >
                    <td className="px-3 py-2 font-mono text-xs text-orange-700 font-medium border-r border-gray-100">{pkg}</td>
                    <td className="px-3 py-2 text-xs text-gray-700 font-mono border-r border-gray-100">{ver}</td>
                    <td className="px-3 py-2 text-xs text-gray-600 border-r border-gray-100">{purpose}</td>
                    <td className="px-3 py-2 text-xs">
                      <span
                        className={`px-1.5 py-0.5 border text-xs ${
                          req === "Yes"
                            ? "border-orange-300 bg-orange-50 text-orange-700"
                            : "border-gray-200 bg-gray-50 text-gray-500"
                        }`}
                      >
                        {req}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer links */}
        <div className="border-t border-gray-200 pt-8 pb-4 flex flex-wrap gap-6 text-sm text-gray-500">
          {NAV_ITEMS.map((n) => (
            <button key={n.id} onClick={() => navigate(n.id)} className="hover:text-orange-600 hover:underline">
              {n.label}
            </button>
          ))}
          <span className="ml-auto text-xs text-gray-400 font-mono">scikit-learn 1.4.0 · BSD License</span>
        </div>
      </div>
    </div>
  );
}