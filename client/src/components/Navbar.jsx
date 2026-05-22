import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (u) setUser(JSON.parse(u));
  }, []);

  const logout = () => {
    localStorage.clear();
    setUser(null);
    navigate("/login");
  };

  return (
    <nav>
      <div className="nav-container">
        
        <Link to="/" style={{ fontWeight: "bold", fontSize: "20px", color: "green" }}>
          FoodExpress 🍔
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/orders">Orders</Link>
        </div>

        <div>
          {user ? (
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <span>{user.name}</span>
              <button className="btn-danger" onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login">
              <button className="btn-primary">Login</button>
            </Link>
          )}
        </div>

      </div>
    </nav>
  );
}