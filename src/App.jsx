import React, { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import BudgetProgress from "./components/BudgetProgress";

const STORAGE_KEY_EXPENSES = "budget_lite_expenses";
const STORAGE_KEY_BUDGET = "budget_lite_budget";

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [expenses, setExpenses] = useState(() =>
    loadFromStorage(STORAGE_KEY_EXPENSES, []),
  );
  const [budget, setBudget] = useState(() =>
    loadFromStorage(STORAGE_KEY_BUDGET, null),
  );

  // Persist to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_EXPENSES, JSON.stringify(expenses));
    } catch {}
  }, [expenses]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BUDGET, JSON.stringify(budget));
    } catch {}
  }, [budget]);

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

  const handleAdd = (expense) => {
    setExpenses((prev) => [expense, ...prev]);
  };

  const handleDelete = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm("Clear all expenses? This cannot be undone.")) {
      setExpenses([]);
    }
  };

  return (
    <div className="app-shell">
      {/* Header */}
      <header className="app-header">
        <div>
          <h1>
            Budget<span className="dot">.</span>Lite
          </h1>
          <div className="header-meta">Daily Expense Tracker</div>
        </div>
        <div
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.72rem",
            color: "var(--text-muted)",
            textAlign: "right",
          }}
        >
          <div
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.85rem",
              fontWeight: 600,
            }}
          >
            {new Date().toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
            })}
          </div>
          <div style={{ marginTop: "0.1rem" }}>
            {expenses.length} {expenses.length === 1 ? "entry" : "entries"}
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="main-grid">
        {/* Sidebar: Form */}
        <aside className="sidebar">
          <ExpenseForm onAdd={handleAdd} />
        </aside>

        {/* Right: Budget + List */}
        <main
          style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
        >
          <BudgetProgress
            totalSpent={totalSpent}
            budget={budget}
            onSetBudget={setBudget}
          />
          <ExpenseList
            expenses={expenses}
            onDelete={handleDelete}
            onClearAll={handleClearAll}
          />
        </main>
      </div>

      <footer
        className="app-footer"
        style={{ paddingTop: "2rem", marginTop: "2rem" }}
      >
        Budget Lite &mdash; Personal Finance Tracker
      </footer>
    </div>
  );
}
