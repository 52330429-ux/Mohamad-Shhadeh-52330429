
import React, { useState } from "react";
import { Wallet, Mail, ArrowRight } from "lucide-react";

function Login({ onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !normalizedEmail.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (isSignUp && !name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    const existing = JSON.parse(
      localStorage.getItem("spendwise-demo-user") || "null"
    );

    if (isSignUp) {
      if (existing) {
        setError("A demo profile already exists. Please log in.");
        return;
      }

      const user = {
        name: name.trim(),
        email: normalizedEmail
      };

      localStorage.setItem(
        "spendwise-demo-user",
        JSON.stringify(user)
      );

      onLogin(user);
    } else {
      if (!existing || existing.email !== normalizedEmail) {
        setError("No matching demo profile. Please sign up first.");
        return;
      }

      onLogin(existing);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <Wallet size={28} />
        </div>

        <h1>SpendWise</h1>
        <p className="login-subtitle">
          Track smarter. Spend wiser.
        </p>

        <h2>{isSignUp ? "Create Account" : "Welcome Back"}</h2>
        <p>
          {isSignUp
            ? "Create your demo profile to get started."
            : "Enter your email to open your demo profile."}
        </p>

        <form onSubmit={handleSubmit}>
          {isSignUp && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <div className="login-input">
              <Mail size={18} />
              <input
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-button">
            {isSignUp ? "Create Demo Account" : "Login"}
            <ArrowRight size={18} />
          </button>
        </form>

        <p className="login-switch">
          {isSignUp
            ? "Already have a demo profile?"
            : "New to SpendWise?"}

          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError("");
            }}
          >
            {isSignUp ? "Login" : "Sign Up"}
          </button>
        </p>

        <p className="demo-notice">
          Educational demo only. No password authentication.
        </p>
      </div>
    </div>
  );
}

export default Login;
