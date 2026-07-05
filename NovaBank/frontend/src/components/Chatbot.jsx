
// frontend/src/components/Chatbot.jsx

import React, { useState, useRef, useEffect } from "react";
import "./Chatbot.css";

const SUGGESTIONS = [
  "What's my balance?",
  "Show my recent transactions",
  "Tell me about my cards",
  "What are your loan rates?",
];

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8001";

function TypingIndicator() {
  return (
    <div className="msg bot typing-msg">
      <div className="bot-avatar">N</div>
      <div className="typing-dots">
        <span /><span /><span />
      </div>
    </div>
  );
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "bot",
      text: "Hi there! I'm **Nova**, your NovaBank AI assistant. How can I help you today?",
      ts: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => `user_${Math.random().toString(36).slice(2, 9)}`);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput("");

    const userMsg = { id: Date.now(), role: "user", text: msg, ts: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, user_id: sessionId }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: "bot", text: data.reply, ts: new Date() },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "bot",
          text: "Sorry, I'm having trouble connecting to the server. Please make sure the backend is running.",
          ts: new Date(),
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Simple markdown-like renderer for bold text
  const renderText = (text) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return part.split("\n").map((line, j) => (
        <React.Fragment key={`${i}-${j}`}>
          {j > 0 && <br />}
          {line.startsWith("•") ? (
            <span className="bullet-line">{line}</span>
          ) : line}
        </React.Fragment>
      ));
    });
  };

  const formatTime = (date) =>
    date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  return (
    <>
      {/* Floating Button */}
      <button
        className={`chat-fab ${open ? "open" : ""}`}
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle chat"
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        ) : (
          <>
            <div className="fab-icon">💬</div>
            <div className="fab-badge">1</div>
          </>
        )}
      </button>

      {/* Chat Window */}
      <div className={`chat-window ${open ? "visible" : ""}`}>
        {/* Header */}
        <div className="chat-header">
          <div className="chat-header-avatar">N</div>
          <div className="chat-header-info">
            <span className="chat-header-name">Nova AI Assistant</span>
            <span className="chat-header-status">
              <span className="status-dot" />
              Online · NovaBank
            </span>
          </div>
          <button className="chat-header-close" onClick={() => setOpen(false)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`msg ${msg.role} ${msg.error ? "error" : ""}`}>
              {msg.role === "bot" && <div className="bot-avatar">N</div>}
              <div className="msg-bubble">
                <div className="msg-text">{renderText(msg.text)}</div>
                <div className="msg-time">{formatTime(msg.ts)}</div>
              </div>
            </div>
          ))}
          {loading && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        {messages.length === 1 && !loading && (
          <div className="suggestions">
            {SUGGESTIONS.map((s) => (
              <button key={s} className="suggestion-chip" onClick={() => sendMessage(s)}>
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="chat-input-row">
          <input
            ref={inputRef}
            className="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask Nova anything..."
            disabled={loading}
          />
          <button
            className={`send-btn ${input.trim() ? "active" : ""}`}
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}