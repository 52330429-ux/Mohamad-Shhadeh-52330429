
import { useState } from "react";
import { UserRound, Save } from "lucide-react";

function Profile({ profile, setProfile }) {
  const [form, setForm] = useState(profile);
  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    setMessage("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim() || Number(form.budget) < 0) {
      setMessage("Please enter a valid name and budget.");
      return;
    }

    setProfile({
      ...form,
      name: form.name.trim(),
      budget: Number(form.budget)
    });

    setMessage("Profile updated successfully!");
  }

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">PERSONALIZE YOUR EXPERIENCE</p>
          <h1>My Profile</h1>
          <p>Manage your preferences and monthly budget.</p>
        </div>
      </div>

      <div className="panel profile-panel">
        <div className="profile-header">
          <div className="avatar">
            <UserRound size={30} />
          </div>
          <div>
            <h2>{profile.name}</h2>
            <p>{profile.email || "SpendWise Member"}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="expense-form">
          <div className="form-group">
            <label>Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@email.com"
            />
          </div>

          <div className="form-group">
            <label>Monthly Budget</label>
            <input
              type="number"
              name="budget"
              min="0"
              step="0.01"
              value={form.budget}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Currency</label>
            <select
              name="currency"
              value={form.currency}
              onChange={handleChange}
            >
              <option value="USD">USD - US Dollar</option>
              <option value="LBP">LBP - Lebanese Pound</option>
              <option value="EUR">EUR - Euro</option>
            </select>
          </div>

          <div className="full-width">
            <button className="primary-button" type="submit">
              <Save size={18} /> Save Changes
            </button>
            {message && <p className="success-message">{message}</p>}
          </div>
        </form>
      </div>

      <div className="panel">
        <h2>About SpendWise</h2>
        <p>
          SpendWise is a personal expense tracking application
          designed to help users monitor their spending, organize
          transactions, and make informed financial decisions.
        </p>
      </div>
    </div>
  );
}

export default Profile;
