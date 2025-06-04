import { Link } from '../../atoms/Link';
import { Heading } from '../../atoms/Heading';
import { Text } from '../../atoms/Text';
import './Footer.css';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <Heading level="h3" className="footer-name">Nikita Kramarovsky</Heading>
          <Text size="small" className="footer-title">An Engineering Leader building high-impact Web and Mobile products</Text>
        </div>
        <div className="footer-right">
          <Link href="https://www.linkedin.com/in/your-linkedin" target="_blank" className="footer-social-link">
            LinkedIn
          </Link>
          <Link href="https://github.com/your-github" target="_blank" className="footer-social-link">
            GitHub
          </Link>
          <Link href="mailto:your-email@example.com" className="footer-social-link">
            Email
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <Text size="small" className="footer-copyright">
          © {currentYear} Nikita Kramarovsky. All rights reserved.
        </Text>
      </div>
    </footer>
  );
};
