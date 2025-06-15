import { Link } from '../../atoms/Link';
import { MobileMenu } from '../../molecules/MobileMenu';
import { useActiveSection } from '../../../hooks/useActiveSection';
import LogoTitle from './logo-title.svg?react';
import './Navbar.css';

// Define navigation links to use in both desktop and mobile
const navLinks = [
  { href: '/#about', label: 'About', sectionId: 'about' },
  { href: '/#skills', label: 'Skills', sectionId: 'skills' },
  { href: '/#projects', label: 'Projects', sectionId: 'projects' },
  { href: '/#contact', label: 'Contact', sectionId: 'contact' },
  { href: '/posts', label: 'Blog' }
];

// Extract section IDs for the active section hook
const sectionIds = navLinks
  .filter(link => link.sectionId)
  .map(link => link.sectionId!);

export const Navbar = () => {
  const activeSection = useActiveSection(sectionIds);
  
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link href="/" className="navbar-logo">
          <LogoTitle className="navbar-logo-svg" />
        </Link>
      </div>
      <div className="navbar-right">
        {/* Desktop navigation */}
        <ul className="navbar-links">
          {navLinks.map((link, index) => (
            <li key={index} className="navbar-link-item">
              <Link 
                href={link.href} 
                className={`navbar-link ${link.sectionId === activeSection ? 'active' : ''}`}
              >
                {link.label}
                <div className={`navbar-link-underline ${link.sectionId === activeSection ? 'active' : ''}`}></div>
              </Link>
            </li>
          ))}
        </ul>
        
        {/* Mobile navigation */}
        <MobileMenu links={navLinks} />
      </div>
    </nav>
  );
};
