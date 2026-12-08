import chalk from "chalk";
import inquirer from "inquirer";
import questionsData from "../data/questions.json" with { type: "json" };
import { getUser, updateUser } from "../services/userService.js";
import { printHeader } from "../utils/ui.js";

function getDailyChallenge(domain) {
  const list = questionsData.challenges?.[domain] || questionsData.challenges?.["Full Stack"] || [];
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  return list[dayOfYear % list.length];
}

export default async function challenge() {
  const user = getUser() || {};
  const domain = user.domain || "Full Stack";
  const item = getDailyChallenge(domain);

  printHeader(`📅 Daily Engineering Challenge (${domain})`);

  if (!item) {
    console.log(chalk.yellow("No challenges configured for this domain yet.\n"));
    return;
  }

  console.log(chalk.yellow.bold(`🧩 ${item.title}\n`));
  console.log(`${item.prompt}\n`);

  const { action } = await inquirer.prompt([
    {
      type: "select",
      name: "action",
      message: "What would you like to do?",
      choices: [
        "💡 Show Hint",
        "✅ Mark Challenge Completed",
        "↩ Back"
      ]
    }
  ]);

  if (action === "💡 Show Hint") {
    console.log(chalk.cyan(`\n💡 Hint: ${item.hint}\n`));
    const { markDone } = await inquirer.prompt([
      {
        type: "confirm",
        name: "markDone",
        message: "Mark this daily challenge as completed?",
        default: true
      }
    ]);
    if (!markDone) return;
  } else if (action === "↩ Back") {
    return;
  }

  if (user.name) {
    const prevPrep = user.prep || {};
    const today = new Date().toISOString().split("T")[0];
    const alreadyToday = prevPrep.lastChallengeDate === today;

    updateUser({
      prep: {
        ...prevPrep,
        challengesCompleted: alreadyToday
          ? (prevPrep.challengesCompleted || 1)
          : (prevPrep.challengesCompleted || 0) + 1,
        lastChallengeDate: today
      }
    });
    console.log(chalk.green("\n🔥 Challenge logged! Keep the streak going.\n"));
  } else {
    console.log(chalk.green("\n✅ Challenge completed! Run `careerforge login` to save streaks.\n"));
  }
}
