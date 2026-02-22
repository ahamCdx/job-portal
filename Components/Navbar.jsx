import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">JobPortal</h2>

      <div className="nav-links">
        <NavLink to="/" end className="nav-link">
          Jobs
        </NavLink>

        <NavLink to="/saved" className="nav-link">
          Saved
        </NavLink>

        <NavLink to="/applied" className="nav-link">
          Applied
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
