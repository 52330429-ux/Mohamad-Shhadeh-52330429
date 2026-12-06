

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Sidebar from "./Components/Sidebar";
import Dashboard from "./Pages/Dashboard";
import Expenses from "./Pages/Expenses";
import Reports from "./Pages/Reports";
import Profile from "./Pages/Profile";
import Login from "./Pages/Login";

import "./App.css";

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(
        sessionStorage.getItem("spendwise-session")
      );
    } catch {
      return null;
    }
  });

  const [expenses, setExpenses] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("spendwise-expenses")
      ) || [];
    } catch {
      return [];
    }
  });

  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("spendwise-profile")
      ) || {
        name: "SpendWise User",
        email: "",
        budget: 500,
        currency: "USD"
      };
    } catch {
      return {
        name: "SpendWise User",
        email: "",
        budget: 500,
        currency: "USD"
      };
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "spendwise-expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem(
      "spendwise-profile",
      JSON.stringify(profile)
    );
  }, [profile]);

  function handleLogin(loggedInUser) {
    sessionStorage.setItem(
      "spendwise-session",
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);

    setProfile(prev => ({
      ...prev,
      name: loggedInUser.name,
      email: loggedInUser.email
    }));
  }

  function handleLogout() {
    sessionStorage.removeItem("spendwise-session");
    setUser(null);
  }

  function addExpense(expense) {
    setExpenses(prev => [
      { ...expense, id: crypto.randomUUID() },
      ...prev
    ]);
  }

  function updateExpense(updatedExpense) {
    setExpenses(prev =>
      prev.map(expense =>
        expense.id === updatedExpense.id
          ? updatedExpense
          : expense
      )
    );
  }

  function deleteExpense(id) {
    setExpenses(prev =>
      prev.filter(expense => expense.id !== id)
    );
  }

  return (
    <BrowserRouter>
      {!user ? (
        <Routes>
          <Route
            path="/login"
            element={<Login onLogin={handleLogin} />}
          />
          <Route
            path="*"
            element={<Navigate to="/login" replace />}
          />
        </Routes>
      ) : (
        <div className="app-layout">
          <Sidebar onLogout={handleLogout} />

          <main className="main-content">
            <Routes>
              <Route
                path="/"
                element={
                  <Dashboard
                    expenses={expenses}
                    profile={profile}
                  />
                }
              />

              <Route
                path="/expenses"
                element={
                  <Expenses
                    expenses={expenses}
                    addExpense={addExpense}
                    updateExpense={updateExpense}
                    deleteExpense={deleteExpense}
                    currency={profile.currency}
                  />
                }
              />

              <Route
                path="/reports"
                element={
                  <Reports
                    expenses={expenses}
                    currency={profile.currency}
                  />
                }
              />

              <Route
                path="/profile"
                element={
                  <Profile
                    profile={profile}
                    setProfile={setProfile}
                  />
                }
              />

              <Route
                path="*"
                element={<Navigate to="/" replace />}
              />
            </Routes>
          </main>
        </div>
      )}
    </BrowserRouter>
  );
}

export default App;
