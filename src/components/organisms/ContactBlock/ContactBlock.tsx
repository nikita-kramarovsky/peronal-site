import { ContactForm } from "../../molecules/ContactForm";
import { HeadingWithUnderline } from "../../molecules/HeadingWithUnderline";
import "./ContactBlock.css";

export const ContactBlock = () => {
  return (
    <section id='contact' className="contact">
      <div className="contact-content">
        <HeadingWithUnderline level="h2" className="heading">
          Contact
        </HeadingWithUnderline>
        <ContactForm />
      </div>
    </section>
  );
};
