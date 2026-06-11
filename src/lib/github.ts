type RepoStats = { stars: number; updated: string | null };

const cache = new Map<string, RepoStats>();

export async function getRepoStats(owner: string, repo: string): Promise<RepoStats> {
  const key = `${owner}/${repo}`;
  if (cache.has(key)) return cache.get(key)!;

  try {
    const res = await fetch(`https://api.github.com/repos/${key}`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) {
      const fallback = { stars: 0, updated: null };
      cache.set(key, fallback);
      return fallback;
    }
    const data: any = await res.json();
    const stats = { stars: data.stargazers_count ?? 0, updated: data.updated_at ?? null };
    cache.set(key, stats);
    return stats;
  } catch {
    const fallback = { stars: 0, updated: null };
    cache.set(key, fallback);
    return fallback;
  }
}

export function parseGithubUrl(url: string): { owner: string; repo: string } | null {
  const m = url.match(/github\.com\/([^/]+)\/([^/]+?)(?:\.git|\/|$)/);
  if (!m) return null;
  return { owner: m[1], repo: m[2] };
}
