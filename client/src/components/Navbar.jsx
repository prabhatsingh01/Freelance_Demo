import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="nav">
      <Link to="/" className="logo">DevStudio</Link>
      <nav>
        <NavLink to="/" end>Work</NavLink>
        <NavLink to="/contact" className="btn small">Hire us</NavLink>
      </nav>
    </header>
  );
}
