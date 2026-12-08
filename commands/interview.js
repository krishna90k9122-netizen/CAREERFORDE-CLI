import chalk from "chalk";
import inquirer from "inquirer";
import questionsData from "../data/questions.json" with { type: "json" };
import { getUser, updateUser } from "../services/userService.js";
import { printHeader, progressBar } from "../utils/ui.js";

function loadInterviewQuestions(domain) {
  return questionsData.interviews?.[domain] || questionsData.interviews?.["Full Stack"] || [];
}

export default async function interview() {
  const user = getUser() || {};
  const domain = user.domain || "Full Stack";
  const questions = loadInterviewQuestions(domain);

  printHeader(`🎤 Mock Technical Interview (${domain})`);
  console.log(chalk.gray("Answer concisely as you would in a real interview. CareerForge will evaluate key technical concepts.\n"));

  let totalEarned = 0;
  let totalPossible = 0;

  for (let i = 0; i < questions.length; i += 1) {
    const q = questions[i];
    console.log(chalk.cyan.bold(`Q${i + 1}/${questions.length}: ${q.question}`));

    const { answer } = await inquirer.prompt([
      {
        type: "input",
        name: "answer",
        message: "Your Answer (or type 'skip'):"
      }
    ]);

    const lower = answer.trim().toLowerCase();
    const matchedKeywords = lower === "skip" || !lower
      ? []
      : q.keywords.filter((kw) => lower.includes(kw.toLowerCase()));

    const qScore = Math.round((matchedKeywords.length / Math.max(1, q.keywords.length)) * 100);
    totalEarned += qScore;
    totalPossible += 100;

    console.log(`  Coverage: ${progressBar(qScore, 100, 14)} ${qScore}% (${matchedKeywords.length}/${q.keywords.length} key concepts)`);
    console.log(chalk.green(`  💡 Key Points: ${q.keyPoints}\n`));
  }

  const finalScore = totalPossible > 0 ? Math.round((totalEarned / totalPossible) * 100) : 0;
  console.log(chalk.bold(`🏁 Mock Interview Score: ${finalScore}/100`));

  if (user.name) {
    const prevPrep = user.prep || {};
    updateUser({
      prep: {
        ...prevPrep,
        interviewsCompleted: (prevPrep.interviewsCompleted || 0) + 1,
        lastInterviewScore: finalScore,
        lastInterviewAt: new Date().toISOString()
      }
    });
    console.log(chalk.gray("✔ Updated interview stats in your CareerForge profile.\n"));
  } else {
    console.log(chalk.gray("Tip: Run `careerforge login` to save your interview progress.\n"));
  }
}
