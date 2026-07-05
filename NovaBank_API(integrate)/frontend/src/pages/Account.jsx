import React, { useState } from "react";
import { Link } from "react-router-dom";
import Dashboard from "../components/Dashboard";
import "./Account.css";

export default function Account() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="account-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-mark">N</div>
          <span className="logo-text">NovaBank</span>
        </div>

        <nav className="sidebar-nav">
          {[
            { id: "overview", icon: "⊞", label: "Overview" },
            { id: "transactions", icon: "↕", label: "Transactions" },
            { id: "cards", icon: "▭", label: "Cards" },
            { id: "transfer", icon: "→", label: "Transfer" },
            { id: "invest", icon: "📈", label: "Investments" },
            { id: "settings", icon: "⚙", label: "Settings" },
          ].map((item) => (
            <button
              key={item.id}
              className={`sidebar-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-avatar">AC</div>
          <div className="user-info">
            <span className="user-name">Aurora Chen</span>
            <span className="user-plan">Nova Premium</span>
          </div>
          <Link to="/" className="logout-btn" title="Sign out">⟵</Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="account-main">
        <Dashboard activeTab={activeTab} />
      </main>
    </div>
  );
}