import React, { useState } from "react";

const CATEGORIES = [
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

export default function ExpenseForm({ onAdd }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Name is required";
    if (!amount || isNaN(Number(amount))) e.amount = "Enter a valid amount";
    else if (Number(amount) <= 0) e.amount = "Amount must be greater than 0";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    onAdd({
      id: Date.now(),
      name: name.trim(),
      amount: parseFloat(Number(amount).toFixed(2)),
      category,
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
      }),
    });
    setName("");
    setAmount("");
    setCategory("Food");
    setErrors({});
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);
  };

  const clearError = (field) => {
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  return (
    <div className="card">
      <div className="card-title">New Expense</div>
      <div className="form-stack">
        {/* Name */}
        <div className="field-group">
          <label className="field-label">Expense Name</label>
          <input
            className={`field-input${errors.name ? " error" : ""}`}
            type="text"
            placeholder="e.g. Lunch at café"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearError("name");
            }}
          />
          {errors.name && <span className="field-error">⚠ {errors.name}</span>}
        </div>

        {/* Amount + Category row */}
        <div className="amount-row">
          <div className="field-group">
            <label className="field-label">Amount ($)</label>
            <input
              className={`field-input${errors.amount ? " error" : ""}`}
              type="number"
              placeholder="0.00"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                clearError("amount");
              }}
            />
            {errors.amount && (
              <span className="field-error">⚠ {errors.amount}</span>
            )}
          </div>
          <div className="field-group">
            <label className="field-label">Category</label>
            <select
              className="field-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {CAT_ICONS[c]} {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button className="btn btn-primary" onClick={handleSubmit}>
          + Add Expense
        </button>

        {success && (
          <div className="success-flash">✓ Expense added successfully</div>
        )}
      </div>
    </div>
  );
}
