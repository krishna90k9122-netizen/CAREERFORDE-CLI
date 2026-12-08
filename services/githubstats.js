/**
 * Aggregate repository metrics and language distribution from GitHub repos.
 */
export function githubStats(repos = []) {
  const safeRepos = Array.isArray(repos) ? repos : [];
  const totalRepos = safeRepos.length;
  const totalStars = safeRepos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
  const totalForks = safeRepos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0);
  const originalRepos = safeRepos.filter((repo) => !repo.fork).length;
  const forkedRepos = totalRepos - originalRepos;

  const languages = {};
  safeRepos.forEach((repo) => {
    const lang = repo.language || "Unknown";
    languages[lang] = (languages[lang] || 0) + 1;
  });

  const topRepos = [...safeRepos]
    .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
    .slice(0, 5)
    .map((repo) => ({
      name: repo.name,
      stars: repo.stargazers_count || 0,
      forks: repo.forks_count || 0,
      language: repo.language || "Unknown",
      url: repo.html_url || ""
    }));

  return {
    totalRepos,
    totalStars,
    totalStats: totalStars,
    totalForks,
    originalRepos,
    forkedRepos,
    languages,
    topRepos
  };
}
