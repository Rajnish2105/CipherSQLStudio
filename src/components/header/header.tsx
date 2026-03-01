import styles from "./header.module.scss";
import { NavLink, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className={styles.header}>
      <div className={styles.logo} onClick={() => navigate("/")}>
        CipherSQLStudio
      </div>
      <nav className={styles.nav}>
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          Home
        </NavLink>
        <NavLink
          to="/home"
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          Practice
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          About
        </NavLink>
      </nav>
      <div className={styles.btns}>
        <button onClick={() => navigate("/auth")}>Login</button>
        <button onClick={() => navigate("/auth")}>Sign Up</button>
      </div>
    </header>
  );
}
