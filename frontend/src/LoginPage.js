import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./LoginPage.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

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

  const isFormValid = !emailError && !passwordError && email && password;

  async function handleSubmit(event) {
    event.preventDefault();
    setTouched({ email: true, password: true });

    if (!isFormValid) return;

    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Login failed");
      }

      // Persist a mock token when "remember me" is checked
      if (remember) {
        localStorage.setItem("authToken", data.token);
      }

      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="login-page" role="main">
      <div className="login-page__bg" aria-hidden="true">
        <div className="login-page__blob login-page__blob--one" />
        <div className="login-page__blob login-page__blob--two" />
        <div className="login-page__blob login-page__blob--three" />
      </div>

      <div className="login-card" aria-label="Login form">
        <header className="login-card__header">
          <div className="login-card__brand">
            <div className="login-card__logo" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div>
              <h1>Welcome back</h1>
              <p>Sign in to access your dashboard.</p>
            </div>
          </div>
        </header>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="login-form__field">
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
              <p id="email-error" className="login-form__error">
                {emailError}
              </p>
            ) : null}
          </div>

          <div className="login-form__field">
            <label htmlFor="password">Password</label>
            <div className="login-form__password">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                autoComplete="current-password"
                placeholder="Enter your password"
                onChange={(event) => setPassword(event.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
                aria-invalid={Boolean(passwordError)}
                aria-describedby={passwordError ? "password-error" : undefined}
              />
              <button
                type="button"
                className="login-form__toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {passwordError ? (
              <p id="password-error" className="login-form__error">
                {passwordError}
              </p>
            ) : null}
          </div>

          {error ? (
            <p className="login-form__error" role="alert">
              {error}
            </p>
          ) : null}

          <div className="login-form__actions">
            <label className="login-form__checkbox">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
              />
              <span>Remember me</span>
            </label>

            <div className="login-form__buttons">
              <button
                type="submit"
                className="btn btn--primary"
                disabled={!isFormValid || isLoading}
              >
                {isLoading ? "Signing in…" : submitted ? "Logged in" : "Sign in"}
              </button>

              <Link to="/register" className="btn btn--ghost">
                Register
              </Link>
            </div>
          </div>

          <div className="login-form__divider" aria-hidden="true">
            <span>or continue with</span>
          </div>

          <div className="login-form__social">
            <button type="button" className="btn btn--ghost">
              <span className="btn__icon" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22.5 12c0-.72-.06-1.42-.17-2.1H12v3.98h5.7c-.25 1.35-1 2.5-2.12 3.27v2.72h3.43c2-1.84 3.15-4.55 3.15-7.87z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.7 0 4.96-.9 6.61-2.45l-3.43-2.72c-.95.65-2.16 1.04-3.18 1.04-2.44 0-4.51-1.65-5.25-3.86H2.19v2.42C3.83 20.93 7.64 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M6.75 13.99a6.61 6.61 0 010-4.01V7.56H2.19a9.99 9.99 0 000 8.89l4.56-2.46z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.4c1.47 0 2.8.5 3.84 1.48l2.88-2.88C16.95 2.4 14.7 1.5 12 1.5 7.64 1.5 3.83 3.57 2.19 6.44l4.56 2.42C7.49 7.06 9.56 5.4 12 5.4z"
                    fill="#EA4335"
                  />
                </svg>
              </span>
              Google
            </button>

            <button type="button" className="btn btn--ghost">
              <span className="btn__icon" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.406.593 24 1.325 24h11.494v-9.294H9.692v-3.622h3.127V8.413c0-3.1 1.894-4.787 4.66-4.787 1.325 0 2.464.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.407 24 24 23.406 24 22.675V1.325C24 .593 23.407 0 22.675 0z"
                    fill="#1877F2"
                  />
                </svg>
              </span>
              Facebook
            </button>
          </div>

          {submitted ? (
            <div className="login-form__success" role="status">
              You’re signed in! Redirecting…
            </div>
          ) : null}
        </form>

        <footer className="login-card__footer">
          <p>
            Don’t have an account? <Link to="/register">Create one</Link>
          </p>
          <p>
            <a href="#">Forgot password?</a>
          </p>
        </footer>
      </div>
    </div>
  );
}
