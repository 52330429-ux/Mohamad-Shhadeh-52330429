
import { Link } from "react-router-dom";
import { Wallet, CalendarDays, PiggyBank, ReceiptText, Plus } from "lucide-react";

function Dashboard({ expenses, profile }) {
  const currentMonth = new Date().toISOString().slice(0, 7);

  const monthlyExpenses = expenses.filter(expense =>
    expense.date.startsWith(currentMonth)
  );

  const monthlyTotal = monthlyExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount), 0
  );

  const allTimeTotal = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount), 0
  );

  const remaining = profile.budget - monthlyTotal;
  const progress = profile.budget > 0
    ? Math.min((monthlyTotal / profile.budget) * 100, 100)
    : 0;

  const money = value =>
    `${profile.currency} ${Number(value).toFixed(2)}`;

  const recent = [...expenses]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">YOUR FINANCIAL OVERVIEW</p>
          <h1>Dashboard</h1>
          <p>Welcome back, {profile.name}!</p>
        </div>
        <Link className="primary-button" to="/expenses">
          <Plus size={18} /> Add Expense
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <Wallet />
          <span>Total Expenses</span>
          <h2>{money(allTimeTotal)}</h2>
        </div>
        <div className="stat-card">
          <CalendarDays />
          <span>This Month</span>
          <h2>{money(monthlyTotal)}</h2>
        </div>
        <div className="stat-card">
          <PiggyBank />
          <span>Remaining Budget</span>
          <h2>{money(remaining)}</h2>
        </div>
        <div className="stat-card">
          <ReceiptText />
          <span>Transactions</span>
          <h2>{expenses.length}</h2>
        </div>
      </div>

      <div className="panel">
        <div className="section-heading">
          <h2>Monthly Budget</h2>
          <span>{money(monthlyTotal)} / {money(profile.budget)}</span>
        </div>
        <div className="progress-track">
          <div
            className={`progress-fill ${monthlyTotal > profile.budget ? "over-budget" : ""}`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <p>
          {remaining >= 0
            ? `You have ${money(remaining)} remaining this month.`
            : `You exceeded your budget by ${money(Math.abs(remaining))}.`}
        </p>
      </div>

      <div className="panel">
        <div className="section-heading">
          <h2>Recent Expenses</h2>
          <Link to="/expenses">View all</Link>
        </div>

        {recent.length === 0 ? (
          <p>No expenses yet. Add your first expense to get started.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {recent.map(expense => (
                  <tr key={expense.id}>
                    <td>{expense.title}</td>
                    <td><span className="category-pill">{expense.category}</span></td>
                    <td>{expense.date}</td>
                    <td className="amount-cell">{money(expense.amount)}</td>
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

export default Dashboard;
