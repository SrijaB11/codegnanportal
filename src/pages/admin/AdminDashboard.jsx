import AdminNavbar from "../../components/AdminNavbar";

function AdminDashboard() {
  return (
    <>
      <AdminNavbar />

      <div style={styles.container}>
        <h2>Admin Dashboard 🧑‍💼</h2>
        <p>Manage the entire platform</p>

        <div style={styles.cards}>
          <div style={styles.card}>
            <h4>Students</h4>
            <p>View & manage students</p>
          </div>

          <div style={styles.card}>
            <h4>Trainers</h4>
            <p>Manage trainers</p>
          </div>

          <div style={styles.card}>
            <h4>Courses</h4>
            <p>Create & update courses</p>
          </div>
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    padding: "30px",
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    padding: "20px",
    background: "#f1f5f9",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
};

export default AdminDashboard;
