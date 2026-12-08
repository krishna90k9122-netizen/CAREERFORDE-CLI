import inquirer from "inquirer";
import chalk from "chalk";
import ora from "ora";

import {
  analyzeGitHub,
  fetchGitHubProfile,
  fetchRepositories
} from "../services/githubClient.js";
import { getUser, updateUser } from "../services/userService.js";
import { printBullets, printHeader, progressBar } from "../utils/ui.js";

export default async function github(usernameArg) {
  printHeader("🐙 GitHub Portfolio Audit");

  const existing = getUser() || {};
  let targetUsername = typeof usernameArg === "string" ? usernameArg.trim() : "";

  if (!targetUsername) {
    const answer = await inquirer.prompt([
      {
        type: "input",
        name: "username",
        message: "Enter GitHub Username:",
        default: existing.github?.username || undefined,
        validate: (input) => input.trim() !== "" || "Username cannot be empty."
      }
    ]);
    targetUsername = answer.username.trim();
  }

  const spinner = ora(`Fetching GitHub profile & repositories for @${targetUsername}...`).start();

  try {
    const profile = await fetchGitHubProfile(targetUsername);
    if (!profile) {
      spinner.fail(`GitHub user "@${targetUsername}" not found.`);
      return;
    }

    const repos = await fetchRepositories(targetUsername);
    const analysis = analyzeGitHub(profile, repos);
    const { stats } = analysis;

    updateUser({
      github: {
        username: profile.login,
        name: profile.name || profile.login,
        bio: profile.bio || null,
        followers: profile.followers,
        following: profile.following,
        repositories: profile.public_repos,
        profileUrl: profile.html_url,
        score: analysis.score,
        topLanguages: analysis.topLanguages,
        stats: {
          totalRepos: stats.totalRepos,
          totalStars: stats.totalStars,
          totalForks: stats.totalForks,
          originalRepos: stats.originalRepos
        },
        syncedAt: new Date().toISOString()
      }
    });

    spinner.succeed(`GitHub connected & audited (@${profile.login})!\n`);

    console.log(`👤 Name          : ${profile.name || profile.login}`);
    console.log(`🆔 Username      : @${profile.login}`);
    console.log(`👥 Followers     : ${profile.followers}  |  ➡️ Following: ${profile.following}`);
    console.log(`📦 Public Repos  : ${profile.public_repos} (${stats.originalRepos} original, ${stats.forkedRepos} forked)`);
    console.log(`⭐ Total Stars   : ${stats.totalStars}  |  🍴 Total Forks: ${stats.totalForks}`);
    console.log(`🌍 Profile URL   : ${profile.html_url}`);

    printHeader("📊 GitHub Engineering Score");
    console.log(`  Score: ${progressBar(analysis.score)} ${chalk.bold(`${analysis.score}/100`)}`);

    console.log(chalk.green.bold("\n✅ Strengths"));
    printBullets(analysis.strengths, chalk.green);

    console.log(chalk.yellow.bold("\n⚠ Improvements"));
    printBullets(analysis.improvements, chalk.yellow, "Looking strong across all checks!");

    if (stats.topRepos.length > 0) {
      console.log(chalk.cyan.bold("\n🔥 Top Repositories"));
      stats.topRepos.forEach((repo) => {
        console.log(`  • ${chalk.bold(repo.name)} (${repo.language}) — ⭐ ${repo.stars} | 🍴 ${repo.forks}`);
      });
    }

    if (analysis.topLanguages.length > 0) {
      console.log(chalk.cyan.bold("\n💻 Top Languages"));
      analysis.topLanguages.forEach(({ language, count }) => {
        console.log(`  • ${language}: ${count} repos`);
      });
    }

    console.log(chalk.gray("\n✔ Saved GitHub analytics to local profile.\n"));
  } catch (error) {
    spinner.fail("Failed to audit GitHub profile.");
    console.log(chalk.red(`${error.message}\n`));
  }
}
