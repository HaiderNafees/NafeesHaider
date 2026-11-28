import { useEffect, useState } from 'react';
import {
  githubFallback,
  preferredRepos,
  repoDescriptions,
  repoDisplayNames,
  social,
} from '../data/portfolio';
import Reveal from './Reveal';
import { ArrowUpRight } from './Icons';

const API = 'https://api.github.com';
const USER = 'HaiderNafees';
const CACHE_KEY = 'nh:github:v2';
const CACHE_TTL = 30 * 60 * 1000;

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || Date.now() - parsed.at > CACHE_TTL) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* storage can be unavailable — live data still renders */
  }
}

function formatUpdated(iso) {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
}

function curate(repos) {
  const byName = new Map(repos.map((repo) => [repo.name, repo]));
  const picked = preferredRepos.map((name) => byName.get(name)).filter(Boolean);
  const rest = repos
    .filter((repo) => !preferredRepos.includes(repo.name))
    .slice(0, Math.max(0, 6 - picked.length));
  return [...picked, ...rest].slice(0, 6);
}

function languageBreakdown(repos) {
  const counts = new Map();
  repos.forEach((repo) => {
    if (repo.language) counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
  });
  const total = [...counts.values()].reduce((sum, value) => sum + value, 0) || 1;
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count, width: (count / total) * 100 }));
}

async function fetchGitHub() {
  const headers = { Accept: 'application/vnd.github+json' };
  const [userRes, reposRes] = await Promise.all([
    fetch(`${API}/users/${USER}`, { headers }),
    fetch(`${API}/users/${USER}/repos?per_page=100&sort=pushed`, { headers }),
  ]);

  if (!userRes.ok || !reposRes.ok) throw new Error('GitHub request failed');

  const user = await userRes.json();
  const all = await reposRes.json();
  if (!Array.isArray(all)) throw new Error('Unexpected GitHub response');

  const publicRepos = all.filter((repo) => !repo.fork && !repo.archived);
  const repos = curate(publicRepos);
  const languages = languageBreakdown(publicRepos);

  return {
    avatar: githubFallback.avatar,
    repos,
    stats: {
      repos: user.public_repos,
      languages: languages.length,
      since: new Date(user.created_at).getFullYear(),
    },
    languages: languages.slice(0, 4),
  };
}

export default function GitHubSection() {
  const [state, setState] = useState({
    data: githubFallback,
    live: false,
    loading: true,
  });

  useEffect(() => {
    let cancelled = false;
    const cached = readCache();

    if (cached) {
      setState({ data: cached, live: true, loading: false });
      return undefined;
    }

    fetchGitHub()
      .then((data) => {
        if (cancelled) return;
        writeCache(data);
        setState({ data, live: true, loading: false });
      })
      .catch(() => {
        if (cancelled) return;
        setState({ data: githubFallback, live: false, loading: false });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const { data, live, loading } = state;
  const year = new Date().getFullYear();

  return (
    <section id="github" className="section section--paper2">
      <div className="shell">
        <div className="section-head">
          <div className="section-head__label">
            <span className="section-head__index">05</span>
            <span>GitHub</span>
          </div>
          <span className="section-head__note">Open source & recent activity</span>
        </div>

        <div className="gh__head">
          <Reveal className="gh__id">
            <img
              className="gh__avatar"
              src={data.avatar}
              alt="Nafees Haider's GitHub avatar"
              width="58"
              height="58"
              loading="lazy"
              decoding="async"
            />
            <div>
              <h2 className="gh__handle">@HaiderNafees</h2>
              <p className="gh__sub">
                {live ? 'Live GitHub data' : 'Public profile'} · Member since{' '}
                {data.stats.since}
              </p>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <a
              className="link-arrow"
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              All repositories <ArrowUpRight />
            </a>
          </Reveal>
        </div>

        <Reveal>
          <dl className="gh__stats">
            <div className="gh__stat">
              <dt>Public repositories</dt>
              <dd>{data.stats.repos}</dd>
            </div>
            <div className="gh__stat">
              <dt>Primary languages</dt>
              <dd>{data.stats.languages}</dd>
            </div>
            <div className="gh__stat">
              <dt>Years on GitHub</dt>
              <dd>{Math.max(1, year - data.stats.since)}</dd>
            </div>
          </dl>
        </Reveal>

        <div className="gh__grid">
          {data.repos.map((repo, index) => (
            <Reveal key={repo.name} delay={index % 2}>
              <a
                className="repo"
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="repo__top">
                  <span className="repo__name">
                    {repoDisplayNames[repo.name] || repo.name}
                  </span>
                  <ArrowUpRight size={12} />
                </span>
                <span className="repo__desc" style={{ display: 'block' }}>
                  {repo.description || repoDescriptions[repo.name] || 'Repository on GitHub.'}
                </span>
                <span className="repo__meta">
                  {repo.language && (
                    <span className="repo__lang">
                      <i aria-hidden="true" />
                      {repo.language}
                    </span>
                  )}
                  <span>Updated {formatUpdated(repo.pushed_at)}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        {data.languages && data.languages.length > 0 && (
          <Reveal className="gh__langs">
            <p className="gh__sub" style={{ margin: 0 }}>
              Primary languages across public repositories
            </p>
            <div className="gh__langbar" aria-hidden="true">
              {data.languages.map((language) => (
                <span key={language.name} style={{ width: `${language.width}%` }} />
              ))}
            </div>
            <div className="gh__legend">
              {data.languages.map((language) => (
                <span key={language.name}>
                  <i aria-hidden="true" />
                  {language.name} ({language.count})
                </span>
              ))}
            </div>
            <p className="gh__fallback-note">
              {loading
                ? 'Loading live GitHub data…'
                : live
                  ? 'Fetched from the public GitHub API and cached for 30 minutes.'
                  : 'Live GitHub data is unavailable right now — showing a verified snapshot.'}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
