import React from "react";
import "./Dashboard.css";

const transactions = [
  { id: 1, name: "Whole Foods Market", category: "Groceries", date: "Today, 2:14 PM", amount: -84.20, icon: "🛒" },
  { id: 2, name: "Netflix", category: "Entertainment", date: "Yesterday, 12:00 AM", amount: -12.99, icon: "🎬" },
  { id: 3, name: "Payroll Deposit", category: "Income", date: "Feb 22, 9:00 AM", amount: 3200.00, icon: "💼" },
  { id: 4, name: "Uber", category: "Transport", date: "Feb 21, 7:45 PM", amount: -22.50, icon: "🚗" },
  { id: 5, name: "AWS Subscription", category: "Software", date: "Feb 20, 12:00 AM", amount: -89.00, icon: "☁️" },
  { id: 6, name: "Starbucks", category: "Food & Drink", date: "Feb 19, 8:20 AM", amount: -6.75, icon: "☕" },
  { id: 7, name: "Freelance Payment", category: "Income", date: "Feb 18, 4:30 PM", amount: 1500.00, icon: "💡" },
  { id: 8, name: "Apple Store", category: "Electronics", date: "Feb 16, 3:15 PM", amount: -249.00, icon: "🍎" },
];

const cards = [
  { id: 1, name: "Nova Platinum Visa", last4: "4821", expiry: "12/28", type: "Credit", limit: 15000, used: 3240, color: "#1a2744" },
  { id: 2, name: "Nova Debit Mastercard", last4: "9034", expiry: "08/27", type: "Debit", balance: 12450, color: "#0f1a2e" },
];

function OverviewTab() {
  return (
    <div className="overview">
      {/* Header */}
      <div className="dash-header fade-up">
        <div>
          <p className="dash-greeting">Good morning,</p>
          <h1 className="dash-name">Aurora Chen 👋</h1>
        </div>
        <div className="header-date">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </div>
      </div>

      {/* Balance cards row */}
      <div className="balance-row">
        <div className="balance-card primary fade-up-1">
          <div className="balance-label">Total Balance</div>
          <div className="balance-amount">$17,680<span className="balance-cents">.50</span></div>
          <div className="balance-change positive">+$1,200.00 this month</div>
          <div className="balance-bar">
            <div className="balance-fill" style={{ width: "72%" }} />
          </div>
          <div className="balance-meta">
            <span>Checking: $12,450.00</span>
            <span>Savings: $5,230.50</span>
          </div>
        </div>

        <div className="balance-card secondary fade-up-2">
          <div className="balance-label">Monthly Spend</div>
          <div className="balance-amount">$2,464<span className="balance-cents">.44</span></div>
          <div className="balance-change negative">+$340 vs last month</div>
          <div className="spend-breakdown">
            <div className="spend-row"><span>🛒 Groceries</span><span>$284</span></div>
            <div className="spend-row"><span>🚗 Transport</span><span>$156</span></div>
            <div className="spend-row"><span>🎬 Entertainment</span><span>$47</span></div>
          </div>
        </div>

        <div className="balance-card accent fade-up-3">
          <div className="balance-label">Savings Rate</div>
          <div className="balance-amount">24<span className="balance-cents">%</span></div>
          <div className="balance-change positive">▲ 3% vs last month</div>
          <div className="savings-ring-container">
            <svg viewBox="0 0 80 80" className="savings-ring">
              <circle cx="40" cy="40" r="30" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
              <circle cx="40" cy="40" r="30" fill="none" stroke="url(#ringGrad)" strokeWidth="8"
                strokeDasharray="188.5" strokeDashoffset={188.5 * (1 - 0.24)} strokeLinecap="round"
                transform="rotate(-90 40 40)" />
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4f8ef7" />
                  <stop offset="100%" stopColor="#22d3a0" />
                </linearGradient>
              </defs>
            </svg>
            <div className="ring-label">Great!</div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="section-block fade-up-2">
        <div className="section-row">
          <h2 className="section-heading">Recent Transactions</h2>
          <button className="see-all">See all</button>
        </div>
        <div className="tx-list">
          {transactions.slice(0, 5).map((tx) => (
            <div className="tx-row" key={tx.id}>
              <div className="tx-icon">{tx.icon}</div>
              <div className="tx-info">
                <span className="tx-name">{tx.name}</span>
                <span className="tx-cat">{tx.category} · {tx.date}</span>
              </div>
              <span className={`tx-amount ${tx.amount > 0 ? "positive" : "negative"}`}>
                {tx.amount > 0 ? "+" : ""}{tx.amount.toLocaleString("en-US", { style: "currency", currency: "USD" })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CardsTab() {
  return (
    <div className="cards-tab fade-up">
      <h1 className="dash-name" style={{ marginBottom: 32 }}>My Cards</h1>
      <div className="cards-grid">
        {cards.map((card) => (
          <div key={card.id} className="bank-card" style={{ background: `linear-gradient(135deg, ${card.color} 0%, #060a12 100%)` }}>
            <div className="card-chip-sm" />
            <div className="card-type-badge">{card.type}</div>
            <div className="card-num">•••• •••• •••• {card.last4}</div>
            <div className="card-holder-row">
              <div>
                <div className="card-holder-label">CARDHOLDER</div>
                <div className="card-holder-name">AURORA CHEN</div>
              </div>
              <div>
                <div className="card-holder-label">EXPIRES</div>
                <div className="card-holder-name">{card.expiry}</div>
              </div>
            </div>
            {card.limit && (
              <div className="card-usage">
                <div className="usage-text">
                  <span>${card.used.toLocaleString()} used</span>
                  <span>${card.limit.toLocaleString()} limit</span>
                </div>
                <div className="usage-bar"><div className="usage-fill" style={{ width: `${(card.used / card.limit) * 100}%` }} /></div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="card-actions">
        <button className="card-action-btn">❄ Freeze Card</button>
        <button className="card-action-btn">🔒 Change PIN</button>
        <button className="card-action-btn">📋 View Statements</button>
        <button className="card-action-btn primary">+ Add New Card</button>
      </div>
    </div>
  );
}

function TransactionsTab() {
  return (
    <div className="transactions-tab fade-up">
      <h1 className="dash-name" style={{ marginBottom: 32 }}>All Transactions</h1>
      <div className="section-block">
        <div className="tx-list">
          {transactions.map((tx) => (
            <div className="tx-row" key={tx.id}>
              <div className="tx-icon">{tx.icon}</div>
              <div className="tx-info">
                <span className="tx-name">{tx.name}</span>
                <span className="tx-cat">{tx.category} · {tx.date}</span>
              </div>
              <span className={`tx-amount ${tx.amount > 0 ? "positive" : "negative"}`}>
                {tx.amount > 0 ? "+" : ""}{tx.amount.toLocaleString("en-US", { style: "currency", currency: "USD" })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PlaceholderTab({ title }) {
  return (
    <div className="placeholder-tab fade-up">
      <h1 className="dash-name">{title}</h1>
      <div className="placeholder-box">
        <div className="placeholder-icon">🚧</div>
        <p>This section is under construction for the demo.</p>
        <p style={{ color: "var(--text-dim)", fontSize: 13, marginTop: 8 }}>Try the AI chatbot in the bottom-right corner!</p>
      </div>
    </div>
  );
}

export default function Dashboard({ activeTab }) {
  switch (activeTab) {
    case "overview": return <OverviewTab />;
    case "cards": return <CardsTab />;
    case "transactions": return <TransactionsTab />;
    case "transfer": return <PlaceholderTab title="Transfer Funds" />;
    case "invest": return <PlaceholderTab title="Investments" />;
    case "settings": return <PlaceholderTab title="Settings" />;
    default: return <OverviewTab />;
  }
}