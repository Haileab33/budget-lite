import React, { useState } from "react";

function fmt(n) {
  return (
    "$" +
    n.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export default function BudgetProgress({ totalSpent, budget, onSetBudget }) {
  const [input, setInput] = useState("");

  const handleSet = () => {
    const val = parseFloat(input);
    if (!isNaN(val) && val > 0) {
      onSetBudget(val);
      setInput("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSet();
  };

  const budgetSet = budget !== null && budget > 0;
  const pct = budgetSet ? Math.min((totalSpent / budget) * 100, 100) : 0;
  const overspent = budgetSet && totalSpent > budget;
  const remaining = budgetSet ? budget - totalSpent : 0;

  let colorClass = "gray";
  if (budgetSet) {
    const rawPct = (totalSpent / budget) * 100;
    if (rawPct <= 70) colorClass = "green";
    else if (rawPct <= 90) colorClass = "amber";
    else colorClass = "red";
  }

  const statValueClass = (type) => {
    if (!budgetSet) return "";
    if (type === "spent") return colorClass;
    if (type === "remaining") return overspent ? "red" : "green";
    return "";
  };

  return (
    <div className="card budget-card">
      <div className="card-title">Monthly Budget</div>

      {/* Budget setter */}
      <div className="budget-set-row">
        <input
          className="field-input"
          type="number"
          placeholder={budgetSet ? `Current: ${fmt(budget)}` : "Set budget ($)"}
          min="1"
          step="100"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="btn btn-set" onClick={handleSet}>
          Set
        </button>
      </div>

      {/* Stats */}
      <div className="budget-stats">
        <div className="stat-box">
          <span className="stat-label">Spent</span>
          <span className={`stat-value ${statValueClass("spent")}`}>
            {fmt(totalSpent)}
          </span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Remaining</span>
          <span className={`stat-value ${statValueClass("remaining")}`}>
            {budgetSet ? fmt(Math.max(remaining, 0)) : "—"}
          </span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Limit</span>
          <span className="stat-value">{budgetSet ? fmt(budget) : "—"}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="progress-track">
        <div
          className={`progress-fill ${budgetSet ? colorClass : "gray"}`}
          style={{ width: `${budgetSet ? pct : 0}%` }}
        />
      </div>
      <div className="progress-labels">
        <span>
          {budgetSet
            ? `${Math.round((totalSpent / budget) * 100)}% used`
            : "No budget set"}
        </span>
        <span>100%</span>
      </div>

      {/* Overspent warning */}
      {overspent && (
        <div className="overspent-warning">
          ⚠ Overspent by {fmt(totalSpent - budget)}!
        </div>
      )}

      {!budgetSet && (
        <div
          style={{
            marginTop: "0.75rem",
            fontSize: "0.78rem",
            color: "var(--text-muted)",
            textAlign: "center",
          }}
        >
          Enter a budget amount above and press Set to begin tracking.
        </div>
      )}
    </div>
  );
}
