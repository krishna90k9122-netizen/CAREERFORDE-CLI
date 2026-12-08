# 🚀 CareerForge CLI

> **Your All-in-One Terminal Career Assistant** — ATS Resume Analyzer, Job Description Matcher, GitHub Portfolio Auditor, Career Readiness Scorer, Personalized Roadmaps, Mock Technical Interviews, LinkedIn Branding Kit & Visual HTML Scorecard.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)
![CLI](https://img.shields.io/badge/Interface-Interactive%20CLI-cyan)
![Tests](https://img.shields.io/badge/Tests-node%3Atest-brightgreen)

---

## ✨ Why CareerForge CLI?

Developers shouldn't have to juggle 6 different browser tabs just to check if their resume passes ATS filters, matches a job description, or whether their GitHub portfolio stands out. **CareerForge CLI** brings the entire career-readiness workflow directly into your terminal — with **zero mandatory paid API keys** (plus optional Gemini / OpenAI support).

---

## 🖥 Instant Demo Preview

Want to try every feature in 5 seconds without uploading files first?

```bash
node index.js demo --force
node index.js score
node index.js report
```

```text
╭─ CareerForge Readiness Snapshot ─────────────────────────╮
│ Candidate  : Krishna Gupta (Demo) (Full Stack • Google)  │
│ Readiness  : ███████████████░ 95/100 (S)                 │
│ Resume ATS : 85/100   |   GitHub : 100/100               │
╰──────────────────────────────────────────────────────────╯
```

---

## 🔥 Key Features

| Feature | Command | What It Does |
| --- | --- | --- |
| **Interactive Dashboard** | `careerforge dashboard` | Menu-driven hub with a live Readiness Snapshot card |
| **Instant Demo Mode** | `careerforge demo` | Loads a realistic sample developer profile so anyone can explore immediately |
| **Profile & Goal Setup** | `careerforge login` / `update` | Tracks Name, Email, Domain, Experience Level, Dream Company & LinkedIn |
| **Resume ATS Analyzer** | `careerforge resume [file]` | Parses `.pdf`, `.txt`, `.md` resumes; scores 0–100 across ATS sections, domain keywords, action verbs & metrics |
| **Resume vs JD Matcher** | `careerforge match [jdFile]` | Compares your resume against any Job Description and flags missing keywords |
| **GitHub Portfolio Audit** | `careerforge github [user]` | Fetches live GitHub profile & up to 100 repos; scores 0–100 with top repos, stars, forks & language breakdown |
| **Overall Readiness Score** | `careerforge score` | Weighted 0–100 Readiness Score (`S/A/B/C/D` tier) with visual progress bars & prioritized next actions |
| **Personalized Roadmap** | `careerforge roadmap` | 3-phase learning roadmap tailored to your domain, dream company & detected resume skill gaps |
| **Mock Tech Interview** | `careerforge interview` | Interactive domain-specific technical Q&A with concept keyword coverage scoring & model key points |
| **Daily Challenge** | `careerforge challenge` | Daily domain engineering problem with hints & completion tracking |
| **AI Coach & LinkedIn Kit** | `careerforge coach` | Generates ready-to-use LinkedIn Headlines & About Bio + smart coaching (offline or Gemini/OpenAI) |
| **Markdown + HTML Reports** | `careerforge report [path]` | Exports both `career-report.md` and a dark-mode visual `career-report.html` scorecard |

---

## 🛠 Tech Stack

- **Runtime:** Node.js (ESM)
- **CLI & Prompts:** `commander`, `inquirer`, `chalk`, `figlet`, `ora`
- **APIs & Parsing:** `axios` (GitHub REST API, Gemini/OpenAI optional), `pdf-parse-fork`, `dotenv`
- **Testing:** Native `node:test` & `node:assert/strict`

---

## 📦 Installation & How Users Can Use It

### Option 1: Standalone Windows `.exe` (Zero Setup — Double-Click & Run!)
Download `careerforge.exe` from **GitHub Releases** (or build it locally with `npm run build:exe`):
- **Double-click `careerforge.exe`** -> Windows Terminal / Command Prompt opens directly into the **CareerForge Interactive Dashboard** (no Node.js installation required!).
- Or run subcommands from `cmd`: `careerforge.exe demo`, `careerforge.exe score`, `careerforge.exe report`.

### Option 2: Run Instantly via `npx` (After Publishing to npm)
```bash
npx careerforge-cli dashboard
```

### Option 3: Install Globally via npm
```bash
npm install -g careerforge-cli
careerforge dashboard
```

### Option 4: Clone from GitHub (Developer Setup)
```bash
# 1. Clone the repository
git clone https://github.com/krishna90k9122-netizen/CAREERFORDE-CLI.git
cd CAREERFORDE-CLI

# 2. Install dependencies
npm install

# 3. (Optional) Link globally so `careerforge` works from any folder
npm link

# 4. Launch the interactive dashboard (or build Windows .exe via `npm run build:exe`)
careerforge dashboard
```

> **Where is data saved?** Your local profile is stored safely in `~/.careerforge/user.json`, and exported reports (`career-report.md` & `career-report.html`) are saved in your current working directory.

---

## ⚙️ Optional Configuration (`.env`)

CareerForge works **100% out of the box** without any API keys.  
If you want higher GitHub API rate limits or live LLM coaching, copy `.env.example` to `.env`:

```env
GEMINI_API_KEY=your_gemini_key_here
OPENAI_API_KEY=your_openai_key_here
GITHUB_TOKEN=your_github_pat_here
```

---

## 🧪 Running Tests

```bash
npm test
```

Includes automated unit & CLI smoke tests for GitHub stats & scoring, Resume ATS parsing, JD keyword matching, user session persistence, overall readiness scoring, HTML/Markdown report generation, roadmap tailoring, LinkedIn kit generation, and Inquirer v14 prompt validation.

---

## 🗂 Project Structure

```text
Career-Forge-CLI/
├── commands/          # 15 CLI command handlers (dashboard, demo, login, match, resume, github, score, roadmap, interview, challenge, coach, report, etc.)
├── config/            # Domain skill matrices, experience levels, dream companies & base roadmaps
├── data/              # Curated domain interview questions & daily engineering challenges
├── docs/              # Architecture documentation
├── services/          # Core business logic (ATS & JD analyzer, GitHub client, scorer, HTML/MD exporter, roadmap, AI coach, user storage)
├── storage/           # Local user session & exported reports (gitignored)
├── tests/             # Automated test suite (node:test)
├── utils/             # ASCII banner & terminal UI helpers (progress bars, rounded boxes, tiers)
└── index.js           # CLI entry point
```

---

## 👨‍💻 Author

**Krishna Gupta**  
Built with ❤️ in Node.js — feedback and contributions are always welcome!
