import chalk from "chalk";
import { getUser } from "../services/userService.js";
import { calculateOverallScore } from "../services/careerScoreService.js";
import { printBullets, printHeader, progressBar } from "../utils/ui.js";

export default function score() {
  const user = getUser();
  const summary = calculateOverallScore(user);

  printHeader("🏆 Overall CareerForge Readiness Score");

  if (!user) {
    console.log(chalk.red("❌ No active profile found."));
    console.log(chalk.yellow("Run `careerforge login` to start tracking your readiness score.\n"));
    return;
  }

  console.log(
    `  Overall : ${progressBar(summary.overallScore, 100, 24)} ${summary.tier.color.bold(
      `${summary.overallScore}/100`
    )}  [${summary.tier.color(`Grade ${summary.tier.grade} — ${summary.tier.label}`)}]`
  );
  console.log(chalk.gray("--------------------------------------------"));

  const rows = [
    ["Profile Completeness", summary.breakdown.profile],
    ["Resume ATS Readiness", summary.breakdown.resume],
    ["GitHub Engineering  ", summary.breakdown.github],
    ["Interview & Prep    ", summary.breakdown.prep]
  ];

  rows.forEach(([label, item]) => {
    const pct = item.max > 0 ? Math.round((item.score / item.max) * 100) : 0;
    console.log(
      `  ${label} : ${progressBar(pct, 100, 14)} ${String(item.score).padStart(2)}/${item.max}  ${chalk.gray(`(${item.detail})`)}`
    );
  });

  console.log(chalk.cyan.bold("\n🚀 Highest-Impact Next Actions"));
  printBullets(summary.nextActions, chalk.white);
  console.log("");
}
