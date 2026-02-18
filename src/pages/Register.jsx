// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function Register() {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "student", // default role
//   });

//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   // handle input change
//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // submit form
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage("");

//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/auth/register",
//         formData,
//       );

//       setMessage("✅ Registration successful! Redirecting to login...");
//       setTimeout(() => navigate("/login"), 1500);
//     } catch (err) {
//       if (!err.response) {
//         setMessage("❌ Server not reachable");
//       } else {
//         setMessage(err.response.data.message || "❌ Registration failed");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <form style={styles.card} onSubmit={handleSubmit}>
//         <h2>Create Account</h2>

//         {message && <p>{message}</p>}

//         <input
//           type="text"
//           name="name"
//           placeholder="Full Name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="email"
//           name="email"
//           placeholder="Email Address"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />

//         <select name="role" value={formData.role} onChange={handleChange}>
//           <option value="student">Student</option>
//           <option value="trainer">Trainer</option>
//         </select>

//         <button type="submit" disabled={loading}>
//           {loading ? "Creating account..." : "Register"}
//         </button>
//       </form>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     height: "90vh",
//     background: "#f4f6f8",
//   },
//   card: {
//     width: "350px",
//     padding: "30px",
//     background: "#fff",
//     borderRadius: "6px",
//     display: "flex",
//     flexDirection: "column",
//     gap: "12px",
//     boxShadow: "0 0 10px rgba(0,0,0,0.1)",
//   },
// };

// export default Register;
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle text input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle image change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("role", formData.role);
      if (image) {
        data.append("image", image);
      }

      await axios.post(
        "https://backend-wl5h.onrender.com/api/auth/register",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      setMessage("✅ Registration successful! Redirecting...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      if (!err.response) {
        setMessage("❌ Server not reachable");
      } else {
        setMessage(err.response.data.message || "❌ Registration failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        {message && <p>{message}</p>}

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <select name="role" value={formData.role} onChange={handleChange}>
          <option value="student">Student</option>
          <option value="trainer">Trainer</option>
        </select>

        {/* Image Upload */}
        <input type="file" accept="image/*" onChange={handleImageChange} />

        {/* Image Preview */}
        {preview && <img src={preview} alt="Preview" style={styles.preview} />}

        <button type="submit" disabled={loading}>
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "90vh",
    background: "#f4f6f8",
  },
  card: {
    width: "350px",
    padding: "30px",
    background: "#fff",
    borderRadius: "6px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  preview: {
    width: "100px",
    height: "100px",
    objectFit: "cover",
    borderRadius: "8px",
    marginTop: "10px",
  },
};

export default Register;
