import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Linkedin, Instagram, Send, CheckCircle2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { portfolioData } from '../portfolioData';

const Contact = () => {
  const { email, linkedin, location, emailjsServiceId, emailjsTemplateId, emailjsPublicKey } = portfolioData.contact;
  const { instagram } = portfolioData.socialLinks;
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const canSend = Boolean(emailjsServiceId && emailjsTemplateId && emailjsPublicKey);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!canSend || isSubmitting) return;
    setSendFailed(false);
    setIsSubmitting(true);
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject || 'Portfolio Inquiry',
      message: formData.message,
      to_email: email
    };

    emailjs.send(emailjsServiceId, emailjsTemplateId, templateParams, emailjsPublicKey)
      .then((res) => {
        console.log('EmailJS Success:', res.status, res.text);
        setIsSuccess(true);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      })
      .catch(() => setSendFailed(true))
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section id="contact">
      <motion.div 
        className="section-title-container"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '48px 0px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-subtitle">GET IN TOUCH</span>
        <h2 tabIndex={-1}>CONTACT ME</h2>
      </motion.div>

      <div className="contact-grid">
        <motion.div 
          className="contact-info"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '48px 0px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <h3 className="contact-info-title">Let's Connect</h3>
            <p className="contact-info-text">
              I’m interested in Java, Spring Boot and full-stack development. Get in touch about internships, projects or a technical question.
            </p>
          </div>

          <div className="contact-details-list">
            <div className="contact-detail-item">
              <div className="contact-detail-icon-wrapper">
                <Mail size={18} />
              </div>
              <div className="contact-detail-content">
                <span className="contact-detail-label">Email</span>
                <a href={`mailto:${email}`} className="contact-detail-value" style={{ textDecoration: 'none', color: 'inherit' }}>
                  {email}
                </a>
              </div>
            </div>

            {linkedin && (
              <div className="contact-detail-item">
                <div className="contact-detail-icon-wrapper">
                  <Linkedin size={18} />
                </div>
                <div className="contact-detail-content">
                  <span className="contact-detail-label">LinkedIn</span>
                  <a href={linkedin} target="_blank" rel="noopener noreferrer" className="contact-detail-value" style={{ textDecoration: 'none', color: 'inherit' }}>
                    View Profile
                  </a>
                </div>
              </div>
            )}

            {instagram && (
              <div className="contact-detail-item">
                <div className="contact-detail-icon-wrapper">
                  <Instagram size={18} />
                </div>
                <div className="contact-detail-content">
                  <span className="contact-detail-label">Instagram</span>
                  <a href={instagram} target="_blank" rel="noopener noreferrer" className="contact-detail-value" style={{ textDecoration: 'none', color: 'inherit' }}>
                    _vishal76_
                  </a>
                </div>
              </div>
            )}

            <div className="contact-detail-item">
              <div className="contact-detail-icon-wrapper">
                <MapPin size={18} />
              </div>
              <div className="contact-detail-content">
                <span className="contact-detail-label">Location</span>
                <span className="contact-detail-value">{location}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form Container */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '48px 0px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {!canSend ? (
            <div className="contact-form">
              <h3>Email me directly</h3>
              <p>Tell me about the role or project and how I can help.</p>
              <a href={'mailto:' + email}>{email}</a>
            </div>
          ) : isSuccess ? (
            <motion.div 
              className="contact-form form-success-state"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="form-success-icon-wrapper">
                <CheckCircle2 size={36} />
              </div>
              <h3 role="status" className="form-success-title" style={{ color: '#ef4444' }}>Message Sent!</h3>
              <p className="form-success-text" style={{ color: 'var(--text-main)' }}>
                Thank you for reaching out. Your message has been sent successfully. I'll get back to you as soon as possible.
              </p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsSuccess(false)} 
                className="btn btn-secondary" 
                style={{ marginTop: '1rem' }}
              >
                Send Another Message
              </motion.button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Your Name"
                    style={errors.name ? { borderColor: '#ef4444' } : {}}
                  />
                  {errors.name && <span id="name-error" role="alert" style={{ color: '#ef4444', fontSize: '0.8rem' }}>{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="your.email@example.com"
                    style={errors.email ? { borderColor: '#ef4444' } : {}}
                  />
                  {errors.email && <span id="email-error" role="alert" style={{ color: '#ef4444', fontSize: '0.8rem' }}>{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="What is this regarding?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-input form-textarea"
                  placeholder="Your Message..."
                  style={errors.message ? { borderColor: '#ef4444' } : {}}
                ></textarea>
                {errors.message && <span id="message-error" role="alert" style={{ color: '#ef4444', fontSize: '0.8rem' }}>{errors.message}</span>}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary form-submit-btn"
              >
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </motion.button>
              {sendFailed && (
                <p role="alert">
                  Your message couldn’t be sent. Please try again or email <a href={'mailto:' + email}>{email}</a>.
                </p>
              )}
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
