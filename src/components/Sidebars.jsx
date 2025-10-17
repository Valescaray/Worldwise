import { Outlet } from "react-router-dom";
import styles from "./Sidebars.module.css";
import Logo from "./Logo";
import AppNavs from "./AppNavs";

function Sidebars() {
  return (
    <div className={styles.sidebar}>
      <Logo />
      <AppNavs />

      <Outlet />

      <footer className={styles.footer}>
        <p className={styles.copyright}>
          &copy; Copyright {new Date().getFullYear()} by WorldWise Inc.
        </p>
      </footer>
    </div>
  );
}

export default Sidebars;
