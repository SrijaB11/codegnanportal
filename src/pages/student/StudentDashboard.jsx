// import StudentNavbar from "../../components/StudentNavbar";

// function StudentDashboard() {
//   return (
//     <>
//       <StudentNavbar />

//       <div style={styles.container}>
//         <h2>Welcome Student 👋</h2>
//         <p>This is your dashboard</p>

//         <div style={styles.cards}>
//           <div style={styles.card}>
//             <h4>My Courses</h4>
//             <p>View enrolled courses</p>
//           </div>

//           <div style={styles.card}>
//             <h4>Profile</h4>
//             <p>View & update profile</p>
//           </div>

//           <div style={styles.card}>
//             <h4>Assignments</h4>
//             <p>Coming soon</p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// const styles = {
//   container: {
//     padding: "30px",
//   },
//   cards: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
//     gap: "20px",
//     marginTop: "20px",
//   },
//   card: {
//     padding: "20px",
//     background: "#f8fafc",
//     borderRadius: "8px",
//     boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//   },
// };

// export default StudentDashboard;

import DashboardLayout from "../../components/DashboardLayout";

function StudentDashboard() {
  return (
    <DashboardLayout>
      <h2>Student Dashboard 🎓</h2>
      <p>Welcome to your learning portal</p>
    </DashboardLayout>
  );
}

export default StudentDashboard;
