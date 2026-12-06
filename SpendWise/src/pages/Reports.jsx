
import { useMemo, useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis,
  CartesianGrid, ResponsiveContainer
} from "recharts";

const COLORS = [
  "#6757d9", "#12a89d", "#f2a33a", "#ed7187",
  "#5b9ee6", "#9a75d8", "#6bba83", "#8c98a8"
];

function Reports({ expenses, currency }) {
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toLocaleDateString("en-CA").slice(0, 7)
  );

  const monthlyExpenses = useMemo(
    () => expenses.filter(expense =>
      expense.date.startsWith(selectedMonth)
    ),
    [expenses, selectedMonth]
  );

  const categoryData = useMemo(() => {
    const totals = {};

    monthlyExpenses.forEach(expense => {
      totals[expense.category] =
        (totals[expense.category] || 0) + Number(expense.amount);
    });

    return Object.entries(totals).map(([name, value]) => ({
      name,
      value: Number(value.toFixed(2))
    }));
  }, [monthlyExpenses]);

  const dailyData = useMemo(() => {
    const totals = {};

    monthlyExpenses.forEach(expense => {
      const day = expense.date.slice(8, 10);
      totals[day] = (totals[day] || 0) + Number(expense.amount);
    });

    return Object.entries(totals)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([day, amount]) => ({
        day,
        amount: Number(amount.toFixed(2))
      }));
  }, [monthlyExpenses]);

  const total = monthlyExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount), 0
  );

  const average = monthlyExpenses.length
    ? total / monthlyExpenses.length
    : 0;

  const biggestCategory = [...categoryData]
    .sort((a, b) => b.value - a.value)[0];

  const money = value =>
    `${currency} ${Number(value).toFixed(2)}`;

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">UNDERSTAND YOUR HABITS</p>
          <h1>Monthly Reports</h1>
          <p>Analyze where your money goes.</p>
        </div>

        <div className="form-group">
          <label>Select Month</label>
          <input
            type="month"
            value={selectedMonth}
            onChange={e => setSelectedMonth(e.target.value)}
          />
        </div>
      </div>

      <div className="stats-grid three-columns">
        <div className="stat-card">
          <span>Total Spent</span>
          <h2>{money(total)}</h2>
        </div>
        <div className="stat-card">
          <span>Average Transaction</span>
          <h2>{money(average)}</h2>
        </div>
        <div className="stat-card">
          <span>Highest Spending Category</span>
          <h2>{biggestCategory?.name || "None"}</h2>
        </div>
      </div>

      {monthlyExpenses.length === 0 ? (
        <div className="panel">
          <p>No expenses recorded for this month yet.</p>
        </div>
      ) : (
        <div className="charts-grid">
          <div className="panel chart-panel">
            <h2>Spending by Category</h2>
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  outerRadius={100}
                  label
                >
                  {categoryData.map((item, index) => (
                    <Cell
                      key={item.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={value => money(value)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="panel chart-panel">
            <h2>Daily Spending</h2>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip formatter={value => money(value)} />
                <Bar
                  dataKey="amount"
                  fill="#6757d9"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <div className="panel">
        <h2>Category Breakdown</h2>
        {categoryData.length === 0 ? (
          <p>No category data available.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Percentage</th>
                </tr>
              </thead>
              <tbody>
                {categoryData
                  .sort((a, b) => b.value - a.value)
                  .map(item => (
                    <tr key={item.name}>
                      <td>{item.name}</td>
                      <td>{money(item.value)}</td>
                      <td>{((item.value / total) * 100).toFixed(1)}%</td>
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

export default Reports;
