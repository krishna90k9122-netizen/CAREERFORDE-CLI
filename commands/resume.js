import fs from "fs";
import path from "path";
import chalk from "chalk";
import inquirer from "inquirer";
import ora from "ora";

import { analyzeResume, parseResume } from "../services/resumeService.js";
import { getUser, updateUser } from "../services/userService.js";
import { printBullets, printHeader, progressBar } from "../utils/ui.js";

const SUPPORTED_EXTS = [".pdf", ".txt", ".md"];

export default async function resume(filePathArg) {
  printHeader("📄 AI Resume ATS Analyzer");

  const user = getUser() || {};
  let rawPath = typeof filePathArg === "string" ? filePathArg : "";

  if (!rawPath) {
    const answer = await inquirer.prompt([
      {
        type: "input",
        name: "pathInput",
        message: "Enter the full path to your Resume (.pdf, .txt, or .md):",
        default: user.resume?.path || undefined
      }
    ]);
    rawPath = answer.pathInput;
  }

  const cleanPath = String(rawPath || "").replace(/^"(.*)"$/, "$1").trim();

  if (!cleanPath) {
    console.log(chalk.red("❌ No file path provided.\n"));
    return;
  }

  const resolvedPath = path.resolve(cleanPath);
  if (!fs.existsSync(resolvedPath)) {
    console.log(chalk.red(`❌ File not found: ${resolvedPath}\n`));
    return;
  }

  const ext = path.extname(resolvedPath).toLowerCase();
  if (!SUPPORTED_EXTS.includes(ext)) {
    console.log(chalk.red(`❌ Unsupported format (${ext}). Supported: .pdf, .txt, .md\n`));
    return;
  }

  const spinner = ora("Parsing and running ATS & domain analysis...").start();

  try {
    const resumeText = await parseResume(resolvedPath);
    const analysis = analyzeResume(resumeText, { domain: user.domain || "Full Stack" });

    updateUser({
      resume: {
        fileName: path.basename(resolvedPath),
        path: resolvedPath,
        uploadedAt: new Date().toISOString(),
        extractedText: resumeText.slice(0, 12000),
        analysis
      }
    });

    spinner.succeed("Resume analyzed successfully!\n");

    console.log(`📄 File         : ${path.basename(resolvedPath)}`);
    console.log(`🎯 Target Domain: ${analysis.domain}`);
    console.log(`📝 Word Count   : ${analysis.wordCount} words`);
    console.log(`📊 ATS Score    : ${progressBar(analysis.score)} ${chalk.bold(`${analysis.score}/100`)}`);

    console.log(chalk.cyan.bold("\n🧩 Sections Detected"));
    console.log(`  ✔ Present : ${analysis.sectionsFound.join(", ") || "None"}`);
    if (analysis.sectionsMissing.length > 0) {
      console.log(chalk.yellow(`  ✖ Missing : ${analysis.sectionsMissing.join(", ")}`));
    }

    console.log(chalk.cyan.bold("\n🛠 Domain Skill Match"));
    console.log(chalk.green(`  ✔ Matched (${analysis.matchedSkills.length}) : ${analysis.matchedSkills.join(", ") || "None"}`));
    if (analysis.missingCoreSkills.length > 0) {
      console.log(chalk.yellow(`  ➕ Recommended : ${analysis.missingCoreSkills.slice(0, 6).join(", ")}`));
    }

    console.log(chalk.green.bold("\n✅ Strengths"));
    printBullets(analysis.strengths, chalk.green);

    console.log(chalk.yellow.bold("\n⚠ Actionable Improvements"));
    printBullets(analysis.improvements, chalk.yellow, "No major ATS issues detected!");

    console.log(chalk.gray("\n✔ Saved ATS analysis to your CareerForge profile.\n"));
  } catch (error) {
    spinner.fail("Failed to analyze resume.");
    console.log(chalk.red(`${error.message}\n`));
  }
}
