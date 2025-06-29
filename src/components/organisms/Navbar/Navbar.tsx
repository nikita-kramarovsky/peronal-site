import { Link } from '../../atoms/Link';
import { MobileMenu } from '../../molecules/MobileMenu';
import LogoTitle from './logo-title.svg?react';
import { useTranslation } from 'react-i18next';
import './Navbar.css';

export const Navbar = () => {
  const { t } = useTranslation();
  
  // Define navigation links to use in both desktop and mobile
  const navLinks = [
    { href: '/#about', label: t('navigation.about'), sectionId: 'about' },
    { href: '/#skills', label: t('navigation.skills'), sectionId: 'skills' },
    { href: '/#projects', label: t('navigation.projects'), sectionId: 'projects' },
    { href: '/#contact', label: t('navigation.contact'), sectionId: 'contact' },
    { href: '/posts', label: t('navigation.blog') }
  ];
  
  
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
                className="navbar-link"
              >
                {link.label}
                <div className="navbar-link-underline"></div>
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
