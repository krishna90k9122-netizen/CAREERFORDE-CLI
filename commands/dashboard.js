import inquirer from "inquirer";
import chalk from "chalk";

import banner from "../utils/banner.js";
import login from "./login.js";
import profile from "./profile.js";
import updateProfile from "./update.js";
import logout from "./logout.js";
import github from "./github.js";
import resume from "./resume.js";
import match from "./match.js";
import score from "./score.js";
import roadmap from "./roadmap.js";
import interview from "./interview.js";
import challenge from "./challenge.js";
import coach from "./coach.js";
import report from "./report.js";
import demo from "./demo.js";
import { getUser } from "../services/userService.js";
import { calculateOverallScore } from "../services/careerScoreService.js";
import { printBox, progressBar } from "../utils/ui.js";

export default async function dashboard() {
  while (true) {
    console.clear();
    banner();
    const user = getUser();

    if (user?.name) {
      const summary = calculateOverallScore(user);
      const ats = user.resume?.analysis?.score !== undefined ? `${user.resume.analysis.score}/100` : "Not Analyzed";
      const gh = user.github?.score !== undefined ? `${user.github.score}/100` : "Not Connected";
      printBox("CareerForge Readiness Snapshot", [
        `Candidate  : ${chalk.bold(user.name)} (${user.domain || "Full Stack"} • ${user.dreamCompany || "No Target"})`,
        `Readiness  : ${progressBar(summary.overallScore, 100, 16)} ${summary.tier.color.bold(`${summary.overallScore}/100 (${summary.tier.grade})`)}`,
        `Resume ATS : ${ats}   |   GitHub : ${gh}`
      ]);
      console.log("");
    } else {
      printBox("CareerForge Interactive Dashboard", [
        chalk.yellow("No active profile found."),
        chalk.gray("Choose 'Login / Setup Profile' or 'Load Demo Profile' to explore!")
      ], chalk.yellow);
      console.log("");
    }

    const { option } = await inquirer.prompt([
      {
        type: "select",
        name: "option",
        message: "Choose an action",
        pageSize: 15,
        choices: [
          "🔐 Login / Setup Profile",
          "👤 View Profile",
          "✏️ Edit Profile",
          "📄 Resume ATS Analysis",
          "🎯 Resume vs Job Description Match",
          "🐙 GitHub Portfolio Audit",
          "🏆 Overall Readiness Score",
          "🛣️ Personalized Roadmap",
          "🎤 Mock Technical Interview",
          "📅 Daily Engineering Challenge",
          "🤖 AI Career Coach & LinkedIn Kit",
          "📈 Export Reports (Markdown + HTML)",
          "✨ Load Sample Demo Profile",
          "🚪 Logout",
          "❌ Exit"
        ]
      }
    ]);

    switch (option) {
      case "🔐 Login / Setup Profile":
        await login();
        break;
      case "👤 View Profile":
        profile();
        break;
      case "✏️ Edit Profile":
        await updateProfile();
        break;
      case "📄 Resume ATS Analysis":
        await resume();
        break;
      case "🎯 Resume vs Job Description Match":
        await match();
        break;
      case "🐙 GitHub Portfolio Audit":
        await github();
        break;
      case "🏆 Overall Readiness Score":
        score();
        break;
      case "🛣️ Personalized Roadmap":
        roadmap();
        break;
      case "🎤 Mock Technical Interview":
        await interview();
        break;
      case "📅 Daily Engineering Challenge":
        await challenge();
        break;
      case "🤖 AI Career Coach & LinkedIn Kit":
        await coach();
        break;
      case "📈 Export Reports (Markdown + HTML)":
        report();
        break;
      case "✨ Load Sample Demo Profile":
        await demo();
        break;
      case "🚪 Logout":
        await logout();
        break;
      case "❌ Exit":
        console.log(chalk.green("👋 Thanks for using CareerForge!"));
        process.exit(0);
      default:
        console.log("Option not implemented yet.");
    }

    const { continueFlow } = await inquirer.prompt([
      {
        type: "confirm",
        name: "continueFlow",
        message: "Return to dashboard?",
        default: true
      }
    ]);

    if (!continueFlow) {
      console.log(chalk.green("👋 Thanks for using CareerForge!"));
      process.exit(0);
    }
  }
}
