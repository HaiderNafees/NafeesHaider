import { social } from '../data/portfolio';
import { ArrowUp } from './Icons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="shell">
        <p className="footer__wordmark" aria-hidden="true">
          Nafees Haider
        </p>

        <div className="footer__row">
          <p className="footer__meta" style={{ margin: 0 }}>
            <span>Designed and developed with care.</span>
            <span>© {year} Nafees Haider</span>
            <span>Islamabad, PK</span>
          </p>

          <div className="footer__socials">
            <a href={social.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${social.email}`}>Email</a>
            <a href="#top" aria-label="Back to top">
              Top <ArrowUp size={10} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
