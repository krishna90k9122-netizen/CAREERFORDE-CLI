import chalk from "chalk";
import { getUser } from "../services/userService.js";
import { buildPersonalizedRoadmap } from "../services/roadmapService.js";
import { printHeader } from "../utils/ui.js";

export default function roadmap() {
  const user = getUser() || {};
  const plan = buildPersonalizedRoadmap(user);

  printHeader(`🛣️ Personalized ${plan.domain} Roadmap`);
  console.log(`🎯 Target Role   : ${plan.targetRole}`);
  console.log(`🏢 Target Goal   : ${plan.dreamCompany}`);
  console.log(`🎓 Level         : ${plan.experienceLevel}`);
  console.log(`🔑 Focus Skills  : ${chalk.cyan(plan.focusSkills.join(", "))}`);
  console.log(chalk.gray("--------------------------------------------"));

  plan.phases.forEach((phase) => {
    console.log(chalk.yellow.bold(`\n📌 ${phase.phase}`));
    phase.items.forEach((item) => {
      console.log(`  [ ] ${item}`);
    });
  });

  if (!user.name) {
    console.log(chalk.gray("\nTip: Run `careerforge login` & `careerforge resume` to tailor this roadmap to your skill gaps."));
  }
  console.log("");
}
