import fs from "fs";
import path from "path";
import chalk from "chalk";
import inquirer from "inquirer";

import { matchJobDescription, parseResume } from "../services/resumeService.js";
import { getUser } from "../services/userService.js";
import { printBox, printBullets, printHeader, progressBar } from "../utils/ui.js";

export default async function match(jdPathArg) {
  printHeader("🎯 Resume vs Job Description Matcher");

  const user = getUser() || {};
  let resumeText = user.resume?.extractedText || "";

  if (!resumeText && user.resume?.path && fs.existsSync(user.resume.path)) {
    resumeText = await parseResume(user.resume.path);
  }

  if (!resumeText) {
    const { resumePath } = await inquirer.prompt([
      {
        type: "input",
        name: "resumePath",
        message: "Enter path to your Resume (.pdf, .txt, or .md):",
        validate: (v) => v.trim() !== "" || "Resume path is required."
      }
    ]);
    const resolved = path.resolve(resumePath.replace(/^"(.*)"$/, "$1").trim());
    if (!fs.existsSync(resolved)) {
      console.log(chalk.red(`❌ File not found: ${resolved}\n`));
      return;
    }
    resumeText = await parseResume(resolved);
  } else {
    console.log(chalk.gray(`Using saved resume: ${user.resume?.fileName || "profile resume"}\n`));
  }

  let jdText = "";
  if (typeof jdPathArg === "string" && jdPathArg.trim()) {
    const resolvedJd = path.resolve(jdPathArg.trim());
    if (!fs.existsSync(resolvedJd)) {
      console.log(chalk.red(`❌ Job description file not found: ${resolvedJd}\n`));
      return;
    }
    jdText = fs.readFileSync(resolvedJd, "utf-8");
  } else {
    const { source } = await inquirer.prompt([
      {
        type: "select",
        name: "source",
        message: "How do you want to provide the Job Description?",
        choices: [
          "📋 Paste Job Description text",
          "📄 Load from a .txt / .md file"
        ]
      }
    ]);

    if (source.startsWith("📄")) {
      const { jdFile } = await inquirer.prompt([
        {
          type: "input",
          name: "jdFile",
          message: "Enter path to Job Description file:",
          validate: (v) => v.trim() !== "" || "File path is required."
        }
      ]);
      const resolvedJd = path.resolve(jdFile.replace(/^"(.*)"$/, "$1").trim());
      if (!fs.existsSync(resolvedJd)) {
        console.log(chalk.red(`❌ File not found: ${resolvedJd}\n`));
        return;
      }
      jdText = fs.readFileSync(resolvedJd, "utf-8");
    } else {
      const { pasted } = await inquirer.prompt([
        {
          type: "input",
          name: "pasted",
          message: "Paste Job Description (single line or summary):",
          validate: (v) => v.trim().length >= 15 || "Paste at least a short job description."
        }
      ]);
      jdText = pasted;
    }
  }

  const result = matchJobDescription(resumeText, jdText);

  console.log("");
  printBox("JD Match Summary", [
    `Match Score      : ${progressBar(result.matchPercent)} ${chalk.bold(`${result.matchPercent}%`)}`,
    `Keywords Matched : ${result.matchedKeywords.length}/${result.totalKeywords}`
  ]);

  console.log(chalk.green.bold("\n✅ Matched JD Keywords"));
  printBullets(result.matchedKeywords, chalk.green, "None detected");

  console.log(chalk.yellow.bold("\n⚠ Missing JD Keywords"));
  printBullets(result.missingKeywords, chalk.yellow, "All detected JD keywords are covered!");

  console.log(chalk.cyan.bold("\n💡 Tailoring Tips"));
  printBullets(result.tips, chalk.white);
  console.log("");
}
