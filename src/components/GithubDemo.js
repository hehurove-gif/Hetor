import { obtenerRepos } from '@/lib/github';
import { site } from '@/site.config';
import RepoList from '@/components/RepoList';

/* Componente de servidor: pide los repos a la API de GitHub (con caché) y los pinta. */
export default async function GithubDemo({ dict, lang }) {
  const g = dict.github;
  const { ok, repos } = await obtenerRepos();

  return (
    <div className="mt-14 border-t border-line pt-10" aria-labelledby="github-title">
      <h3 id="github-title" className="text-2xl">{g.title}</h3>
      <p className="mt-2 max-w-2xl text-muted">{g.text}</p>

      {!ok && <p role="status" className="mt-6 rounded-md border border-line bg-surface p-4 text-muted">{g.error}</p>}
      {ok && repos.length === 0 && <p className="mt-6 rounded-md border border-line bg-surface p-4 text-muted">{g.empty}</p>}

      {repos.length > 0 && <RepoList repos={repos} dict={dict} lang={lang} />}

      <a
        href={`https://github.com/${site.github}`}
        target="_blank"
        rel="noopener noreferrer"
        className="link mt-4 inline-flex min-h-11 items-center font-semibold"
      >
        {g.profile}
      </a>
    </div>
  );
}
