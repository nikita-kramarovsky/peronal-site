import { useState } from 'react';
import { Button } from '../../atoms/Button';
import { Text } from '../../atoms/Text';
import { Heading } from '../../atoms/Heading';
import { useTranslation } from 'react-i18next';
import './ContactForm.css';

export const ContactForm = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'contact',
          ...formData
        }).toString()
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Form submission failed');
      }
    } catch {
      setError('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="contact-form contact-form--success">
        <Heading level="h3">Thank you!</Heading>
        <Text>Your message has been sent successfully. I'll get back to you soon!</Text>
        <Button onClick={() => setIsSubmitted(false)}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form 
      className="contact-form" 
      onSubmit={handleSubmit}
      name="contact"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
    >
      {/* Hidden field for Netlify */}
      <input type="hidden" name="form-name" value="contact" />
      
      {/* Honeypot field for spam protection */}
      <p hidden>
        <label>
          Don't fill this out if you're human: <input name="bot-field" />
        </label>
      </p>

      {error && (
        <div className="contact-form__error">
          <Text className="contact-form__error-text">{error}</Text>
        </div>
      )}

      <div className="contact-form__field">
        <Text className="contact-form__label" size="small">
          {t('contact.form.name')}
        </Text>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          className="contact-form__input"
          required
          disabled={isSubmitting}
        />
      </div>

      <div className="contact-form__field">
        <Text className="contact-form__label" size="small">
          {t('contact.form.email')}
        </Text>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          className="contact-form__input"
          required
          disabled={isSubmitting}
        />
      </div>

      <div className="contact-form__field">
        <Text className="contact-form__label" size="small">
          {t('contact.form.message')}
        </Text>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          className="contact-form__textarea"
          rows={6}
          required
          disabled={isSubmitting}
        />
      </div>

      <Button type="submit" className="contact-form__submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : t('contact.form.sendMessage')}
      </Button>
    </form>
  );
};