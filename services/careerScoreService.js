import { getScoreTier } from "../utils/ui.js";
import { buildPersonalizedRoadmap } from "./roadmapService.js";

/**
 * Compute an Overall Career Readiness Score (0-100) across profile, resume, GitHub, and prep activity.
 */
export function calculateOverallScore(user) {
  if (!user) {
    return {
      overallScore: 0,
      tier: getScoreTier(0),
      breakdown: {
        profile: { score: 0, max: 20, detail: "Not logged in" },
        resume: { score: 0, max: 35, detail: "No resume analyzed" },
        github: { score: 0, max: 30, detail: "GitHub not connected" },
        prep: { score: 0, max: 15, detail: "No interview/challenge activity" }
      },
      nextActions: ["Run `careerforge login` to set up your career profile."]
    };
  }

  // 1. Profile completeness (20 pts)
  const profileChecks = [
    Boolean(user.name),
    Boolean(user.email),
    Boolean(user.domain),
    Boolean(user.dreamCompany),
    Boolean(user.linkedin),
    Boolean(user.experienceLevel)
  ];
  const profileDone = profileChecks.filter(Boolean).length;
  const profileScore = Math.round((profileDone / profileChecks.length) * 20);

  // 2. Resume ATS score (35 pts)
  const rawResumeScore = user.resume?.analysis?.score ?? 0;
  const resumeScore = user.resume?.analysis
    ? Math.round((rawResumeScore / 100) * 35)
    : 0;

  // 3. GitHub score (30 pts)
  const rawGithubScore = user.github?.score ?? 0;
  const githubScore = user.github
    ? Math.round((rawGithubScore / 100) * 30)
    : 0;

  // 4. Prep activity: mock interviews + daily challenges (15 pts)
  const interviewsDone = user.prep?.interviewsCompleted || 0;
  const challengesDone = user.prep?.challengesCompleted || 0;
  const prepScore = Math.min(15, interviewsDone * 5 + challengesDone * 3);

  const overallScore = Math.min(100, profileScore + resumeScore + githubScore + prepScore);
  const nextActions = [];

  if (!user.linkedin || !user.dreamCompany || !user.experienceLevel) {
    nextActions.push("Complete LinkedIn, Experience Level, and Dream Company via `careerforge update`.");
  }
  if (!user.resume?.analysis) {
    nextActions.push("Upload and analyze your resume via `careerforge resume`.");
  } else if (rawResumeScore < 75) {
    nextActions.push(`Improve resume ATS score (${rawResumeScore}/100) by adding missing domain skills & metrics.`);
  }
  if (!user.github) {
    nextActions.push("Connect your GitHub profile via `careerforge github`.");
  } else if (rawGithubScore < 70) {
    nextActions.push(`Boost GitHub score (${rawGithubScore}/100) with more original repos, READMEs, and stars.`);
  }
  if (interviewsDone === 0) {
    nextActions.push("Practice a mock interview session via `careerforge interview`.");
  }
  if (challengesDone === 0) {
    nextActions.push("Solve today's domain challenge via `careerforge challenge`.");
  }
  if (nextActions.length === 0) {
    nextActions.push("Export your career report (`careerforge report`) and apply to target roles!");
  }

  return {
    overallScore,
    tier: getScoreTier(overallScore),
    breakdown: {
      profile: {
        score: profileScore,
        max: 20,
        detail: `${profileDone}/${profileChecks.length} profile fields complete`
      },
      resume: {
        score: resumeScore,
        max: 35,
        detail: user.resume?.analysis
          ? `ATS Score ${rawResumeScore}/100 (${user.resume.fileName})`
          : "No resume analyzed"
      },
      github: {
        score: githubScore,
        max: 30,
        detail: user.github
          ? `GitHub Score ${rawGithubScore}/100 (@${user.github.username})`
          : "GitHub not connected"
      },
      prep: {
        score: prepScore,
        max: 15,
        detail: `${interviewsDone} interviews, ${challengesDone} challenges`
      }
    },
    nextActions
  };
}

/**
 * Build a shareable Markdown career readiness report from the user's saved profile.
 */
export function generateMarkdownReport(user) {
  const summary = calculateOverallScore(user);
  const roadmap = buildPersonalizedRoadmap(user);
  const lines = [];

  lines.push(`# CareerForge Readiness Report`);
  lines.push("");
  lines.push(`**Generated:** ${new Date().toISOString().split("T")[0]}`);
  lines.push("");
  lines.push(`## Candidate Snapshot`);
  lines.push(`- **Name:** ${user.name || "N/A"}`);
  lines.push(`- **Email:** ${user.email || "N/A"}`);
  lines.push(`- **Target Domain:** ${user.domain || "Full Stack"}`);
  lines.push(`- **Experience Level:** ${user.experienceLevel || "Not Set"}`);
  lines.push(`- **Dream Company:** ${user.dreamCompany || "Not Selected"}`);
  lines.push(`- **LinkedIn:** ${user.linkedin || "Not Connected"}`);
  lines.push("");
  lines.push(`## Overall CareerForge Score: ${summary.overallScore}/100 (${summary.tier.grade} - ${summary.tier.label})`);
  lines.push("");
  lines.push(`| Category | Score | Details |`);
  lines.push(`| --- | --- | --- |`);
  lines.push(`| Profile Completeness | ${summary.breakdown.profile.score}/${summary.breakdown.profile.max} | ${summary.breakdown.profile.detail} |`);
  lines.push(`| Resume ATS Readiness | ${summary.breakdown.resume.score}/${summary.breakdown.resume.max} | ${summary.breakdown.resume.detail} |`);
  lines.push(`| GitHub Engineering Signal | ${summary.breakdown.github.score}/${summary.breakdown.github.max} | ${summary.breakdown.github.detail} |`);
  lines.push(`| Interview & Challenge Prep | ${summary.breakdown.prep.score}/${summary.breakdown.prep.max} | ${summary.breakdown.prep.detail} |`);
  lines.push("");

  if (user.resume?.analysis) {
    const r = user.resume.analysis;
    lines.push(`## Resume ATS Insights`);
    lines.push(`- **ATS Score:** ${r.score}/100 (${r.wordCount} words)`);
    lines.push(`- **Matched Skills:** ${r.matchedSkills.length ? r.matchedSkills.join(", ") : "None detected"}`);
    lines.push(`- **Missing Recommended Skills:** ${r.missingCoreSkills.length ? r.missingCoreSkills.join(", ") : "None"}`);
    lines.push("");
  }

  if (user.github) {
    const g = user.github;
    lines.push(`## GitHub Summary (@${g.username})`);
    lines.push(`- **Repositories:** ${g.repositories ?? g.stats?.totalRepos ?? 0}`);
    lines.push(`- **Total Stars:** ${g.stats?.totalStars ?? 0}`);
    lines.push(`- **Total Forks:** ${g.stats?.totalForks ?? 0}`);
    lines.push(`- **GitHub Score:** ${g.score ?? "N/A"}/100`);
    lines.push("");
  }

  lines.push(`## Prioritized Next Steps`);
  summary.nextActions.forEach((action) => lines.push(`- ${action}`));
  lines.push("");

  lines.push(`## Personalized Learning Roadmap (${roadmap.domain})`);
  roadmap.phases.forEach((phase) => {
    lines.push(`### ${phase.phase}`);
    phase.items.forEach((item) => lines.push(`- [ ] ${item}`));
    lines.push("");
  });

  return lines.join("\n");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Generate a sleek dark-mode standalone HTML Career Readiness Scorecard.
 */
export function generateHtmlReport(user) {
  const summary = calculateOverallScore(user);
  const roadmap = buildPersonalizedRoadmap(user);
  const generatedDate = new Date().toISOString().split("T")[0];

  const categories = [
    ["Profile Completeness", summary.breakdown.profile],
    ["Resume ATS Readiness", summary.breakdown.resume],
    ["GitHub Engineering Signal", summary.breakdown.github],
    ["Interview & Prep Activity", summary.breakdown.prep]
  ];

  const categoryRows = categories
    .map(([label, item]) => {
      const pct = item.max > 0 ? Math.round((item.score / item.max) * 100) : 0;
      return `
        <div class="metric">
          <div class="metric-head">
            <span>${escapeHtml(label)}</span>
            <strong>${item.score}/${item.max} (${pct}%)</strong>
          </div>
          <div class="bar"><div class="fill" style="width:${pct}%"></div></div>
          <small>${escapeHtml(item.detail)}</small>
        </div>`;
    })
    .join("");

  const skillsHtml = (user.resume?.analysis?.matchedSkills || [])
    .map((s) => `<span class="tag ok">${escapeHtml(s)}</span>`)
    .join("") || `<span class="muted">No resume analyzed yet</span>`;

  const missingSkillsHtml = (user.resume?.analysis?.missingCoreSkills || [])
    .slice(0, 6)
    .map((s) => `<span class="tag warn">${escapeHtml(s)}</span>`)
    .join("");

  const roadmapHtml = roadmap.phases
    .map(
      (phase) => `
      <div class="phase">
        <h4>${escapeHtml(phase.phase)}</h4>
        <ul>${phase.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </div>`
    )
    .join("");

  const actionsHtml = summary.nextActions
    .map((a) => `<li>${escapeHtml(a)}</li>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CareerForge Readiness Report — ${escapeHtml(user.name || "Candidate")}</title>
  <style>
    :root { --bg:#0b1020; --card:#131b31; --border:#243154; --text:#e6edf7; --muted:#93a4c4; --accent:#38bdf8; --green:#22c55e; --amber:#f59e0b; }
    * { box-sizing:border-box; font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif; }
    body { margin:0; padding:32px 18px; background:radial-gradient(circle at top,#162347 0%,var(--bg) 55%); color:var(--text); }
    .wrap { max-width:960px; margin:0 auto; display:grid; gap:20px; }
    .hero { background:linear-gradient(135deg,#152344,#10172b); border:1px solid var(--border); border-radius:16px; padding:26px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:20px; }
    .hero h1 { margin:0 0 6px; font-size:26px; }
    .muted { color:var(--muted); font-size:14px; }
    .score-pill { text-align:center; background:#0c1326; border:1px solid var(--accent); border-radius:14px; padding:16px 24px; min-width:170px; }
    .score-pill .num { font-size:38px; font-weight:800; color:var(--accent); line-height:1; }
    .score-pill .tier { margin-top:6px; font-size:13px; color:#bae6fd; font-weight:600; }
    .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(290px,1fr)); gap:18px; }
    .card { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:20px; }
    .card h2 { margin:0 0 14px; font-size:17px; color:#bae6fd; }
    .metric { margin-bottom:14px; }
    .metric-head { display:flex; justify-content:space-between; font-size:14px; margin-bottom:5px; }
    .bar { height:9px; background:#0b1122; border-radius:999px; overflow:hidden; margin-bottom:4px; }
    .fill { height:100%; background:linear-gradient(90deg,#38bdf8,#22c55e); border-radius:999px; }
    .metric small { color:var(--muted); font-size:12px; }
    .tags { display:flex; flex-wrap:wrap; gap:8px; }
    .tag { padding:4px 10px; border-radius:999px; font-size:12px; font-weight:600; }
    .tag.ok { background:rgba(34,197,94,.16); color:#86efac; border:1px solid rgba(34,197,94,.4); }
    .tag.warn { background:rgba(245,158,11,.15); color:#fcd34d; border:1px solid rgba(245,158,11,.35); }
    ul { margin:8px 0 0; padding-left:18px; color:#cbd5e1; line-height:1.55; font-size:14px; }
    .phase { margin-bottom:14px; }
    .phase h4 { margin:0 0 4px; color:var(--accent); font-size:14px; }
    footer { text-align:center; color:var(--muted); font-size:12px; margin-top:6px; }
  </style>
</head>
<body>
  <div class="wrap">
    <section class="hero">
      <div>
        <h1>🚀 CareerForge Readiness Report</h1>
        <div class="muted">${escapeHtml(user.name || "Developer")} • ${escapeHtml(user.domain || "Full Stack")} • ${escapeHtml(user.experienceLevel || "Fresher")} • Target: ${escapeHtml(user.dreamCompany || "Top Tech")}</div>
        <div class="muted" style="margin-top:6px;">Generated on ${escapeHtml(generatedDate)} ${user.github?.username ? `• GitHub @${escapeHtml(user.github.username)}` : ""}</div>
      </div>
      <div class="score-pill">
        <div class="num">${summary.overallScore}/100</div>
        <div class="tier">Grade ${escapeHtml(summary.tier.grade)} • ${escapeHtml(summary.tier.label)}</div>
      </div>
    </section>

    <div class="grid">
      <section class="card">
        <h2>📊 Score Breakdown</h2>
        ${categoryRows}
      </section>

      <section class="card">
        <h2>🛠 Resume & Skill Signals</h2>
        <p class="muted" style="margin-top:0;">Matched Domain Skills</p>
        <div class="tags">${skillsHtml}</div>
        ${missingSkillsHtml ? `<p class="muted" style="margin:14px 0 6px;">Recommended Additions</p><div class="tags">${missingSkillsHtml}</div>` : ""}
        <h2 style="margin-top:18px;">🚀 Priority Next Actions</h2>
        <ul>${actionsHtml}</ul>
      </section>
    </div>

    <section class="card">
      <h2>🛣 Personalized Roadmap (${escapeHtml(roadmap.domain)})</h2>
      ${roadmapHtml}
    </section>

    <footer>Generated by CareerForge CLI • Built by Krishna Gupta</footer>
  </div>
</body>
</html>`;
}
