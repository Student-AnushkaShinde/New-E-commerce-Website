import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  // 🔐 Get user from localStorage
  const user = localStorage.getItem("user");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px",
      background: "#222",
      color: "#fff"
    }}>

      <h2>MyShop 🛒</h2>

      <div>
        <Link to="/" style={{ margin: "10px", color: "#fff" }}>Home</Link>
        <Link to="/cart" style={{ margin: "10px", color: "#fff" }}>Cart</Link>

        {!user ? (
          <>
            <Link to="/login" style={{ margin: "10px", color: "#fff" }}>Login</Link>
            <Link to="/signup" style={{ margin: "10px", color: "#fff" }}>Signup</Link>
          </>
        ) : (
          <>
            <span style={{ margin: "10px" }}>👤 {user}</span>
            <button onClick={handleLogout} style={{ margin: "10px" }}>
              Logout
            </button>
          </>
        )}
      </div>

    </nav>
  );
}

export default Navbar;