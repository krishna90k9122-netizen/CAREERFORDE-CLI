import axios from "axios";
import { githubStats } from "./githubstats.js";

function buildHeaders() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "CareerForge-CLI"
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

/**
 * Fetch public GitHub user profile by username. Returns null if user does not exist.
 */
export async function fetchGitHubProfile(username) {
  try {
    const response = await axios.get(
      `https://api.github.com/users/${encodeURIComponent(username)}`,
      { headers: buildHeaders(), timeout: 10000 }
    );
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      return null;
    }
    if (error.response?.status === 403) {
      throw new Error("GitHub API rate limit reached. Add GITHUB_TOKEN in .env to increase limits.");
    }
    throw new Error("Failed to fetch GitHub profile.");
  }
}

/**
 * Fetch up to 100 recently updated public repositories for a GitHub user.
 */
export async function fetchRepositories(username) {
  try {
    const response = await axios.get(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
      { headers: buildHeaders(), timeout: 10000 }
    );
    return Array.isArray(response.data) ? response.data : [];
  } catch {
    return [];
  }
}

/**
 * Evaluate a GitHub profile and its repositories on a 0-100 scale.
 */
export function analyzeGitHub(profile, repos = []) {
  const stats = githubStats(repos);
  let score = 0;
  const strengths = [];
  const improvements = [];

  const publicRepos = profile?.public_repos ?? stats.totalRepos;
  const followers = profile?.followers ?? 0;

  if (publicRepos >= 15) {
    score += 25;
    strengths.push(`Strong repository portfolio (${publicRepos} public repos).`);
  } else if (publicRepos >= 6) {
    score += 16;
    strengths.push(`Solid starter portfolio (${publicRepos} public repos).`);
    improvements.push("Build and publish a few more polished projects (aim for 15+ repos).");
  } else {
    score += Math.min(10, publicRepos * 2);
    improvements.push("Create more original public repositories with clear READMEs.");
  }

  if (stats.totalRepos > 0) {
    const originalRatio = stats.originalRepos / stats.totalRepos;
    if (originalRatio >= 0.6) {
      score += 15;
      strengths.push(`High originality (${stats.originalRepos}/${stats.totalRepos} original repos).`);
    } else {
      score += 7;
      improvements.push("Focus on original projects rather than mostly forked repositories.");
    }
  } else {
    improvements.push("Push at least 3-5 original projects to showcase your coding skills.");
  }

  if (stats.totalStars >= 20) {
    score += 20;
    strengths.push(`Great community traction (${stats.totalStars} total stars).`);
  } else if (stats.totalStars >= 5) {
    score += 12;
    strengths.push(`Repositories are earning stars (${stats.totalStars} stars).`);
    improvements.push("Add demos, GIFs, and docs to repos to attract more stars.");
  } else {
    score += Math.min(6, stats.totalStars * 2);
    improvements.push("Write detailed READMEs and share projects on LinkedIn to earn stars.");
  }

  const profileChecks = [
    Boolean(profile?.bio && profile.bio.trim()),
    Boolean(profile?.blog && profile.blog.trim()),
    Boolean(profile?.location && profile.location.trim()),
    Boolean(profile?.name && profile.name.trim())
  ];
  const completenessCount = profileChecks.filter(Boolean).length;
  score += completenessCount * 5;
  if (completenessCount >= 3) {
    strengths.push("Well-completed GitHub profile details (bio/name/location/website).");
  } else {
    improvements.push("Complete your GitHub bio, portfolio/LinkedIn link, and location.");
  }

  if (followers >= 25) {
    score += 10;
    strengths.push(`Strong developer network (${followers} followers).`);
  } else if (followers >= 5) {
    score += 6;
  } else {
    score += 2;
    improvements.push("Contribute to open source and engage with developers to grow followers.");
  }

  const realLanguages = Object.keys(stats.languages).filter((lang) => lang !== "Unknown");
  if (realLanguages.length >= 3) {
    score += 10;
    strengths.push(`Versatile tech stack across ${realLanguages.length} languages.`);
  } else if (realLanguages.length >= 1) {
    score += 5;
    improvements.push("Showcase projects across 2-3 complementary languages/frameworks.");
  } else {
    improvements.push("Ensure repositories contain clean source code so GitHub detects languages.");
  }

  const topLanguages = Object.entries(stats.languages)
    .filter(([lang]) => lang !== "Unknown")
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([language, count]) => ({ language, count }));

  return {
    score: Math.min(100, score),
    strengths,
    improvements,
    stats,
    topLanguages
  };
}
