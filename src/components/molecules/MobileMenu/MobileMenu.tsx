import { useState } from 'react';
import { Link } from '../../atoms/Link';
import { useActiveSection } from '../../../hooks/useActiveSection';
import { useTranslation } from 'react-i18next';
import './MobileMenu.css';

type MobileMenuProps = {
  links: Array<{
    href: string;
    label: string;
    sectionId?: string;
  }>;
};

export const MobileMenu = ({ links }: MobileMenuProps) => {
  const { t } = useTranslation();
  const sectionIds = links
    .filter(link => link.sectionId)
    .map(link => link.sectionId!);
  
  const activeSection = useActiveSection(sectionIds);
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <div className="mobile-menu">
      <button 
        className={`mobile-menu-toggle ${isOpen ? 'open' : ''}`} 
        onClick={toggleMenu}
        aria-label={t('navigation.toggleMenu')}
      >
        <span className="mobile-menu-bar"></span>
        <span className="mobile-menu-bar"></span>
        <span className="mobile-menu-bar"></span>
      </button>
      
      <div className={`mobile-menu-panel ${isOpen ? 'open' : ''}`}>
        <ul className="mobile-menu-links">
          {links.map((link, index) => (
            <li key={index} className="mobile-menu-link-item">
              <Link 
                href={link.href} 
                className={`mobile-menu-link ${link.sectionId === activeSection ? 'active' : ''}`}
                onClick={closeMenu}
              >
                <span className="mobile-menu-link-text">
                  {link.label}
                  <div className={`mobile-menu-link-underline ${link.sectionId === activeSection ? 'active' : ''}`}></div>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      
      {isOpen && <div className="mobile-menu-backdrop" onClick={closeMenu}></div>}
    </div>
  );
};