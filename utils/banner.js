import figlet from "figlet";
import chalk from "chalk";
import sea from "node:sea";

let fontLoaded = false;

function ensureBannerFont() {
  if (fontLoaded) return;
  if (sea.isSea()) {
    const fontData = sea.getAsset("ansi-shadow.flf", "utf8");
    figlet.parseFont("ANSI Shadow", fontData);
  }
  fontLoaded = true;
}

const GRADIENT_STOPS = [
  [34, 211, 238],  // Cyan (#22D3EE)
  [168, 85, 247],  // Violet (#A855F7)
  [244, 63, 94],   // Rose (#F43F5E)
  [251, 191, 36]   // Forge Gold (#FBBF24)
];

function interpolateColor(t) {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (GRADIENT_STOPS.length - 1);
  const idx = Math.min(GRADIENT_STOPS.length - 2, Math.floor(scaled));
  const localT = scaled - idx;

  const [r1, g1, b1] = GRADIENT_STOPS[idx];
  const [r2, g2, b2] = GRADIENT_STOPS[idx + 1];

  return [
    Math.round(r1 + (r2 - r1) * localT),
    Math.round(g1 + (g2 - g1) * localT),
    Math.round(b1 + (b2 - b1) * localT)
  ];
}

function colorizeAsciiGradient(asciiText) {
  const lines = asciiText.split("\n");
  const maxLen = Math.max(1, ...lines.map((l) => l.length));

  return lines
    .map((line) =>
      [...line]
        .map((ch, col) => {
          if (ch === " ") return ch;
          const [r, g, b] = interpolateColor(col / maxLen);
          return chalk.rgb(r, g, b).bold(ch);
        })
        .join("")
    )
    .join("\n");
}

export default function banner() {
  ensureBannerFont();

  const ascii = figlet.textSync("CareerForge", {
    font: "ANSI Shadow",
    horizontalLayout: "default"
  });

  console.log(colorizeAsciiGradient(ascii));
  console.log(chalk.hex("#FBBF24").bold("⚡ AI Career Assistant CLI"));
  console.log(chalk.gray("────────────────────────────────────────────"));
  console.log(`${chalk.cyan("Version   :")} ${chalk.whiteBright("1.0.0")}`);
  console.log(`${chalk.cyan("Developer :")} ${chalk.hex("#F472B6").bold("Krishna Gupta")}`);
  console.log(chalk.gray("────────────────────────────────────────────\n"));
}
