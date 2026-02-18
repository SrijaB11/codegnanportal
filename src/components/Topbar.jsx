import { useNavigate } from "react-router-dom";
import { logout, getRole } from "../utils/auth";

function Topbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={styles.topbar}>
      <span>Role: {getRole()}</span>
      <button onClick={handleLogout} style={styles.btn}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  topbar: {
    height: "60px",
    background: "#f8fafc",
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    padding: "0 20px",
    borderBottom: "1px solid #e2e8f0",
    gap: "15px",
  },
  btn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer",
  },
};

export default Topbar;
