import React, { useState } from "react";

const ALL_CATS = [
  "All",
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Other",
];

const CAT_ICONS = {
  Food: "🍜",
  Transport: "🚌",
  Shopping: "🛍️",
  Bills: "📄",
  Entertainment: "🎬",
  Other: "📦",
};

function fmt(n) {
  return (
    "$" +
    n.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export default function ExpenseList({ expenses, onDelete, onClearAll }) {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? expenses : expenses.filter((e) => e.category === filter);

  return (
    <div className="card expense-list-card">
      <div className="list-header">
        <div className="card-title" style={{ margin: 0 }}>
          Expenses
          <span
            style={{
              marginLeft: "0.5rem",
              background: "var(--navy-light)",
              border: "1px solid var(--navy-border)",
              borderRadius: "100px",
              padding: "0.1rem 0.5rem",
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "0.65rem",
              color: "var(--text-muted)",
            }}
          >
            {expenses.length}
          </span>
        </div>

        {expenses.length > 0 && (
          <button className="btn btn-ghost" onClick={onClearAll}>
            🗑 Clear All
          </button>
        )}
      </div>

      {/* Filter tabs */}
      {expenses.length > 0 && (
        <div className="filter-tabs" style={{ marginBottom: "1rem" }}>
          {ALL_CATS.filter(
            (c) => c === "All" || expenses.some((e) => e.category === c),
          ).map((c) => (
            <button
              key={c}
              className={`filter-tab${filter === c ? " active" : ""}`}
              onClick={() => setFilter(c)}
            >
              {c !== "All" && CAT_ICONS[c] + " "}
              {c}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💸</div>
          <div className="empty-title">
            {expenses.length === 0
              ? "No expenses yet"
              : `No "${filter}" expenses`}
          </div>
          <div className="empty-sub">
            {expenses.length === 0
              ? "Add your first expense using the form."
              : "Try a different filter."}
          </div>
        </div>
      ) : (
        <div className="expense-table-wrap">
          <table className="expense-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Date</th>
                <th className="right">Amount</th>
                <th className="right"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((exp) => (
                <tr key={exp.id}>
                  <td className="expense-name">{exp.name}</td>
                  <td>
                    <span className={`cat-badge cat-${exp.category}`}>
                      {CAT_ICONS[exp.category]} {exp.category}
                    </span>
                  </td>
                  <td
                    style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}
                  >
                    {exp.date}
                  </td>
                  <td className="right expense-amount">{fmt(exp.amount)}</td>
                  <td className="right">
                    <button
                      className="btn btn-danger"
                      onClick={() => onDelete(exp.id)}
                      title="Delete"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            {filtered.length > 1 && (
              <tfoot>
                <tr>
                  <td
                    colSpan={3}
                    style={{
                      paddingTop: "0.75rem",
                      color: "var(--text-muted)",
                      fontSize: "0.78rem",
                      fontFamily: "JetBrains Mono, monospace",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                    }}
                  >
                    {filter === "All" ? "Total" : `${filter} total`}
                  </td>
                  <td
                    className="right"
                    style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      paddingTop: "0.75rem",
                    }}
                  >
                    {fmt(filtered.reduce((s, e) => s + e.amount, 0))}
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      )}
    </div>
  );
}
