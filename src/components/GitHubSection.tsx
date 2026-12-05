import React, { useEffect, useState, useCallback } from 'react';
import { Github, Star, GitFork, ExternalLink, RefreshCw } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Reveal, RevealCard } from './Reveal';

interface GitHubProfile {
  avatar_url: string;
  name: string | null;
  login: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

export const GitHubSection: React.FC = () => {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchGitHubData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [profileRes, reposRes] = await Promise.all([
        fetch('https://api.github.com/users/Kiruthikeyan-S'),
        fetch('https://api.github.com/users/Kiruthikeyan-S/repos?sort=updated&per_page=6'),
      ]);

      if (!profileRes.ok && !reposRes.ok) {
        throw new Error('Unable to load live GitHub data right now.');
      }

      if (profileRes.ok) {
        setProfile(await profileRes.json());
      }

      if (reposRes.ok) {
        const reposData = await reposRes.json();
        setRepos(Array.isArray(reposData) ? reposData : []);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'GitHub API unavailable.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGitHubData();
  }, [fetchGitHubData]);

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="py-20 border-t-2 text-left"
      style={{ borderColor: 'var(--border)' }}
    >
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span
            className="font-mono-code text-xs font-medium uppercase"
            style={{ color: 'var(--secondary)' }}
          >
            05 / OPEN SOURCE
          </span>
          <h2 id="github-heading" className="font-display font-bold text-4xl mt-2">
            Live GitHub Ecosystem
          </h2>
        </div>

        <a
          href={PERSONAL_INFO.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 font-mono-code text-xs font-semibold transition-transform hover:-translate-y-0.5 self-start sm:self-auto"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <Github className="w-4 h-4" aria-hidden="true" />
          <span>@{profile?.login || 'Kiruthikeyan-S'} ({profile?.public_repos ?? 35} Repos)</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
      </Reveal>

      {error && (
        <div
          className="card-3d rounded-2xl p-5 mb-8 flex flex-wrap items-center justify-between gap-4"
          role="status"
        >
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {error}
          </p>
          <button
            type="button"
            onClick={fetchGitHubData}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card-3d rounded-2xl p-6 h-40 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {repos.map((repo, idx) => (
            <RevealCard key={repo.id} delay={(idx % 3) * 0.07} className="h-full">
              <article
                className="card-3d rounded-2xl p-6 flex flex-col justify-between gap-4 h-full"
              >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display font-bold text-lg break-words">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {repo.name}
                    </a>
                  </h3>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${repo.name} on GitHub`}
                    className="p-1.5 rounded-lg border shrink-0"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
                <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--text-muted)' }}>
                  {repo.description || 'Public GitHub repository by Kiruthikeyan S.'}
                </p>
              </div>

              <div
                className="flex items-center justify-between text-xs font-mono-code pt-3 border-t-2"
                style={{ borderColor: 'var(--border)' }}
              >
                <span className="font-semibold" style={{ color: 'var(--primary)' }}>
                  {repo.language || 'Repository'}
                </span>
                <div className="flex items-center gap-3" style={{ color: 'var(--text-muted)' }}>
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3.5 h-3.5" aria-hidden="true" />
                    {repo.stargazers_count ?? 0}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5" aria-hidden="true" />
                    {repo.forks_count ?? 0}
                  </span>
                </div>
              </div>
              </article>
            </RevealCard>
          ))}
        </div>
      )}
    </section>
  );
};
