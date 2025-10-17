import Sidebars from "../components/Sidebars";
import styles from "./AppLayout.module.css";
import Maps from "../components/Maps";
import User from "../components/User";
function AppLayout() {
  return (
    <div className={styles.app}>
      <Sidebars />
      <Maps />
      <User />
    </div>
  );
}

export default AppLayout;
