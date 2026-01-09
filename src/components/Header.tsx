import { Link } from "react-router-dom";
import "../styles/global.css";

function Header() {
  return (
    <header className="header">
      <h2 className="logo">Ryze AI</h2>
      <nav>
        <Link to="/features" className="nav-link">Features</Link>
        <Link to="/pricing" className="nav-link">Pricing</Link>
        <Link to="/pricing">
          <button className="button">Book a Demo</button>
        </Link>
      </nav>
    </header>
  );
}

export default Header;
