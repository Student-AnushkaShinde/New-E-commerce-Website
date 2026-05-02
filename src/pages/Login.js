import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./../styles/auth.css";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {

    // ✅ Validation
    if (!email || !password) {
      setError("All fields are required");
      return;
    }

    if (!email.includes("@")) {
      setError("Invalid email format");
      return;
    }

    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      // ❌ If login fails
      if (data.message === "User not found" || data.message === "Wrong password") {
        setError(data.message);
        return;
      }

      // ❌ If token not received (extra safety)
      if (!data.token) {
        setError("Login failed");
        return;
      }

      // ✅ Success
      alert("Login Successful");

      // 🔐 STORE TOKEN (IMPORTANT 🔥)
      localStorage.setItem("token", data.token);

      // 👤 Store user email (for UI display)
      localStorage.setItem("user", email);

      // 🔁 Redirect
      navigate("/");

    } catch (err) {
      console.log(err);
      setError("Server error");
    }
  };

  return (
    <div className="auth-wrapper">

      <div className="auth-card">
        <h2>Welcome Back 👋</h2>
        <p>Login to your account</p>

        {error && <p className="error">{error}</p>}

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="password-box">
          <input
            type={show ? "text" : "password"}
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span onClick={() => setShow(!show)}>
            {show ? "🙈" : "👁"}
          </span>
        </div>

        <button onClick={handleLogin}>
          Login
        </button>

        <p className="auth-footer">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>

    </div>
  );
}

export default Login;
