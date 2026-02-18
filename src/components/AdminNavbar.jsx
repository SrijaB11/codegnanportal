import { useNavigate } from "react-router-dom";
import { logout, getRole } from "../utils/auth";

function AdminNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h3>Codegnan Admin</h3>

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
    background: "#020617",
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
    background: "#dc2626",
    color: "#fff",
    cursor: "pointer",
  },
};

export default AdminNavbar;
