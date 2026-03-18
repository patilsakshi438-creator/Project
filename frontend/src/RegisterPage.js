import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./RegisterPage.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({ name: false, email: false, password: false });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const nameError = useMemo(() => {
    if (!touched.name) return "";
    if (!name.trim()) return "Name is required.";
    return "";
  }, [name, touched.name]);

  const emailError = useMemo(() => {
    if (!touched.email) return "";
    if (!email.trim()) return "Email is required.";
    if (!EMAIL_REGEX.test(email)) return "Enter a valid email address.";
    return "";
  }, [email, touched.email]);

  const passwordError = useMemo(() => {
    if (!touched.password) return "";
    if (!password) return "Password is required.";
    if (password.length < 8) return "Password must be at least 8 characters.";
    return "";
  }, [password, touched.password]);

  const isFormValid = !nameError && !emailError && !passwordError && name && email && password;

  async function handleSubmit(event) {
    event.preventDefault();
    setTouched({ name: true, email: true, password: true });

    if (!isFormValid) return;

    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Registration failed");
      }

      setSubmitted(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="register-page" role="main">
      <div className="register-page__bg" aria-hidden="true">
        <div className="register-page__blob register-page__blob--one" />
        <div className="register-page__blob register-page__blob--two" />
        <div className="register-page__blob register-page__blob--three" />
      </div>

      <div className="register-card" aria-label="Register form">
        <header className="register-card__header">
          <div className="register-card__brand">
            <div className="register-card__logo" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div>
              <h1>Join us</h1>
              <p>Create your account to get started.</p>
            </div>
          </div>
        </header>

        <form className="register-form" onSubmit={handleSubmit} noValidate>
          <div className="register-form__field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={name}
              autoComplete="name"
              placeholder="John Doe"
              onChange={(event) => setName(event.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
              aria-invalid={Boolean(nameError)}
              aria-describedby={nameError ? "name-error" : undefined}
            />
            {nameError ? (
              <p id="name-error" className="register-form__error">
                {nameError}
              </p>
            ) : null}
          </div>

          <div className="register-form__field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              autoComplete="username"
              placeholder="you@example.com"
              onChange={(event) => setEmail(event.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? "email-error" : undefined}
            />
            {emailError ? (
              <p id="email-error" className="register-form__error">
                {emailError}
              </p>
            ) : null}
          </div>

          <div className="register-form__field">
            <label htmlFor="password">Password</label>
            <div className="register-form__password">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                autoComplete="new-password"
                placeholder="Create a password"
                onChange={(event) => setPassword(event.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
                aria-invalid={Boolean(passwordError)}
                aria-describedby={passwordError ? "password-error" : undefined}
              />
              <button
                type="button"
                className="register-form__toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {passwordError ? (
              <p id="password-error" className="register-form__error">
                {passwordError}
              </p>
            ) : null}
          </div>

          {error ? (
            <p className="register-form__error" role="alert">
              {error}
            </p>
          ) : null}

          <div className="register-form__actions">
            <button
              type="submit"
              className="btn btn--primary"
              disabled={!isFormValid || isLoading}
            >
              {isLoading ? "Signing up…" : submitted ? "Registered! Redirecting…" : "Sign up"}
            </button>
          </div>

          <div className="register-form__footer">
            <p>
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}