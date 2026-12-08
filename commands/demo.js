import chalk from "chalk";
import inquirer from "inquirer";
import { analyzeResume } from "../services/resumeService.js";
import { analyzeGitHub } from "../services/githubClient.js";
import { calculateOverallScore } from "../services/careerScoreService.js";
import { getUser, saveUser } from "../services/userService.js";
import { printBox, printHeader, progressBar } from "../utils/ui.js";

const SAMPLE_RESUME_TEXT = `
Krishna Gupta
krishna.demo@example.com | +91 9876543210 | https://github.com/krishna90k9122-netizen | https://linkedin.com/in/krishnagupta

SUMMARY
Full Stack Developer skilled in JavaScript, TypeScript, React, Node.js, Express, MongoDB, and SQL.

EDUCATION
B.Tech in Computer Science & Engineering (2022 - 2026)

EXPERIENCE
Software Engineering Intern — Built REST APIs with Node.js, Express, and MongoDB serving 3k+ users.
Optimized SQL queries and implemented Redis caching, reducing response latency by 38%.
Automated CI/CD test pipelines with Docker and Git.

PROJECTS
CareerForge CLI — Built an all-in-one developer career readiness CLI with ATS resume analysis and GitHub auditing.
ShopFlow — Developed a full-stack React + TypeScript storefront with 99.9% checkout uptime.

SKILLS
JavaScript, TypeScript, React, Node.js, Express, MongoDB, SQL, HTML, CSS, Git, Docker, REST
`;

export default async function demo(options = {}) {
  printHeader("✨ CareerForge Instant Demo Mode");

  const existing = getUser();
  if (existing?.name && !options.force) {
    const { overwrite } = await inquirer.prompt([
      {
        type: "confirm",
        name: "overwrite",
        message: `Replace active profile (${existing.name}) with a sample demo profile?`,
        default: false
      }
    ]);
    if (!overwrite) {
      console.log(chalk.yellow("\nDemo cancelled — your current profile was kept intact.\n"));
      return;
    }
  }

  const resumeAnalysis = analyzeResume(SAMPLE_RESUME_TEXT, { domain: "Full Stack" });
  const githubAnalysis = analyzeGitHub(
    {
      login: "krishna-demo",
      name: "Krishna Gupta",
      bio: "Full Stack Engineer | Building open-source developer tools",
      location: "India",
      blog: "https://github.com",
      public_repos: 18,
      followers: 28
    },
    [
      { name: "career-forge-cli", stargazers_count: 14, forks_count: 4, language: "JavaScript", fork: false },
      { name: "api-starter-ts", stargazers_count: 7, forks_count: 2, language: "TypeScript", fork: false },
      { name: "ml-notes", stargazers_count: 3, forks_count: 1, language: "Python", fork: false }
    ]
  );

  const demoUser = {
    name: "Krishna Gupta (Demo)",
    email: "krishna.demo@example.com",
    domain: "Full Stack",
    experienceLevel: "Student / Fresher",
    dreamCompany: "Google",
    linkedin: "https://linkedin.com/in/krishnagupta",
    github: {
      username: "krishna-demo",
      name: "Krishna Gupta",
      followers: 28,
      following: 12,
      repositories: 18,
      profileUrl: "https://github.com/krishna-demo",
      score: githubAnalysis.score,
      topLanguages: githubAnalysis.topLanguages,
      stats: {
        totalRepos: githubAnalysis.stats.totalRepos,
        totalStars: githubAnalysis.stats.totalStars,
        totalForks: githubAnalysis.stats.totalForks,
        originalRepos: githubAnalysis.stats.originalRepos
      }
    },
    resume: {
      fileName: "sample-fullstack-resume.pdf",
      path: "sample-fullstack-resume.pdf",
      uploadedAt: new Date().toISOString(),
      extractedText: SAMPLE_RESUME_TEXT.trim(),
      analysis: resumeAnalysis
    },
    prep: {
      interviewsCompleted: 2,
      challengesCompleted: 2,
      lastInterviewScore: 84
    },
    updatedAt: new Date().toISOString()
  };

  saveUser(demoUser);
  const summary = calculateOverallScore(demoUser);

  printBox("Demo Profile Loaded", [
    `Candidate  : ${chalk.bold(demoUser.name)} (${demoUser.domain} • Target: ${demoUser.dreamCompany})`,
    `Readiness  : ${progressBar(summary.overallScore)} ${summary.tier.color.bold(`${summary.overallScore}/100 (Grade ${summary.tier.grade})`)}`,
    `Resume ATS : ${resumeAnalysis.score}/100  |  GitHub Audit : ${githubAnalysis.score}/100`,
    chalk.gray("Explore: `score`, `roadmap`, `match`, `coach`, or `report` now!")
  ], chalk.green);
  console.log("");
}
