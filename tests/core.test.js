import { describe, it, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

import { DOMAINS, DOMAIN_PROFILES } from "../config/domains.js";
import { githubStats } from "../services/githubstats.js";
import { analyzeGitHub } from "../services/githubClient.js";
import { analyzeResume, matchJobDescription, parseResume } from "../services/resumeService.js";
import { clearUser, getUser, isAuthenticated, saveUser, updateUser } from "../services/userService.js";
import { calculateOverallScore, generateHtmlReport, generateMarkdownReport } from "../services/careerScoreService.js";
import { buildPersonalizedRoadmap } from "../services/roadmapService.js";
import { generateLinkedInKit, getCoachingAdvice } from "../services/aiService.js";

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "careerforge-test-"));
const tempUserFile = path.join(tempDir, "user.json");
process.env.CAREERFORGE_USER_FILE = tempUserFile;

after(() => {
  delete process.env.CAREERFORGE_USER_FILE;
  fs.rmSync(tempDir, { recursive: true, force: true });
});

describe("GitHub Stats & Analyzer", () => {
  const sampleRepos = [
    { name: "api-engine", stargazers_count: 15, forks_count: 4, language: "JavaScript", fork: false },
    { name: "ml-pipeline", stargazers_count: 8, forks_count: 2, language: "Python", fork: false },
    { name: "forked-lib", stargazers_count: 1, forks_count: 0, language: "TypeScript", fork: true }
  ];

  it("aggregates stars, forks, originality, and languages", () => {
    const stats = githubStats(sampleRepos);
    assert.equal(stats.totalRepos, 3);
    assert.equal(stats.totalStars, 24);
    assert.equal(stats.totalStats, 24);
    assert.equal(stats.totalForks, 6);
    assert.equal(stats.originalRepos, 2);
    assert.equal(stats.forkedRepos, 1);
    assert.equal(stats.languages.JavaScript, 1);
    assert.equal(stats.topRepos[0].name, "api-engine");
  });

  it("computes a bounded 0-100 GitHub engineering score", () => {
    const profile = {
      login: "devuser",
      name: "Dev User",
      bio: "Full Stack Engineer",
      location: "Bengaluru",
      blog: "https://example.com",
      public_repos: 18,
      followers: 30
    };
    const analysis = analyzeGitHub(profile, sampleRepos);
    assert.ok(analysis.score >= 70 && analysis.score <= 100);
    assert.ok(analysis.strengths.length >= 3);
    assert.equal(analysis.topLanguages.length, 3);
  });
});

describe("Resume Parser & ATS Analyzer", () => {
  it("parses a text resume and detects sections, skills, and metrics", async () => {
    const sampleResumePath = path.join(tempDir, "sample-resume.txt");
    const sampleText = `
      Krishna Gupta
      krishna@example.com | +91 9876543210 | https://github.com/krishna | https://linkedin.com/in/krishna

      EDUCATION
      B.Tech in Computer Science, 2026

      EXPERIENCE
      Software Engineer Intern — Built scalable REST APIs using Node.js, Express, MongoDB, and React.
      Optimized database queries and reduced latency by 40% for 5k+ users.
      Implemented automated CI/CD workflows with Docker and Git.

      PROJECTS
      CareerForge CLI — Architected developer tooling in JavaScript, TypeScript, SQL, HTML, CSS.

      SKILLS
      JavaScript, TypeScript, React, Node.js, Express, SQL, MongoDB, Docker, Git
    `.repeat(2);

    fs.writeFileSync(sampleResumePath, sampleText, "utf-8");
    const parsed = await parseResume(sampleResumePath);
    assert.ok(parsed.includes("Krishna Gupta"));

    const result = analyzeResume(parsed, { domain: "Full Stack" });
    assert.ok(result.score >= 80, `Expected high ATS score, got ${result.score}`);
    assert.ok(result.matchedSkills.includes("react"));
    assert.ok(result.matchedSkills.includes("node.js"));
    assert.equal(result.sectionsMissing.length, 0);
  });

  it("throws a clear error on corrupted PDF", async () => {
    const badPdf = path.join(tempDir, "bad.pdf");
    fs.writeFileSync(badPdf, "not a pdf", "utf-8");
    await assert.rejects(() => parseResume(badPdf), /Invalid resume path or corrupted PDF file/);
  });

  it("matches resume text against a job description and finds missing keywords", () => {
    const resumeText = "Built REST APIs with Node.js, Express, React, MongoDB, and Docker.";
    const jdText = "Looking for a Full Stack Engineer with React, Node.js, TypeScript, Redis, and Docker.";
    const res = matchJobDescription(resumeText, jdText);
    assert.ok(res.matchPercent > 0 && res.matchPercent < 100);
    assert.ok(res.matchedKeywords.includes("react"));
    assert.ok(res.missingKeywords.includes("typescript"));
    assert.ok(res.missingKeywords.includes("redis"));
  });
});

describe("User Storage Service", () => {
  it("supports save, get, merge update, auth check, and clear", () => {
    clearUser();
    assert.equal(getUser(), null);
    assert.equal(isAuthenticated(), false);

    saveUser({ name: "Krishna", email: "krishna@example.com", domain: "Full Stack" });
    assert.equal(isAuthenticated(), true);
    assert.equal(getUser().name, "Krishna");

    const updated = updateUser({ dreamCompany: "Google", linkedin: "https://linkedin.com/in/krishna" });
    assert.equal(updated.name, "Krishna");
    assert.equal(updated.dreamCompany, "Google");

    clearUser();
    assert.equal(getUser(), null);
  });

  it("handles malformed JSON gracefully", () => {
    fs.writeFileSync(tempUserFile, "{broken-json", "utf-8");
    assert.equal(getUser(), null);
  });
});

describe("Career Score, Roadmap, Report & Coach", () => {
  it("calculates readiness score, personalized roadmap, LinkedIn kit, and Markdown report", async () => {
    const mockUser = {
      name: "Krishna Gupta",
      email: "krishna@example.com",
      domain: "Backend",
      experienceLevel: "Student / Fresher",
      dreamCompany: "Google",
      linkedin: "https://linkedin.com/in/krishna",
      github: {
        username: "krishna",
        repositories: 16,
        score: 80,
        topLanguages: [{ language: "JavaScript", count: 8 }],
        stats: { totalRepos: 16, totalStars: 25, totalForks: 4 }
      },
      resume: {
        fileName: "resume.pdf",
        analysis: {
          score: 85,
          wordCount: 420,
          matchedSkills: ["node.js", "sql", "docker"],
          missingCoreSkills: ["redis", "microservices"]
        }
      },
      prep: { interviewsCompleted: 2, challengesCompleted: 2 }
    };

    const overall = calculateOverallScore(mockUser);
    assert.ok(overall.overallScore >= 80);
    assert.equal(overall.tier.grade, "S");

    const roadmap = buildPersonalizedRoadmap(mockUser);
    assert.equal(roadmap.dreamCompany, "Google");
    assert.ok(roadmap.phases[0].items[0].includes("redis"));

    const questionsData = JSON.parse(
      fs.readFileSync(path.resolve(import.meta.dirname, "../data/questions.json"), "utf-8")
    );
    assert.ok(DOMAINS.length >= 18, `Expected >= 18 domains, got ${DOMAINS.length}`);
    for (const domain of DOMAINS) {
      const profile = DOMAIN_PROFILES[domain];
      assert.ok(profile, `Missing DOMAIN_PROFILES entry for ${domain}`);
      assert.ok(profile.coreSkills.length >= 8, `Insufficient coreSkills for ${domain}`);
      assert.ok(profile.roadmap.length === 3, `Expected 3 roadmap phases for ${domain}`);
      assert.ok(questionsData.interviews[domain]?.length >= 2, `Missing interview questions for ${domain}`);
      assert.ok(questionsData.challenges[domain]?.length >= 1, `Missing daily challenge for ${domain}`);
    }

    const kit = generateLinkedInKit(mockUser);
    assert.equal(kit.headlines.length, 3);
    assert.ok(kit.about.includes("Krishna Gupta"));

    const coaching = await getCoachingAdvice("How to improve my resume?", mockUser);
    assert.equal(coaching.mode, "Smart Offline Coach");
    assert.ok(coaching.advice.length > 20);

    const md = generateMarkdownReport(mockUser);
    assert.ok(md.includes("# CareerForge Readiness Report"));
    assert.ok(md.includes("Overall CareerForge Score"));

    const html = generateHtmlReport({ ...mockUser, name: "Krishna <script>alert(1)</script>" });
    assert.ok(html.includes("<!DOCTYPE html>"));
    assert.ok(!html.includes("<script>alert(1)</script>"));
    assert.ok(html.includes("&lt;script&gt;"));
  });
});

describe("CLI Smoke Tests", () => {
  const rootDir = path.resolve(import.meta.dirname, "..");

  it("prints help and lists new commands", () => {
    const out = execFileSync("node", ["index.js", "--help"], {
      cwd: rootDir,
      encoding: "utf-8"
    });
    assert.ok(out.includes("careerforge"));
    assert.ok(out.includes("demo"));
    assert.ok(out.includes("match"));
    assert.ok(out.includes("score"));
    assert.ok(out.includes("roadmap"));
    assert.ok(out.includes("interview"));
    assert.ok(out.includes("coach"));
    assert.ok(out.includes("report"));
  });

  it("prints version 1.0.0", () => {
    const out = execFileSync("node", ["index.js", "--version"], {
      cwd: rootDir,
      encoding: "utf-8"
    });
    assert.equal(out.trim(), "1.0.0");
  });

  it("uses valid Inquirer v14 prompt types across all command files", () => {
    const commandsDir = path.join(rootDir, "commands");
    const files = fs.readdirSync(commandsDir).filter((f) => f.endsWith(".js"));
    const allowed = new Set(["checkbox", "confirm", "editor", "expand", "input", "number", "password", "rawlist", "search", "select"]);

    for (const file of files) {
      const content = fs.readFileSync(path.join(commandsDir, file), "utf-8");
      const matches = [...content.matchAll(/type:\s*["']([^"']+)["']/g)];
      for (const m of matches) {
        if (m[1] === "json") continue;
        assert.ok(allowed.has(m[1]), `Invalid prompt type "${m[1]}" in commands/${file}`);
      }
    }
  });
});
