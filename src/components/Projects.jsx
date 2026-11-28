import { archiveProjects, featuredProjects } from '../data/portfolio';
import Reveal from './Reveal';
import { ArrowUpRight } from './Icons';

function Media({ project }) {
  if (project.image) {
    return (
      <a
        className="project__media"
        href={project.live || project.repo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} — ${project.live ? 'open live site' : 'open repository'}`}
      >
        <img
          className="project__img"
          src={project.image}
          alt={project.alt}
          width={project.width}
          height={project.height}
          loading="lazy"
          decoding="async"
        />
        <span className="project__view">
          {project.live ? 'View live site' : 'View repository'} <ArrowUpRight size={11} />
        </span>
      </a>
    );
  }

  return (
    <div
      className="system"
      role="img"
      aria-label={`${project.title} system overview: ${project.system.rows
        .map((row) => `${row.key} — ${row.value}`)
        .join('; ')}`}
    >
      <div className="system__head">
        <span>{project.system.title}</span>
        <span>{project.year}</span>
      </div>

      <div className="system__rows" aria-hidden="true">
        {project.system.rows.map((row, index) => (
          <div className="system__row" key={row.key}>
            <span className="n">{String(index + 1).padStart(2, '0')}</span>
            <span className="k">{row.key}</span>
            <span className="v">{row.value}</span>
          </div>
        ))}
      </div>

      <div className="system__foot">
        <span>
          <i className="dot" />
          {project.system.badge}
        </span>
        <span>{project.system.note}</span>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section section--ink">
      <div className="shell">
        <div className="section-head">
          <div className="section-head__label">
            <span className="section-head__index">02</span>
            <span>Selected work</span>
          </div>
          <span className="section-head__note">Five projects / 2024—2026</span>
        </div>

        <div className="work__intro">
          <Reveal>
            <h2>
              Selected work, built{' '}
              <span className="serif-accent" style={{ fontWeight: 400 }}>
                end to end
              </span>
              .
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p>
              Screenshots are taken from the live deployments. Work that lives only in
              a repository is labelled as such — no mockups pretending to be products.
            </p>
          </Reveal>
        </div>

        {featuredProjects.map((project, index) => (
          <Reveal
            key={project.title}
            as="article"
            className={`project${index % 2 === 1 ? ' project--flip' : ''}`}
            aria-labelledby={`project-${project.index}`}
          >
            <Media project={project} />

            <div className="project__info">
              <div className="project__kicker">
                <span>{project.index}</span>
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>

              <h3 className="project__title" id={`project-${project.index}`}>
                <a
                  href={project.live || project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.title}
                </a>
              </h3>

              <p className="project__desc">{project.description}</p>

              <dl className="project__meta">
                <div>
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>{project.stack}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>{project.year}</dd>
                </div>
              </dl>

              <div className="project__links">
                {project.live && (
                  <a
                    className="link-arrow"
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live site <ArrowUpRight />
                  </a>
                )}
                <a
                  className="link-arrow"
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source <ArrowUpRight />
                </a>
              </div>
            </div>
          </Reveal>
        ))}

        <div className="archive">
          <div className="archive__head">
            <h3>Archive</h3>
            <span>Earlier &amp; smaller projects</span>
          </div>

          {archiveProjects.map((project) => (
            <a
              key={project.name}
              className="archive__row"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="archive__year">{project.year}</span>
              <span className="archive__name">{project.name}</span>
              <span className="archive__cat">{project.category}</span>
              <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
