import { useNavigate } from "react-router-dom";
import { logout, getRole } from "../utils/auth";

function TrainerNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h3>Codegnan Trainer</h3>

      <div style={styles.right}>
        <span>Role: {getRole()}</span>
        <button onClick={handleLogout} style={styles.btn}>
          Logout
        </button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    background: "#0f172a",
    color: "#fff",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  btn: {
    padding: "6px 12px",
    border: "none",
    background: "#f97316",
    color: "#fff",
    cursor: "pointer",
  },
};

export default TrainerNavbar;
