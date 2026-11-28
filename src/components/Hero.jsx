import { social } from '../data/portfolio';
import { ArrowDown, ArrowUpRight } from './Icons';

const META = [
  { label: 'Based in', value: 'Islamabad, Pakistan' },
  { label: 'Focus', value: 'Frontend · Web apps · AI' },
  { label: 'Open to', value: 'Freelance & full-time' },
];

export default function Hero() {
  return (
    <section id="top" className="hero shell">
      <div className="hero__top">
        <p className="eyebrow hero-anim" style={{ '--delay': '0.05s' }}>
          Portfolio — 2026
        </p>
        <p className="eyebrow hero__status hero-anim" style={{ '--delay': '0.1s' }}>
          <i aria-hidden="true" /> Islamabad, PK · UTC+5
        </p>
      </div>

      <h1 className="hero__name">
        <span className="hero__line" style={{ '--delay': '0.12s' }}>
          <span>Nafees</span>
        </span>
        <span className="hero__line hero__line--2" style={{ '--delay': '0.22s' }}>
          <span>Haider</span>
        </span>
      </h1>

      <div className="hero__body">
        <p
          className="hero__statement hero-anim"
          style={{ '--delay': '0.5s' }}
        >
          Building digital experiences through code, <em>creativity</em> and technology.
        </p>

        <div className="hero__side hero-anim" style={{ '--delay': '0.6s' }}>
          <p>
            I&rsquo;m a frontend developer working across React, TypeScript and
            WordPress — with a growing focus on AI, automation and software that
            earns its place.
          </p>
          <div className="hero__actions">
            <a className="btn" href="#work">
              View selected work
            </a>
            <a className="btn btn--ghost" href="#contact">
              Get in touch
            </a>
          </div>
          <div className="hero__links">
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
        </div>
      </div>

      <div className="hero__meta hero-anim" style={{ '--delay': '0.7s' }}>
        <dl className="hero__meta-inner">
          {META.map((item) => (
            <div className="hero__meta-item" key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
          <div className="hero__meta-item">
            <dt>Currently</dt>
            <dd>
              <a
                href="https://breakoff.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ borderBottom: '1px solid var(--line)' }}
              >
                Shipping BreakOff
              </a>
            </dd>
          </div>
        </dl>
        <a className="hero__scroll" href="#about" aria-label="Scroll to the about section">
          Scroll <ArrowDown />
        </a>
      </div>
    </section>
  );
}
