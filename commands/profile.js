import chalk from "chalk";
import { getUser } from "../services/userService.js";
import { calculateOverallScore } from "../services/careerScoreService.js";
import { printHeader, progressBar } from "../utils/ui.js";

export default function profile() {
  const user = getUser();

  if (!user) {
    console.log(chalk.red("\n❌ No user profile found."));
    console.log(chalk.yellow("Run `careerforge login` first to create your profile.\n"));
    return;
  }

  const summary = calculateOverallScore(user);
  const githubLabel = user.github?.username
    ? `@${user.github.username} (Score: ${user.github.score ?? "N/A"}/100)`
    : "Not Connected";
  const resumeLabel = user.resume?.fileName
    ? `${user.resume.fileName} (ATS: ${user.resume.analysis?.score ?? "N/A"}/100)`
    : "Not Uploaded";

  printHeader("👤 CareerForge Profile");
  console.log(`👤 Name            : ${user.name || "Not available"}`);
  console.log(`📧 Email           : ${user.email || "Not available"}`);
  console.log(`💻 Domain          : ${user.domain || "Not selected"}`);
  console.log(`🎓 Experience      : ${user.experienceLevel || "Not set"}`);
  console.log(`🎯 Dream Company   : ${user.dreamCompany || "Not Selected"}`);
  console.log(`💼 LinkedIn        : ${user.linkedin || "Not Connected"}`);
  console.log(`🐙 GitHub          : ${githubLabel}`);
  console.log(`📄 Resume          : ${resumeLabel}`);
  console.log(chalk.gray("--------------------------------------------"));
  console.log(
    `🏆 Readiness Score : ${progressBar(summary.overallScore)} ${summary.tier.color(`${summary.overallScore}/100 (${summary.tier.grade} - ${summary.tier.label})`)}`
  );
  console.log(chalk.gray(`Session status: ${user.name ? "Active" : "Needs setup"}\n`));
}
