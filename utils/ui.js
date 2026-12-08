import chalk from "chalk";

const ANSI_REGEX = /\x1B\[[0-9;]*m/g;

function visibleLength(text) {
  return String(text || "").replace(ANSI_REGEX, "").length;
}

/**
 * Render an ASCII progress bar for a percentage value (0-100).
 */
export function progressBar(score, max = 100, width = 20) {
  const clamped = Math.max(0, Math.min(max, Number(score) || 0));
  const ratio = max > 0 ? clamped / max : 0;
  const filled = Math.round(ratio * width);
  const empty = Math.max(0, width - filled);
  const bar = `${"█".repeat(filled)}${"░".repeat(empty)}`;

  if (ratio >= 0.75) return chalk.green(bar);
  if (ratio >= 0.5) return chalk.yellow(bar);
  return chalk.red(bar);
}

/**
 * Print a consistent stylized section header.
 */
export function printHeader(title) {
  console.log(chalk.cyan.bold(`\n${title}`));
  console.log(chalk.gray("─".repeat(Math.max(42, visibleLength(title) + 4))));
}

/**
 * Print a clean rounded Unicode box around multiple lines of content.
 */
export function printBox(title, lines = [], colorFn = chalk.cyan) {
  const safeLines = Array.isArray(lines) ? lines : [String(lines)];
  const contentWidths = safeLines.map((l) => visibleLength(l));
  const titleLen = title ? visibleLength(title) + 2 : 0;
  const innerWidth = Math.max(46, titleLen, ...contentWidths) + 2;

  if (title) {
    const remaining = Math.max(0, innerWidth - visibleLength(title) - 3);
    console.log(colorFn(`╭─ ${chalk.bold(title)} ${"─".repeat(remaining)}╮`));
  } else {
    console.log(colorFn(`╭${"─".repeat(innerWidth)}╮`));
  }

  safeLines.forEach((line) => {
    const pad = Math.max(0, innerWidth - visibleLength(line) - 2);
    console.log(`${colorFn("│")} ${line}${" ".repeat(pad)} ${colorFn("│")}`);
  });

  console.log(colorFn(`╰${"─".repeat(innerWidth)}╯`));
}

/**
 * Map a 0-100 score to a human-readable tier label.
 */
export function getScoreTier(score) {
  if (score >= 85) return { grade: "S", label: "Interview Ready", color: chalk.greenBright };
  if (score >= 70) return { grade: "A", label: "Strong Candidate", color: chalk.green };
  if (score >= 55) return { grade: "B", label: "Competitive & Growing", color: chalk.yellow };
  if (score >= 35) return { grade: "C", label: "Foundation Stage", color: chalk.magenta };
  return { grade: "D", label: "Needs Setup & Polish", color: chalk.red };
}

/**
 * Print bullet list with fallback message when empty.
 */
export function printBullets(items, colorFn = chalk.white, emptyText = "None") {
  if (!items || items.length === 0) {
    console.log(chalk.gray(`  • ${emptyText}`));
    return;
  }
  items.forEach((item) => {
    console.log(colorFn(`  • ${item}`));
  });
}
