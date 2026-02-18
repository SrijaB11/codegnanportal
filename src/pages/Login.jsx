import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(
        "https://backend-wl5h.onrender.com/api/auth/login",
        {
          email,
          password,
        },
      );

      // save token
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      // redirect based on role
      if (res.data.role === "admin") {
        navigate("/admin/dashboard");
      } else if (res.data.role === "trainer") {
        navigate("/trainer/dashboard");
      } else {
        navigate("/student/dashboard");
      }
    } catch (err) {
      if (!err.response) {
        setMessage("❌ Server not reachable");
      } else {
        setMessage("❌ Invalid email or password");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleSubmit}>
        <h2>Login</h2>

        {message && <p>{message}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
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
};

export default Login;
