import { education, experience } from '../data/portfolio';
import Reveal from './Reveal';
import { ArrowUpRight } from './Icons';

function Entry({ item }) {
  return (
    <div className="entry">
      <span className="entry__year">{item.year}</span>
      <div>
        <h3 className="entry__role">{item.role}</h3>
        <p className="entry__org">{item.org}</p>
        <p className="entry__desc">{item.description}</p>
        {item.link && (
          <a
            className="link-arrow entry__link"
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Verify <ArrowUpRight />
          </a>
        )}
      </div>
    </div>
  );
}

export default function Timeline() {
  return (
    <section id="timeline" className="section section--paper2">
      <div className="shell">
        <h2 className="sr-only">Experience and education</h2>
        <div className="section-head">
          <div className="section-head__label">
            <span className="section-head__index">04</span>
            <span>Experience & education</span>
          </div>
          <span className="section-head__note">A short, deliberate track record</span>
        </div>

        <div className="timeline">
          <Reveal className="timeline__col">
            <div className="timeline__subhead">
              <span>Experience</span>
              <span>2021 — Present</span>
            </div>
            {experience.map((item) => (
              <Entry key={item.role} item={item} />
            ))}
          </Reveal>

          <Reveal className="timeline__col timeline__col--right" delay={1}>
            <div className="timeline__subhead">
              <span>Education</span>
              <span>Qualification</span>
            </div>
            {education.map((item) => (
              <Entry key={item.role} item={item} />
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
