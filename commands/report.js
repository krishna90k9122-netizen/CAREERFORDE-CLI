import fs from "fs";
import path from "path";
import chalk from "chalk";
import { generateHtmlReport, generateMarkdownReport } from "../services/careerScoreService.js";
import { getUser } from "../services/userService.js";
import { printBox, printHeader } from "../utils/ui.js";

export default function report(outputArg) {
  const user = getUser();
  printHeader("📈 Export Career Readiness Report");

  if (!user) {
    console.log(chalk.red("❌ No active profile found."));
    console.log(chalk.yellow("Run `careerforge login` or `careerforge demo` first.\n"));
    return;
  }

  const markdown = generateMarkdownReport(user);
  const html = generateHtmlReport(user);

  let mdPath = path.resolve(process.cwd(), "career-report.md");
  let htmlPath = path.resolve(process.cwd(), "career-report.html");

  if (typeof outputArg === "string" && outputArg.trim()) {
    const resolved = path.resolve(outputArg.trim());
    const ext = path.extname(resolved).toLowerCase();
    if (ext === ".html" || ext === ".htm") {
      htmlPath = resolved;
      mdPath = resolved.replace(/\.html?$/i, ".md");
    } else {
      mdPath = resolved;
      htmlPath = resolved.endsWith(".md") ? resolved.replace(/\.md$/i, ".html") : `${resolved}.html`;
    }
  }

  fs.mkdirSync(path.dirname(mdPath), { recursive: true });
  fs.writeFileSync(mdPath, markdown, "utf-8");
  fs.writeFileSync(htmlPath, html, "utf-8");

  printBox("Reports Generated", [
    `Markdown : ${chalk.green(mdPath)}`,
    `HTML UI  : ${chalk.cyan(htmlPath)}`,
    chalk.gray("Tip: Open the HTML report in any browser for a visual scorecard!")
  ]);
  console.log("");
}
