import { useEffect, useState } from 'react';
import { social } from '../data/portfolio';
import { ArrowUpRight } from './Icons';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const goHome = (event) => {
    event.preventDefault();
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="header__inner">
          <a href="#top" className="brand" onClick={goHome} aria-label="Nafees Haider — back to top">
            Nafees Haider<span className="brand__dot">.</span>
          </a>

          <nav className="nav" aria-label="Primary">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav__link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <ThemeToggle />
            <a
              className="header__cta"
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <button
              type="button"
              className={`burger${open ? ' is-open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu${open ? ' is-open' : ''}`}
        aria-hidden={!open}
      >
        {LINKS.map((link, index) => (
          <a
            key={link.href}
            className="mobile-menu__link"
            href={link.href}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
          >
            <small>{String(index + 1).padStart(2, '0')}</small>
            {link.label}
          </a>
        ))}
        <div className="mobile-menu__foot">
          <a href={`mailto:${social.email}`}>{social.email}</a>
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            github.com/HaiderNafees <ArrowUpRight />
          </a>
        </div>
      </div>
    </>
  );
}
