import Header from "./components/header/header";
import { Outlet } from "react-router-dom";
import styles from "./mainLayout.module.scss";

export default function MainLayout() {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
