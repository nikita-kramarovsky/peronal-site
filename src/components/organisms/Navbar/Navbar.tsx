import { Link } from '../../atoms/Link';
import './Navbar.css';

export const Navbar = () => (
  <nav className="navbar">
    <div className="navbar-left">
      <Link href="/" className="navbar-logo">
        It's Compilicated
      </Link>
    </div>
    <div className="navbar-right">
      <ul className="navbar-links">
        <li className="navbar-link-item">
          <Link href="/#about" className="navbar-link">
            About
          </Link>
        </li>
        <li className="navbar-link-item">
          <Link href="/#projects" className="navbar-link">
            Projects
          </Link>
        </li>
        <li className="navbar-link-item">
          <Link href="/#contact" className="navbar-link">
            Contact
          </Link>
        </li>
        <li className="navbar-link-item">
          <Link href="/blog" className="navbar-link">
            Blog
          </Link>
        </li>
      </ul>
    </div>
  </nav>
);
