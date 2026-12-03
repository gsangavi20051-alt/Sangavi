import { useState } from 'react';
import { Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import Reveal from '../components/Reveal';
import { siteConfig } from '../data/portfolioData';
import './Contact.css';

export default function Contact({ onConfigurableClick }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [feedback, setFeedback] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (feedback) setFeedback(null);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.subject.trim() ||
      !formState.message.trim()
    ) {
      setFeedback({
        type: 'error',
        text: 'Please fill in your name, email, subject, and message before continuing.',
      });
      return;
    }

    const mailtoUrl = buildMailtoHref();
    window.location.href = mailtoUrl;
    setFeedback({
      type: 'info',
      text: `Opening your email client to compose a message to ${siteConfig.email}. If your mail client did not open, use "Copy Message Details" below.`,
    });
  };

  const handleCopyDetails = async () => {
    const formatted = `To: ${siteConfig.email}\nFrom: ${formState.name || '(Your Name)'} <${
      formState.email || '(Your Email)'
    }>\nSubject: ${formState.subject || '(Subject)'}\n\n${formState.message || '(Message)'}`;

    try {
      await navigator.clipboard.writeText(formatted);
      setFeedback({
        type: 'info',
        text: `Copied formatted message and ${siteConfig.email} to your clipboard.`,
      });
    } catch {
      setFeedback({
        type: 'info',
        text: `Please email directly at ${siteConfig.email}.`,
      });
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="mono-eyebrow">09 / Get In Touch</span>
            <h2 className="section-title">Let&apos;s Connect and Build Something Meaningful.</h2>
            <p className="section-subtitle">
              Open to internships, research collaborations, AI and data analytics projects, and software engineering opportunities.
            </p>
          </div>
        </Reveal>

        <div className="contact__grid">
          <Reveal delay={80}>
            <div className="contact__info-card">
              <div className="contact__info-row">
                <div className="contact__icon-box" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="contact__label">Email</p>
                  <p className="contact__value">
                    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                  </p>
                </div>
              </div>

              <div className="contact__info-row">
                <div className="contact__icon-box" aria-hidden="true">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="contact__label">Phone</p>
                  <p className="contact__value">
                    <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
                  </p>
                </div>
              </div>

              <div className="contact__info-row">
                <div className="contact__icon-box" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="contact__label">Location</p>
                  <p className="contact__value">{siteConfig.location}</p>
                </div>
              </div>

              <div className="contact__social-row">
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>

                {siteConfig.linkedinUrl ? (
                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <Linkedin size={16} />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                      onConfigurableClick(
                        'LinkedIn URL is a configurable placeholder in src/data/portfolioData.js.'
                      )
                    }
                  >
                    <Linkedin size={16} />
                    <span>LinkedIn (Configurable)</span>
                  </button>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="contact__form-card">
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__row">
                  <div className="contact__field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className="contact__input"
                      placeholder="Your full name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact__field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className="contact__input"
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    className="contact__input"
                    placeholder="Opportunity, collaboration, or inquiry"
                    value={formState.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="contact__textarea"
                    placeholder="Write your message here..."
                    value={formState.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact__form-actions">
                  <button type="submit" className="btn btn-primary">
                    <Send size={15} />
                    <span>Send Message</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCopyDetails}
                  >
                    <Copy size={15} />
                    <span>Copy Message Details</span>
                  </button>
                </div>

                <p className="contact__honest-note">
                  No third-party form backend is attached: submitting prepares a direct email draft to{' '}
                  <strong>{siteConfig.email}</strong> in your email app.
                </p>

                {feedback && (
                  <div
                    className={`contact__feedback ${
                      feedback.type === 'error' ? 'contact__feedback--error' : ''
                    }`}
                    role="status"
                  >
                    {feedback.text}
                  </div>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
