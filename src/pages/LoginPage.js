import { useState } from "react";
import { Link } from "react-router-dom";
import "./LoginPage.css";

export default function LoginPage() {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [fields, setFields] = useState({ email: "", password: "", name: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const set = (k) => (e) => setFields((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (mode === "signup" && !fields.name.trim()) errs.name = "Name is required.";
    if (!fields.email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errs.email = "Enter a valid email.";
    if (!fields.password) errs.password = "Password is required.";
    else if (fields.password.length < 8) errs.password = "Password must be at least 8 characters.";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSuccess(true);
  };

  if (success) {
    return (
      <main id="main-content" className="login-page">
        <div className="login-card">
          <div className="login-success-icon" aria-hidden="true">✅</div>
          <h1 className="login-card__title">
            {mode === "login" ? "Welcome back!" : "Account created!"}
          </h1>
          <p className="login-card__sub">You're now signed in to Little Lemon.</p>
          <Link to="/" className="login-btn">Back to Home</Link>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="login-page">
      <div className="login-card">
        <div className="login-logo" aria-hidden="true">🍋</div>
        <h1 className="login-card__title">
          {mode === "login" ? "Sign in" : "Create account"}
        </h1>
        <p className="login-card__sub">
          {mode === "login"
            ? "Welcome back to Little Lemon."
            : "Join us and book tables in seconds."}
        </p>

        {/* Toggle */}
        <div className="login-toggle" role="group" aria-label="Login or sign up">
          <button
            className={"login-toggle__btn" + (mode === "login" ? " login-toggle__btn--active" : "")}
            onClick={() => { setMode("login"); setErrors({}); setSuccess(false); }}
          >Sign in</button>
          <button
            className={"login-toggle__btn" + (mode === "signup" ? " login-toggle__btn--active" : "")}
            onClick={() => { setMode("signup"); setErrors({}); setSuccess(false); }}
          >Create account</button>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {mode === "signup" && (
            <div className={"login-field" + (errors.name ? " login-field--error" : "")}>
              <label className="login-label" htmlFor="login-name">Full name</label>
              <input className="login-input" type="text" id="login-name" value={fields.name} onChange={set("name")} autoComplete="name" />
              {errors.name && <p className="login-error" role="alert">{errors.name}</p>}
            </div>
          )}

          <div className={"login-field" + (errors.email ? " login-field--error" : "")}>
            <label className="login-label" htmlFor="login-email">Email address</label>
            <input className="login-input" type="email" id="login-email" value={fields.email} onChange={set("email")} autoComplete="email" />
            {errors.email && <p className="login-error" role="alert">{errors.email}</p>}
          </div>

          <div className={"login-field" + (errors.password ? " login-field--error" : "")}>
            <label className="login-label" htmlFor="login-password">Password</label>
            <input className="login-input" type="password" id="login-password" value={fields.password} onChange={set("password")} autoComplete={mode === "login" ? "current-password" : "new-password"} />
            {errors.password && <p className="login-error" role="alert">{errors.password}</p>}
          </div>

          {mode === "login" && (
            <a href="#forgot" className="login-forgot">Forgot your password?</a>
          )}

          <button className="login-btn" type="submit">
            {mode === "login" ? "Sign in" : "Create account"}
          </button>
        </form>

        <p className="login-footer-note">
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button
            className="login-switch"
            onClick={() => { setMode(mode === "login" ? "signup" : "login"); setErrors({}); }}
          >
            {mode === "login" ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </main>
  );
}
