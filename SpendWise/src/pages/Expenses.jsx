
import { useState } from "react";
import { Plus, Pencil, Trash2, Search } from "lucide-react";

const categories = [
  "Food & Drinks",
  "Shopping",
  "Transportation",
  "Education",
  "Bills",
  "Health",
  "Entertainment",
  "Other"
];

const emptyForm = {
  title: "",
  amount: "",
  category: "Food & Drinks",
  date: new Date().toLocaleDateString("en-CA"),
  note: ""
};

function Expenses({
  expenses,
  addExpense,
  updateExpense,
  deleteExpense,
  currency
}) {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const money = value =>
    `${currency} ${Number(value).toFixed(2)}`;

  function handleChange(e) {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.title.trim() || !form.date || Number(form.amount) <= 0) {
      alert("Please enter a title, valid amount, and date.");
      return;
    }

    const expenseData = {
      ...form,
      title: form.title.trim(),
      amount: Number(form.amount)
    };

    if (editingId !== null) {
      updateExpense({ ...expenseData, id: editingId });
    } else {
      addExpense(expenseData);
    }

    resetForm();
  }

  function resetForm() {
    setForm({
      ...emptyForm,
      date: new Date().toLocaleDateString("en-CA")
    });
    setEditingId(null);
    setShowForm(false);
  }

  function startEdit(expense) {
    setForm({
      title: expense.title,
      amount: String(expense.amount),
      category: expense.category,
      date: expense.date,
      note: expense.note || ""
    });
    setEditingId(expense.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      deleteExpense(id);
    }
  }

  const filteredExpenses = expenses
    .filter(expense =>
      expense.title.toLowerCase().includes(search.toLowerCase()) ||
      expense.note?.toLowerCase().includes(search.toLowerCase())
    )
    .filter(expense =>
      filter === "All" || expense.category === filter
    )
    .sort((a, b) => b.date.localeCompare(a.date));

  const filteredTotal = filteredExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount), 0
  );

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">MANAGE YOUR SPENDING</p>
          <h1>Expenses</h1>
          <p>Keep every transaction organized.</p>
        </div>
        <button
          className="primary-button"
          onClick={() => {
            if (showForm) resetForm();
            else setShowForm(true);
          }}
        >
          <Plus size={18} />
          {showForm ? "Close Form" : "Add Expense"}
        </button>
      </div>

      {showForm && (
        <div className="panel">
          <h2>{editingId !== null ? "Edit Expense" : "New Expense"}</h2>

          <form onSubmit={handleSubmit} className="expense-form">
            <div className="form-group">
              <label>Expense Title</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Morning coffee"
                required
              />
            </div>

            <div className="form-group">
              <label>Amount ({currency})</label>
              <input
                type="number"
                name="amount"
                min="0.01"
                step="0.01"
                value={form.amount}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                {categories.map(category => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Notes (Optional)</label>
              <textarea
                name="note"
                value={form.note}
                onChange={handleChange}
                placeholder="Additional details..."
                rows="3"
              />
            </div>

            <div className="form-actions full-width">
              <button type="submit" className="primary-button">
                {editingId !== null ? "Save Changes" : "Add Expense"}
              </button>
              <button
                type="button"
                className="secondary-button"
                onClick={resetForm}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="panel">
        <div className="section-heading">
          <h2>All Transactions</h2>
          <strong>{money(filteredTotal)}</strong>
        </div>

        <div className="filters">
          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search expenses..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            {categories.map(category => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </div>

        {filteredExpenses.length === 0 ? (
          <p>No expenses found.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Expense</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredExpenses.map(expense => (
                  <tr key={expense.id}>
                    <td>
                      <strong>{expense.title}</strong>
                      {expense.note && (
                        <div className="expense-note">{expense.note}</div>
                      )}
                    </td>
                    <td>
                      <span className="category-pill">
                        {expense.category}
                      </span>
                    </td>
                    <td>{expense.date}</td>
                    <td className="amount-cell">
                      {money(expense.amount)}
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="icon-button"
                          title="Edit"
                          onClick={() => startEdit(expense)}
                        >
                          <Pencil size={17} />
                        </button>
                        <button
                          className="icon-button delete-button"
                          title="Delete"
                          onClick={() => handleDelete(expense.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Expenses;
