import { useState } from 'react';
import { social } from '../data/portfolio';
import Reveal from './Reveal';
import { ArrowUpRight } from './Icons';

const ENDPOINT = 'https://formspree.io/f/mgvaklqo';
const EMPTY = { name: '', email: '', message: '' };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'A little more detail, please — at least 10 characters.';
  }
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus({ type: 'err', message: 'Please check the highlighted fields.' });
      return;
    }

    setSending(true);
    setStatus(null);

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          _replyto: values.email.trim(),
          _subject: `Portfolio enquiry from ${values.name.trim()}`,
        }),
      });

      if (!response.ok) throw new Error('Send failed');

      setValues(EMPTY);
      setErrors({});
      setStatus({
        type: 'ok',
        message: 'Message sent. Thank you — I’ll reply to your email.',
      });
    } catch {
      setStatus({
        type: 'err',
        message: 'That didn’t send. Please try again, or email me directly.',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section section--ink">
      <div className="shell">
        <div className="section-head">
          <div className="section-head__label">
            <span className="section-head__index">06</span>
            <span>Contact</span>
          </div>
          <span className="section-head__note">Open to freelance & full-time</span>
        </div>

        <div className="contact__grid">
          <Reveal className="contact__left">
            <h2 className="contact__heading">
              Let&rsquo;s build something{' '}
              <span className="serif-accent" style={{ fontStyle: 'italic' }}>
                worth using
              </span>
              .
            </h2>
            <p className="contact__lead">
              Have a site that needs building, an interface that needs fixing, or an
              idea that needs a first version? Tell me what you&rsquo;re working on.
            </p>

            <a className="contact__mail" href={`mailto:${social.email}`}>
              {social.email}
            </a>

            <div className="contact__links">
              <a
                className="link-arrow"
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ArrowUpRight />
              </a>
              <a
                className="link-arrow"
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight />
              </a>
            </div>
          </Reveal>

          <Reveal className="contact__right" delay={1}>
            <form onSubmit={onSubmit} noValidate>
              <div className="form__row">
                <div className={`field${errors.name ? ' has-error' : ''}`}>
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={update}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    required
                  />
                  {errors.name && (
                    <p className="field__error" id="contact-name-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className={`field${errors.email ? ' has-error' : ''}`}>
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={update}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    required
                  />
                  {errors.email && (
                    <p className="field__error" id="contact-email-error">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className={`field${errors.message ? ' has-error' : ''}`}>
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="A little about the project, timeline and budget…"
                  value={values.message}
                  onChange={update}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  required
                />
                {errors.message && (
                  <p className="field__error" id="contact-message-error">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="form__foot">
                <button type="submit" className="btn btn--light" disabled={sending}>
                  {sending ? 'Sending…' : 'Send message'}
                </button>
                <span className="form__note">Straight to my inbox · no newsletter</span>
              </div>

              <div
                className={`form__status${status ? ` form__status--${status.type}` : ''}`}
                role="status"
                aria-live="polite"
              >
                {status ? status.message : ''}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
