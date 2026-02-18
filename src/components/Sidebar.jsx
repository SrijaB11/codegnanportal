import { Link } from "react-router-dom";
import { getRole } from "../utils/auth";

function Sidebar() {
  const role = getRole();

  return (
    <div style={styles.sidebar}>
      <h3 style={styles.logo}>Codegnan</h3>

      {role === "student" && (
        <>
          <Link to="/student/dashboard" style={styles.link}>
            Dashboard
          </Link>
          <Link to="#" style={styles.link}>
            My Courses
          </Link>
          <Link to="#" style={styles.link}>
            Profile
          </Link>
        </>
      )}

      {role === "trainer" && (
        <>
          <Link to="/trainer/dashboard" style={styles.link}>
            Dashboard
          </Link>
          <Link to="#" style={styles.link}>
            Courses
          </Link>
          <Link to="#" style={styles.link}>
            Students
          </Link>
        </>
      )}

      {role === "admin" && (
        <>
          <Link to="/admin/dashboard" style={styles.link}>
            Dashboard
          </Link>
          <Link to="#" style={styles.link}>
            Students
          </Link>
          <Link to="#" style={styles.link}>
            Trainers
          </Link>
          <Link to="#" style={styles.link}>
            Courses
          </Link>
        </>
      )}
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    background: "#020617",
    color: "#fff",
    minHeight: "100vh",
    padding: "20px",
  },
  logo: {
    marginBottom: "30px",
  },
  link: {
    display: "block",
    color: "#cbd5f5",
    textDecoration: "none",
    marginBottom: "15px",
  },
};

export default Sidebar;
