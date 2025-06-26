import { useState } from 'react';
import { Button } from '../../atoms/Button';
import { useTranslation } from 'react-i18next';
import './ContactForm.css';

export const ContactForm = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form__field">
        <label htmlFor="name" className="contact-form__label">
          {t('contact.form.name')}
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          className="contact-form__input"
          required
        />
      </div>

      <div className="contact-form__field">
        <label htmlFor="email" className="contact-form__label">
          {t('contact.form.email')}
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          className="contact-form__input"
          required
        />
      </div>

      <div className="contact-form__field">
        <label htmlFor="message" className="contact-form__label">
          {t('contact.form.message')}
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          className="contact-form__textarea"
          rows={6}
          required
        />
      </div>

      <Button type="submit" className="contact-form__submit">
        {t('contact.form.sendMessage')}
      </Button>
    </form>
  );
};