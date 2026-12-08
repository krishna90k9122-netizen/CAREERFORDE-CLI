# CareerForge CLI — Architecture Overview

## Layered Design

1. **Entry & Command Routing (`index.js`)**
   - Uses `commander` to expose subcommands and optional positional arguments (`github [username]`, `resume [filePath]`, `report [outputPath]`).
   - Loads optional `.env` variables via `dotenv/config`.

2. **Presentation Layer (`commands/` & `utils/`)**
   - Each command handles terminal I/O (`inquirer`, `ora`, `chalk`) and delegates business logic to `services/`.
   - `utils/ui.js` centralizes progress bars, score tiers (`S` through `D`), and section headers.

3. **Domain & Content Layer (`config/domains.js`, `data/questions.json`)**
   - Defines core/bonus skills and 3-phase roadmaps for 18 engineering tracks (`Full Stack`, `Frontend`, `Backend`, `Python`, `Java`, `AI/ML`, `Data Science`, `Data Engineering`, `DevOps & Cloud`, `Cybersecurity`, `Android Development`, `iOS Development`, `Flutter / Mobile`, `Blockchain / Web3`, `QA / Test Automation`, `UI/UX Engineering`, `Embedded / IoT`, `Game Development`).
   - Stores domain interview questions and daily challenges.

4. **Service Layer (`services/`)**
   - `userService.js`: Persists profile JSON in `~/.careerforge/user.json` with safe parsing and `CAREERFORGE_USER_FILE` override for isolated testing.
   - `githubClient.js` & `githubstats.js`: Fetches GitHub profile + top 100 repos and scores portfolio strength (0–100).
   - `resumeService.js`: Extracts text from `.pdf` / `.txt` / `.md` and computes a 0–100 ATS & domain-alignment score.
   - `careerScoreService.js`: Aggregates Profile (20), Resume ATS (35), GitHub (30), and Prep Activity (15) into an Overall Readiness Score and exports `career-report.md`.
   - `roadmapService.js`: Injects detected resume skill gaps and dream-company targets into the base domain roadmap.
   - `aiService.js`: Generates LinkedIn headlines/bio and provides smart offline coaching or live Gemini/OpenAI responses when configured.
