import styles from "./AuthPage.module.scss";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [tab, setTab] = useState<"login" | "signup">("login");
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <div className={styles.glow} />

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.logo}>CipherSQLStudio</div>
          <p className={styles.tagline}>
            {tab === "login"
              ? "Welcome back. Your queries await."
              : "Join thousands mastering SQL."}
          </p>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          <button
            className={tab === "login" ? styles.tabActive : styles.tab}
            onClick={() => setTab("login")}
          >
            Login
          </button>
          <button
            className={tab === "signup" ? styles.tabActive : styles.tab}
            onClick={() => setTab("signup")}
          >
            Sign Up
          </button>
        </div>

        {/* Demo notice */}
        <div className={styles.demoNotice}>
          🔒 This is a UI demo — authentication is not yet implemented.
        </div>

        {/* Form */}
        <div className={styles.form}>
          {tab === "signup" && (
            <div className={styles.field}>
              <label className={styles.label}>Full Name</label>
              <input
                className={styles.input}
                type="text"
                placeholder="Ada Lovelace"
                disabled
              />
            </div>
          )}

          <div className={styles.field}>
            <label className={styles.label}>Email Address</label>
            <input
              className={styles.input}
              type="email"
              placeholder="you@example.com"
              disabled
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Password</label>
            <input
              className={styles.input}
              type="password"
              placeholder="••••••••"
              disabled
            />
          </div>

          {tab === "signup" && (
            <div className={styles.field}>
              <label className={styles.label}>Confirm Password</label>
              <input
                className={styles.input}
                type="password"
                placeholder="••••••••"
                disabled
              />
            </div>
          )}

          {tab === "login" && (
            <div className={styles.forgotRow}>
              <span className={styles.forgot}>Forgot password?</span>
            </div>
          )}

          <button
            className={styles.submitBtn}
            onClick={() => navigate("/home")}
          >
            {tab === "login" ? "Login to Dashboard" : "Create Account"}
          </button>
        </div>

        <div className={styles.divider}>
          <span>or continue with</span>
        </div>

        <div className={styles.socialBtns}>
          <button className={styles.socialBtn}>
            <span className={styles.socialIcon}>G</span>
            Google
          </button>
          <button className={styles.socialBtn}>
            <span className={styles.socialIcon}>GH</span>
            GitHub
          </button>
        </div>

        <div className={styles.switchRow}>
          {tab === "login" ? (
            <>
              Don't have an account?{" "}
              <span
                className={styles.switchLink}
                onClick={() => setTab("signup")}
              >
                Sign up free
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                className={styles.switchLink}
                onClick={() => setTab("login")}
              >
                Log in
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
