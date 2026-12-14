import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);
  const addExpense = (e) => {
    e.preventDefault();
    if (!name.trim() || amount === "" || Number(amount) <= 0) {
      return;
    }

    const newExpense = {
      id: Date.now(),
      name: name.trim(),
      amount: Number(amount),
    };

    setExpenses([...expenses, newExpense]);
    setName("");
    setAmount("");
  };

  const removeExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const totalExpense = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const equalShare =
    expenses.length > 0 ? totalExpense / expenses.length : 0;

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <span className="header-icon">💸</span>
          <p className="subtitle">SMART MONEY MANAGEMENT</p>
          <h1>Expense Splitter</h1>
          <p className="description">
            Split expenses equally and keep things simple.
          </p>
        </header>

        <div className="summary">
          <div className="summary-card">
            <span>Total Expenses</span>
            <h2>₹{totalExpense.toFixed(2)}</h2>
          </div>

          <div className="summary-card">
            <span>Each Person Pays</span>
            <h2>₹{equalShare.toFixed(2)}</h2>
          </div>

          <div className="summary-card">
            <span>Total People</span>
            <h2>{expenses.length}</h2>
          </div>
        </div>

        <div className="main-content">
          <form className="expense-form" onSubmit={addExpense}>
            <h2>Add an Expense</h2>
            <p>Enter the person's details below.</p>

            <label>Person's Name</label>
            <input
              type="text"
              placeholder="e.g. Tanishka"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label>Amount Paid (₹)</label>
            <input
              type="number"
              placeholder="Enter amount"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <button type="submit" className="add-btn">
              + Add Expense
            </button>
          </form>

          <div className="expense-list">
            <div className="list-heading">
              <div>
                <h2>People & Expenses</h2>
                <p>Everyone's contribution</p>
              </div>
              <span className="people-count">{expenses.length} People</span>
            </div>

            {expenses.length === 0 ? (
              <div className="empty-state">
                <span>🧾</span>
                <h3>No expenses yet</h3>
                <p>Add a person to get started!</p>
              </div>
            ) : (
              expenses.map((expense) => (
                <div className="expense-item" key={expense.id}>
                  <div className="person-info">
                    <div className="avatar">
                      {expense.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3>{expense.name}</h3>
                      <p>Paid ₹{expense.amount.toFixed(2)}</p>
                    </div>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => removeExpense(expense.id)}
                    aria-label={`Remove ${expense.name}`}
                    type="button"
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <footer>
          Made with 💜 using React JS
        </footer>
      </div>
    </div>
  );
}

export default App;