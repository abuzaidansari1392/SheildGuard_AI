export const PAGES = {
  "getting-started": {
    title: "Getting Started",
    version: "1.4",
    intro:
      "scikit-learn is a free software machine learning library for the Python programming language. It features various classification, regression and clustering algorithms including support-vector machines, random forests, gradient boosting, k-means and DBSCAN, and is designed to interoperate with the Python numerical and scientific libraries NumPy and SciPy.",
    sections: [
      {
        heading: "Quick Start",
        text: "The following example shows how to train and evaluate a simple classification model using scikit-learn. scikit-learn provides a consistent API across all estimators, making it easy to swap models.",
        code: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn import metrics

iris = load_iris()
X_train, X_test, y_train, y_test = train_test_split(
    iris.data, iris.target, test_size=0.4, random_state=0
)

knn = KNeighborsClassifier(n_neighbors=6)
knn.fit(X_train, y_train)
y_pred = knn.predict(X_test)

print(metrics.accuracy_score(y_test, y_pred))`,
        output: "0.9833333333333333",
      },
      {
        heading: "Key Concepts",
        text: "All estimators in scikit-learn share a common interface. An estimator is an object that fits a model based on some training data and is capable of inferring some properties on new data. The three primary interfaces are: Estimator (.fit()), Predictor (.predict()), and Transformer (.transform()).",
        code: null,
      },
      {
        heading: "Fit / Predict Pattern",
        text: "Every scikit-learn model follows the same two-step pattern. First call .fit() to train on data, then call .predict() to make predictions on new data.",
        code: `# Step 1: Instantiate
clf = KNeighborsClassifier(n_neighbors=3)

# Step 2: Fit on training data
clf.fit(X_train, y_train)

# Step 3: Predict on new data
y_pred = clf.predict(X_test)`,
        output: "[0 1 2 1 0 2 0 1 1 2]  # example output",
      },
    ],
  },

  installation: {
    title: "Installation",
    version: "1.4",
    intro:
      "scikit-learn requires Python 3.8 or newer, NumPy 1.17.3 or newer, and SciPy 1.3.2 or newer. For most users, we recommend installing the latest official release.",
    sections: [
      {
        heading: "Installing via pip",
        text: "If you already have a working installation of NumPy and SciPy, the easiest way to install scikit-learn is using pip.",
        code: `pip install scikit-learn`,
        output: "Successfully installed scikit-learn-1.4.0",
      },
      {
        heading: "Installing via conda",
        text: "Another option for installing scikit-learn is to use conda, available from Anaconda, Inc.",
        code: `conda install -c conda-forge scikit-learn`,
        output: null,
      },
      {
        heading: "Verifying your installation",
        text: "To check your installation, you can use the following commands.",
        code: `python -c "import sklearn; sklearn.show_versions()"`,
        output: `System:
    python: 3.11.4
   machine: x86_64
sklearn: 1.4.0
   numpy: 1.26.2
   scipy: 1.11.4`,
      },
    ],
  },

  supervised: {
    title: "Supervised Learning",
    version: "1.4",
    intro:
      "Supervised learning is the machine learning task of learning a function that maps an input to an output based on example input-output pairs. scikit-learn provides a wide range of supervised learning algorithms.",
    interactive: {
      type: "param-explorer",
      model: "LogisticRegression",
      params: [
        { name: "C",        type: "float",  default: 1.0,    min: 0.01, max: 10,  step: 0.01, desc: "Inverse of regularization strength. Smaller values specify stronger regularization." },
        { name: "max_iter", type: "int",    default: 100,    min: 10,   max: 500, step: 10,   desc: "Maximum number of iterations taken for the solvers to converge." },
        { name: "penalty",  type: "select", default: "l2",   options: ["l1", "l2", "elasticnet", "none"], desc: "Specify the norm of the penalty." },
        { name: "solver",   type: "select", default: "lbfgs",options: ["lbfgs", "liblinear", "newton-cg", "sag", "saga"], desc: "Algorithm to use in the optimization problem." },
      ],
    },
    sections: [
      {
        heading: "LogisticRegression",
        text: "Logistic Regression (aka logit, MaxEnt) classifier. In the multiclass case, the training algorithm uses the one-vs-rest (OvR) scheme if the 'multi_class' option is set to 'ovr', and uses the cross-entropy loss if the 'multi_class' option is set to 'multinomial'.",
        code: `from sklearn.linear_model import LogisticRegression
import numpy as np

X = np.array([[-1, -1], [-2, -1], [1, 1], [2, 1]])
y = np.array([1, 1, 2, 2])

model = LogisticRegression(random_state=0)
model.fit(X, y)

print(model.predict([[0, 0], [5, 5]]))`,
        output: "[1 2]",
      },
      {
        heading: "Parameters",
        text: "penalty: {'l1', 'l2', 'elasticnet', None}, default='l2' — Specify the norm of the penalty. dual: bool, default=False — Dual or primal formulation. tol: float, default=1e-4 — Tolerance for stopping criteria. C: float, default=1.0 — Inverse of regularization strength.",
        code: null,
      },
      {
        heading: "Attributes",
        text: "coef_: ndarray of shape (1, n_features) or (n_classes, n_features) — Coefficient of the features in the decision function. intercept_: ndarray of shape (1,) or (n_classes,) — Intercept added to the decision function.",
        code: `# Access fitted attributes
print(model.coef_)
print(model.intercept_)
print(model.classes_)`,
        output: `[[ 0.44...  0.44...]]
[-0.05...]
[1 2]`,
      },
    ],
  },

  unsupervised: {
    title: "Unsupervised Learning",
    version: "1.4",
    intro:
      "Unsupervised learning is a type of machine learning that looks for previously undetected patterns in a dataset with no pre-existing labels and with a minimum of human supervision.",
    sections: [
      {
        heading: "KMeans Clustering",
        text: "The KMeans algorithm clusters data by trying to separate samples in n groups of equal variance, minimizing a criterion known as the inertia or within-cluster sum-of-squares.",
        code: `from sklearn.cluster import KMeans
import numpy as np

X = np.array([[1, 2], [1, 4], [1, 0],
              [10, 2], [10, 4], [10, 0]])

kmeans = KMeans(n_clusters=2, random_state=0, n_init="auto")
kmeans.fit(X)

print(kmeans.labels_)
print(kmeans.cluster_centers_)`,
        output: `[1 1 1 0 0 0]
[[10.  2.]
 [ 1.  2.]]`,
      },
      {
        heading: "Principal Component Analysis",
        text: "Principal Component Analysis (PCA) is used to decompose a multivariate dataset in a set of successive orthogonal components that explain a maximum amount of the variance.",
        code: `from sklearn.decomposition import PCA

pca = PCA(n_components=2)
pca.fit(X)

print(pca.explained_variance_ratio_)
X_reduced = pca.transform(X)`,
        output: "[0.9924... 0.0075...]",
      },
    ],
  },

  "model-selection": {
    title: "Model Selection",
    version: "1.4",
    intro:
      "Every estimator exposes a score method that can judge the quality of the fit on new data. scikit-learn provides tools for model selection and evaluation, including cross-validation and hyperparameter tuning.",
    sections: [
      {
        heading: "Cross-Validation",
        text: "Learning the parameters of a prediction function and testing it on the same data is a methodological mistake. Cross-validation avoids this by holding out a test set during training.",
        code: `from sklearn.model_selection import cross_val_score
from sklearn.svm import SVC
from sklearn.datasets import load_iris

iris = load_iris()
clf = SVC(kernel='linear', C=1, random_state=42)

scores = cross_val_score(clf, iris.data, iris.target, cv=5)
print(scores)
print(f"Accuracy: {scores.mean():.2f} (+/- {scores.std() * 2:.2f})")`,
        output: `[0.96666667 1.         0.96666667 0.96666667 1.        ]
Accuracy: 0.98 (+/- 0.03)`,
      },
      {
        heading: "GridSearchCV",
        text: "The grid search provided by GridSearchCV exhaustively generates candidates from a grid of parameter values specified with the param_grid parameter.",
        code: `from sklearn.model_selection import GridSearchCV

param_grid = {'C': [0.1, 1, 10], 'kernel': ['linear', 'rbf']}
grid_search = GridSearchCV(SVC(), param_grid, cv=5)
grid_search.fit(iris.data, iris.target)

print(grid_search.best_params_)
print(grid_search.best_score_)`,
        output: `{'C': 1, 'kernel': 'linear'}
0.9800000000000001`,
      },
    ],
  },

  "api-reference": {
    title: "API Reference",
    version: "1.4",
    intro:
      "This is the class and function reference of scikit-learn. Please refer to the full user guide for further details, as the class and function raw specifications may not be enough to give full guidelines on their uses.",
    tables: [
      {
        heading: "sklearn.linear_model — Parameters",
        description: "Key parameters shared across linear model estimators.",
        columns: ["Parameter", "Type", "Default", "Description"],
        rows: [
          ["fit_intercept",  "bool",       "True",   "Whether to calculate the intercept for this model."],
          ["normalize",      "bool",       "False",  "Deprecated since v1.0. Use StandardScaler instead."],
          ["copy_X",         "bool",       "True",   "If True, X will be copied; else it may be overwritten."],
          ["max_iter",       "int",        "1000",   "Maximum number of iterations for the solver."],
          ["tol",            "float",      "1e-4",   "Tolerance for stopping criteria."],
          ["solver",         "str",        "'auto'", "Solver to use in the optimization."],
          ["random_state",   "int / None", "None",   "Seed of the pseudo-random number generator."],
          ["n_jobs",         "int / None", "None",   "Number of jobs for computation. -1 means all processors."],
        ],
      },
      {
        heading: "sklearn.linear_model — Estimators",
        description: "Overview of all estimators in the linear_model module.",
        columns: ["Class", "Task", "Penalty", "Solver", "Since"],
        rows: [
          ["LinearRegression",    "Regression",      "None",           "SVD / LAPACK",          "0.1"],
          ["Ridge",               "Regression",      "L2",             "Cholesky / SAG",         "0.1"],
          ["Lasso",               "Regression",      "L1",             "Coordinate Descent",     "0.3"],
          ["ElasticNet",          "Regression",      "L1 + L2",        "Coordinate Descent",     "0.4"],
          ["LogisticRegression",  "Classification",  "L1/L2/ElasticNet","LBFGS / liblinear",    "0.1"],
          ["SGDClassifier",       "Classification",  "L1/L2/ElasticNet","SGD",                  "0.7"],
          ["SGDRegressor",        "Regression",      "L1/L2/ElasticNet","SGD",                  "0.8"],
          ["BayesianRidge",       "Regression",      "L2 (adaptive)",  "Iterative",              "0.6"],
          ["HuberRegressor",      "Regression",      "L2",             "LBFGS",                  "0.18"],
          ["Lars",                "Regression",      "None",           "LARS",                   "0.3"],
        ],
      },
      {
        heading: "sklearn.ensemble — Estimators",
        description: "Ensemble methods available in scikit-learn.",
        columns: ["Class", "Task", "Base Estimator", "n_estimators default", "Parallelizable"],
        rows: [
          ["RandomForestClassifier",        "Classification",    "DecisionTreeClassifier",          "100", "Yes"],
          ["RandomForestRegressor",         "Regression",        "DecisionTreeRegressor",           "100", "Yes"],
          ["ExtraTreesClassifier",          "Classification",    "ExtraTreeClassifier",             "100", "Yes"],
          ["ExtraTreesRegressor",           "Regression",        "ExtraTreeRegressor",              "100", "Yes"],
          ["GradientBoostingClassifier",    "Classification",    "DecisionTreeRegressor (depth=3)", "100", "No"],
          ["GradientBoostingRegressor",     "Regression",        "DecisionTreeRegressor (depth=3)", "100", "No"],
          ["HistGradientBoostingClassifier","Classification",    "Internal histogram tree",         "100", "Partial"],
          ["AdaBoostClassifier",            "Classification",    "DecisionTreeClassifier (depth=1)","50",  "No"],
          ["BaggingClassifier",             "Classification",    "Any estimator",                   "10",  "Yes"],
          ["VotingClassifier",              "Classification",    "Multiple estimators",             "N/A", "Yes"],
          ["StackingClassifier",            "Classification",    "Multiple estimators",             "N/A", "No"],
          ["IsolationForest",               "Anomaly Detection", "ExtraTreeRegressor",              "100", "Yes"],
        ],
      },
      {
        heading: "sklearn.metrics — Scoring Functions",
        description: "Common scoring and evaluation functions.",
        columns: ["Function", "Task", "Range", "Higher is Better", "Notes"],
        rows: [
          ["accuracy_score",    "Classification", "[0, 1]",  "Yes", "Fraction of correctly classified samples."],
          ["f1_score",          "Classification", "[0, 1]",  "Yes", "Harmonic mean of precision and recall."],
          ["precision_score",   "Classification", "[0, 1]",  "Yes", "TP / (TP + FP)."],
          ["recall_score",      "Classification", "[0, 1]",  "Yes", "TP / (TP + FN)."],
          ["roc_auc_score",     "Classification", "[0, 1]",  "Yes", "Area under ROC curve."],
          ["log_loss",          "Classification", "[0, ∞)",  "No",  "Logistic/cross-entropy loss."],
          ["mean_squared_error","Regression",     "[0, ∞)",  "No",  "Average squared difference."],
          ["mean_absolute_error","Regression",    "[0, ∞)",  "No",  "Average absolute difference."],
          ["r2_score",          "Regression",     "(-∞, 1]", "Yes", "Coefficient of determination."],
          ["silhouette_score",  "Clustering",     "[-1, 1]", "Yes", "Measure of cluster cohesion and separation."],
        ],
      },
    ],
    sections: [
      {
        heading: "sklearn.linear_model",
        text: "The sklearn.linear_model module implements a variety of linear models.",
        code: `from sklearn.linear_model import (
    LinearRegression,
    LogisticRegression,
    Ridge,
    Lasso,
    ElasticNet,
    SGDClassifier,
    SGDRegressor,
)`,
        output: null,
      },
      {
        heading: "sklearn.ensemble",
        text: "The sklearn.ensemble module includes ensemble-based methods for classification, regression and anomaly detection.",
        code: `from sklearn.ensemble import (
    RandomForestClassifier,
    RandomForestRegressor,
    GradientBoostingClassifier,
    GradientBoostingRegressor,
    AdaBoostClassifier,
    BaggingClassifier,
    ExtraTreesClassifier,
)`,
        output: null,
      },
    ],
  },
};