#!/usr/bin/env node

import "dotenv/config";
import { Command } from "commander";

import banner from "./utils/banner.js";
import login from "./commands/login.js";
import dashboard from "./commands/dashboard.js";
import profile from "./commands/profile.js";
import updateProfile from "./commands/update.js";
import logout from "./commands/logout.js";
import github from "./commands/github.js";
import resume from "./commands/resume.js";
import match from "./commands/match.js";
import score from "./commands/score.js";
import roadmap from "./commands/roadmap.js";
import interview from "./commands/interview.js";
import challenge from "./commands/challenge.js";
import coach from "./commands/coach.js";
import report from "./commands/report.js";
import demo from "./commands/demo.js";

const program = new Command();

program
  .name("careerforge")
  .description("🚀 AI Career Assistant CLI — Resume ATS, JD Matcher, GitHub Audit, Readiness Score, Roadmaps & Mock Interviews")
  .version("1.0.0")
  .addHelpText(
    "after",
    `
Examples:
  careerforge dashboard
  careerforge demo
  careerforge login
  careerforge profile
  careerforge update
  careerforge github [username]
  careerforge resume [filePath]
  careerforge match [jdFile]
  careerforge score
  careerforge roadmap
  careerforge interview
  careerforge challenge
  careerforge coach
  careerforge report [outputPath]
  careerforge logout`
  );

program.on("command:*", () => {
  console.error("Unknown command. Run 'careerforge --help' for available commands.");
  process.exit(1);
});

program
  .command("login")
  .description("Setup profile and login to CareerForge")
  .action(async () => {
    banner();
    await login();
  });

program
  .command("dashboard")
  .description("Open the interactive CareerForge dashboard")
  .action(async () => {
    await dashboard();
  });

program
  .command("demo")
  .description("Load a realistic sample profile to preview all CareerForge features")
  .option("-f, --force", "Overwrite any active profile without prompting")
  .action(async (options) => {
    banner();
    await demo(options);
  });

program
  .command("profile")
  .description("Show your saved CareerForge profile and readiness summary")
  .action(() => {
    banner();
    profile();
  });

program
  .command("update")
  .description("Update your profile, domain, experience level, or dream company")
  .action(async () => {
    banner();
    await updateProfile();
  });

program
  .command("github [username]")
  .description("Connect and audit a GitHub profile")
  .action(async (username) => {
    banner();
    await github(username);
  });

program
  .command("resume [filePath]")
  .description("Parse and run ATS & domain analysis on a resume (.pdf, .txt, .md)")
  .action(async (filePath) => {
    banner();
    await resume(filePath);
  });

program
  .command("match [jdFile]")
  .description("Compare your resume against a Job Description for keyword fit")
  .action(async (jdFile) => {
    banner();
    await match(jdFile);
  });

program
  .command("score")
  .description("Calculate your Overall CareerForge Readiness Score")
  .action(() => {
    banner();
    score();
  });

program
  .command("roadmap")
  .description("Generate a personalized multi-phase learning roadmap")
  .action(() => {
    banner();
    roadmap();
  });

program
  .command("interview")
  .description("Run an interactive domain mock technical interview")
  .action(async () => {
    banner();
    await interview();
  });

program
  .command("challenge")
  .description("Solve today's domain engineering challenge")
  .action(async () => {
    banner();
    await challenge();
  });

program
  .command("coach")
  .description("Get AI/smart career coaching and generate a LinkedIn headline & bio")
  .action(async () => {
    banner();
    await coach();
  });

program
  .command("report [outputPath]")
  .description("Export Markdown + visual HTML Career Readiness Reports")
  .action((outputPath) => {
    banner();
    report(outputPath);
  });

program
  .command("logout")
  .description("Logout and clear local CareerForge session")
  .action(async () => {
    banner();
    await logout();
  });

async function main() {
  if (!process.argv.slice(2).length) {
    await dashboard();
  } else {
    await program.parseAsync(process.argv);
  }
}

main();
