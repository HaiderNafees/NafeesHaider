import Reveal from './Reveal';
import { ArrowUpRight } from './Icons';

const FACTS = [
  { label: 'Based in', value: 'Islamabad, Pakistan' },
  { label: 'Education', value: 'Associate Engineer, CIT' },
  { label: 'Focus', value: 'Frontend & web applications' },
  { label: 'Currently', value: 'AI, automation & tooling' },
  { label: 'Open to', value: 'Freelance & full-time' },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="shell">
        <div className="section-head">
          <div className="section-head__label">
            <span className="section-head__index">01</span>
            <span>About</span>
          </div>
          <span className="section-head__note">Profile / Islamabad, PK</span>
        </div>

        <Reveal>
          <h2 className="about__statement">
            I build interfaces that are calm, fast and made to{' '}
            <span className="serif-accent accent">last</span>.
          </h2>
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__copy" delay={0}>
            <p>
              I&rsquo;m <strong>Nafees Haider</strong>, a frontend developer from
              Islamabad. My route into this work started with computer information
              technology, then WordPress themes and client websites — and it has kept
              moving toward the place where design and engineering meet.
            </p>
            <p>
              Most of my work now sits in React and TypeScript: interfaces with a clear
              hierarchy, motion that explains rather than decorates, and code that stays
              readable after launch. I&rsquo;ve built storefronts, language-learning tools,
              a calculus practice platform and small utilities that remove a repetitive
              task.
            </p>
            <p>
              More recently I&rsquo;ve been spending time on Python automation and
              AI-assisted tooling — including a trading-signal bot that reads market
              structure and sends alerts to Telegram. I like problems where a small,
              well-made tool saves someone real time.
            </p>
          </Reveal>

          <Reveal className="about__facts" delay={1}>
            <dl style={{ margin: 0 }}>
              {FACTS.map((fact) => (
                <div className="fact" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <a
              className="cert"
              href="https://www.freecodecamp.org/certification/haidernafees07/responsive-web-design"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="cert__mark" aria-hidden="true">
                ✓
              </span>
              <span className="cert__body">
                <strong>Responsive Web Design</strong>
                <span>freeCodeCamp · Verified</span>
              </span>
              <ArrowUpRight size={13} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
