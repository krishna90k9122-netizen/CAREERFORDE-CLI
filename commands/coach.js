import chalk from "chalk";
import inquirer from "inquirer";
import ora from "ora";
import { generateLinkedInKit, getCoachingAdvice } from "../services/aiService.js";
import { getUser } from "../services/userService.js";
import { printHeader } from "../utils/ui.js";

export default async function coach() {
  const user = getUser() || {};
  printHeader("🤖 AI Career Coach & LinkedIn Kit");

  const { choice } = await inquirer.prompt([
    {
      type: "select",
      name: "choice",
      message: "How can CareerForge Coach help you today?",
      choices: [
        "💼 Generate LinkedIn Headlines & About Bio",
        "📄 Improve My Resume & ATS Score",
        "🐙 Optimize My GitHub Portfolio",
        "🎯 Interview & Dream Company Strategy",
        "💬 Ask a Custom Career Question"
      ]
    }
  ]);

  if (choice.startsWith("💼")) {
    const kit = generateLinkedInKit(user);
    console.log(chalk.cyan.bold("\n✨ Suggested LinkedIn Headlines:"));
    kit.headlines.forEach((h, idx) => console.log(`  ${idx + 1}. ${h}`));

    console.log(chalk.cyan.bold("\n📝 Suggested LinkedIn 'About' Summary:\n"));
    console.log(chalk.white(kit.about));
    console.log("");
    return;
  }

  let topic = choice;
  if (choice.startsWith("💬")) {
    const { custom } = await inquirer.prompt([
      {
        type: "input",
        name: "custom",
        message: "Ask your career question:",
        validate: (input) => input.trim() !== "" || "Please enter a question."
      }
    ]);
    topic = custom.trim();
  }

  const spinner = ora("Thinking...").start();
  const result = await getCoachingAdvice(topic, user);
  spinner.succeed(`Advice ready (${result.mode})\n`);
  console.log(result.advice);
  console.log("");
}
