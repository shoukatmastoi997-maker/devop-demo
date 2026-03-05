import { Link, NavLink } from 'react-router-dom';

function Navbar({ currentUser, onLogout }) {
  return (
    <header className="top-nav">
      <div className="nav-inner">
        <Link className="brand" to="/">
          DevOps Portfolio
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/blog">Blog</NavLink>
          {currentUser ? <NavLink to="/dashboard">Dashboard</NavLink> : null}
        </nav>

        <div className="auth-actions">
          {currentUser ? (
            <>
              <span className="badge">{currentUser.name}</span>
              <button type="button" onClick={onLogout} className="btn btn-ghost">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-ghost" to="/login">
                Login
              </Link>
              <Link className="btn" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
