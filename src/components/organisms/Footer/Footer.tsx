import { Link } from '../../atoms/Link';
import { Heading } from '../../atoms/Heading';
import { Text } from '../../atoms/Text';
import { useTranslation } from 'react-i18next';
import './Footer.css';

export const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <Heading level="h3" className="footer-name">{t('footer.name')}</Heading>
          <Text size="small" className="footer-title">{t('footer.description')}</Text>
        </div>
        <div className="footer-right">
          <Link href="http://linkedin.com/in/nikitakramarovsky" target="_blank" className="footer-social-link">
            {t('footer.links.linkedin')}
          </Link>
          <Link href="https://github.com/nikita-kramarovsky" target="_blank" className="footer-social-link">
            {t('footer.links.github')}
          </Link>
          <Link href="mailto:nkramarovsky@gmail.com" className="footer-social-link">
            {t('footer.links.email')}
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <Text size="small" className="footer-copyright">
          {t('footer.copyright', { year: currentYear })}
        </Text>
      </div>
    </footer>
  );
};
