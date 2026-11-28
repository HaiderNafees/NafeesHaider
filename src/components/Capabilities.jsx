import { capabilities } from '../data/portfolio';
import Reveal from './Reveal';

export default function Capabilities() {
  return (
    <section id="capabilities" className="section">
      <div className="shell">
        <div className="section-head">
          <div className="section-head__label">
            <span className="section-head__index">03</span>
            <span>Capabilities</span>
          </div>
          <span className="section-head__note">Verified in shipped work</span>
        </div>

        <Reveal>
          <h2
            className="display"
            style={{
              fontSize: 'clamp(2.1rem, 4.2vw, 3.5rem)',
              maxWidth: '24ch',
              margin: '0 0 clamp(28px, 4vw, 46px)',
              fontWeight: 500,
            }}
          >
            The tools I reach for, and{' '}
            <span className="serif-accent accent">why</span>.
          </h2>
        </Reveal>

        <div className="cap">
          {capabilities.map((group, index) => (
            <Reveal className="cap__row" key={group.title} delay={index}>
              <span className="cap__num">{group.index}</span>
              <h3 className="cap__title">{group.title}</h3>
              <p className="cap__list">{group.items}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
