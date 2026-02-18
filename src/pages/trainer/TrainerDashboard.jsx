import TrainerNavbar from "../../components/TrainerNavbar";

function TrainerDashboard() {
  return (
    <>
      <TrainerNavbar />

      <div style={styles.container}>
        <h2>Trainer Dashboard 🧑‍🏫</h2>
        <p>Manage your courses and students</p>

        <div style={styles.cards}>
          <div style={styles.card}>
            <h4>My Courses</h4>
            <p>View assigned courses</p>
          </div>

          <div style={styles.card}>
            <h4>Students</h4>
            <p>Track student progress</p>
          </div>

          <div style={styles.card}>
            <h4>Schedule</h4>
            <p>Upcoming classes</p>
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
    background: "#fff7ed",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
};

export default TrainerDashboard;
