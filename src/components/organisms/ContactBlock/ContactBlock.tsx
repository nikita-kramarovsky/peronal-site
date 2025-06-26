import { ContactForm } from "../../molecules/ContactForm";
import { HeadingWithUnderline } from "../../molecules/HeadingWithUnderline";
import { useTranslation } from 'react-i18next';
import "./ContactBlock.css";

export const ContactBlock = () => {
  const { t } = useTranslation();
  
  return (
    <section id='contact' className="contact">
      <div className="contact-content">
        <HeadingWithUnderline level="h2" className="heading">
          {t('contact.title')}
        </HeadingWithUnderline>
        <ContactForm />
      </div>
    </section>
  );
};
