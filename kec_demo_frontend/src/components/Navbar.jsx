import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand fw-bold " to="/">
        A to Z
      </Link>
      <div className="ms-auto d-flex align-items-center gap-3">
        <Link className="nav-link text-light" to="/">
          Products
        </Link>

        {user ? (
          <>
            <Link className="nav-link text-light" to="/cart">
              Cart
            </Link>
            {user?.isAdmin && (
              <Link className="nav-link text-warning" to="/admin">
                Admin Panel
              </Link>
            )}
            <span className="text-secondary small">Hi, {user?.name}</span>
            <button
              className="btn btn-outline-light btn-sm"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="btn-sm btn btn-outline-danger" to="/login">
              Login
            </Link>
            <Link className="btn-sm btn btn-outline-success" to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}