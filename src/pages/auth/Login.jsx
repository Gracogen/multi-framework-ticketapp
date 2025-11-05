import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { setSession } from "../../utils/auth";

const EXAMPLE_USER = { email: "demo@example.com", password: "Password123", name: "Demo User" };

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!email) e.email = "Email is required.";
    if (!password) e.password = "Password is required.";
    return e;
  }

  function handleSubmit(ev) {
    ev.preventDefault();


  const e = validate();
setErrors(e);
if (Object.keys(e).length) {
  // Inform user via toast and show inline errors (already setErrors)
  window.__showToast?.("Please fix the highlighted fields.", "error");
  return;
}


    // simulated auth: accept demo user or any signup created user stored under localStorage
    const usersRaw = localStorage.getItem("ticketapp_users");
    let users = usersRaw ? JSON.parse(usersRaw) : [];
    // include example user
    users = [...users, EXAMPLE_USER];

    const matched = users.find((u) => u.email === email && u.password === password);
    if (!matched) {
      window.__showToast?.("Invalid credentials. Try demo: demo@example.com / Password123", "error");
      setErrors({ form: "Invalid credentials." });
      return;
    }

    const token = {
      email: matched.email,
      name: matched.name,
      token: "mock-token-" + Date.now(),
      createdAt: Date.now(),
    };
    setSession(token);
    window.__showToast?.("Login successful", "success");
    navigate(from, { replace: true });
  }

  return (
    <div className="auth-page card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} noValidate>
        {errors.form && <div className="field-error">{errors.form}</div>}
        <label>
          Email
          <input aria-label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          {errors.email && <div className="field-error">{errors.email}</div>}
        </label>
        <label>
          Password
          <input aria-label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {errors.password && <div className="field-error">{errors.password}</div>}
        </label>
        <div className="form-actions">
          <button type="submit" className="btn">Login</button>
          <Link to="/auth/signup" className="btn btn-ghost">Create account</Link>
        </div>
      </form>
    </div>
  );
}
