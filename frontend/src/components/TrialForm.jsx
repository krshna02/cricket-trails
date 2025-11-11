import React, { useState, useEffect } from "react";
import axios from "axios";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

const initialForm = {
  name: "",
  email: "",
  mobile: "",
  age: "",
  height: "",
  weight: "",
  role: "",
  battingStyle: "",
  bowlingStyle: "",
  matches: "",
  runs: "",
  wickets: "",
};

export default function TrialForm() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);

  // ✅ Load saved Google user
  useEffect(() => {
    const savedUser = localStorage.getItem("googleUser");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!form.name.trim()) return "Name is required";
    if (!form.email.trim()) return "Email is required";
    if (!form.mobile.trim()) return "Mobile number is required";
    if (!/^[0-9]{10}$/.test(form.mobile))
      return "Enter a valid 10-digit mobile number";
    if (!form.role) return "Select your role";
    return "";
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const error = validate();
    if (error) return setMessage(error);

    setLoading(true);
    setMessage("");

    try {
      await axios.post("https://cricket-trials.onrender.com/api/register", form);

      setForm(initialForm);
      setShowModal(true);
    } catch (err) {
      console.error(err);
      setMessage("Error submitting form. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    const userData = {
      name: decoded.name,
      email: decoded.email,
      picture: decoded.picture,
    };
    setUser(userData);
    localStorage.setItem("googleUser", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setForm(initialForm);
    localStorage.removeItem("googleUser");
  };

  return (
    <>
      {/* 🏏 Sticky Header */}
      <header className="main-header">
        <h1>🏏 Cricket Trials Registration Portal</h1>
      </header>

      {/* ======= Main Container ======= */}
      <div className="trial-container">
        {!user ? (
          /* Google Login Card */
          <div className="google-login-box">
            <div className="google-card">
              <h2>Sign in to Register</h2>
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => alert("Login Failed. Please try again.")}
              />
            </div>
          </div>
        ) : (
          /* Registration Section */
          <div className="registration-card">
            {/* Header */}
            <div className="user-info">
              <img src={user.picture} alt={user.name} className="user-pic" />
              <div>
                <p className="welcome">Welcome, {user.name}</p>
                <p className="email">{user.email}</p>
              </div>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>

            <div className="form-grid">
              {/* ===== Left: Form ===== */}
              <form onSubmit={onSubmit} className="form">
                <h2 className="form-heading">Player Details</h2>

                <label>Full Name *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Your full name"
                />

                <label>Age *</label>
                <input
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={onChange}
                  placeholder="Player age"
                />

                <label>Height (cm)</label>
                <input
                  type="number"
                  name="height"
                  value={form.height}
                  onChange={onChange}
                  placeholder="e.g. 175"
                />

                <label>Weight (kg)</label>
                <input
                  type="number"
                  name="weight"
                  value={form.weight}
                  onChange={onChange}
                  placeholder="e.g. 70"
                />

                <label>Mobile Number *</label>
                <input
                  name="mobile"
                  value={form.mobile}
                  onChange={onChange}
                  placeholder="10-digit number"
                />

                <label>Role *</label>
                <select name="role" value={form.role} onChange={onChange}>
                  <option value="">--Select Role--</option>
                  <option value="Batsman">Batsman</option>
                  <option value="Bowler">Bowler</option>
                  <option value="All-Rounder">All-Rounder</option>
                  <option value="Wicket Keeper">Wicket Keeper</option>
                </select>

                <label>Batting Style</label>
                <select
                  name="battingStyle"
                  value={form.battingStyle}
                  onChange={onChange}
                >
                  <option value="">--Select--</option>
                  <option value="Right-Hand">Right-Hand</option>
                  <option value="Left-Hand">Left-Hand</option>
                </select>

                <label>Bowling Style</label>
                <select
                  name="bowlingStyle"
                  value={form.bowlingStyle}
                  onChange={onChange}
                >
                  <option value="">--Select--</option>
                  <option value="Fast">Fast</option>
                  <option value="Medium">Medium</option>
                  <option value="Off Spin">Off Spin</option>
                  <option value="Leg Spin">Leg Spin</option>
                </select>

                <label>Matches Played</label>
                <input
                  type="number"
                  name="matches"
                  value={form.matches}
                  onChange={onChange}
                  placeholder="e.g. 25"
                />

                <label>Runs Scored</label>
                <input
                  type="number"
                  name="runs"
                  value={form.runs}
                  onChange={onChange}
                  placeholder="e.g. 540"
                />

                <label>Wickets Taken</label>
                <input
                  type="number"
                  name="wickets"
                  value={form.wickets}
                  onChange={onChange}
                  placeholder="e.g. 12"
                />

                <button type="submit" disabled={loading}>
                  {loading ? "Submitting..." : "Submit"}
                </button>

                {message && <p className="message">{message}</p>}
              </form>

              {/* ===== Right: Live Preview ===== */}
              <div className="preview-panel bg-green-100">
                <h3>🏏 Live Player Preview</h3>
                <div className="preview-content">
                  <p><b>Name:</b> {form.name || "—"}</p>
                  <p><b>Age:</b> {form.age || "—"}</p>
                  <p><b>Height:</b> {form.height ? `${form.height} cm` : "—"}</p>
                  <p><b>Weight:</b> {form.weight ? `${form.weight} kg` : "—"}</p>
                  <p><b>Role:</b> {form.role || "—"}</p>
                  <p><b>Batting Style:</b> {form.battingStyle || "—"}</p>
                  <p><b>Bowling Style:</b> {form.bowlingStyle || "—"}</p>
                  <p><b>Matches:</b> {form.matches || 0}</p>
                  <p><b>Runs:</b> {form.runs || 0}</p>
                  <p><b>Wickets:</b> {form.wickets || 0}</p>
                </div>
              </div>
            </div>

            {/* ✅ Modal */}
            {showModal && (
              <div className="modal-overlay">
                <div className="modal">
                  <h2>✅ Registration Successful!</h2>
                  <p>Thank you for registering for the Cricket Trials.</p>
                  <button onClick={() => setShowModal(false)}>Close</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
       {/* 🧾 Footer */}
    <footer className="main-footer">
      <p>© 2025 Cricket Trials | Designed & Developed by <span className="highlight">Krishna Sharma</span></p>
    </footer>
    </>
  );
}
