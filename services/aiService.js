import axios from "axios";
import { calculateOverallScore } from "./careerScoreService.js";
import { getDomainProfile } from "../config/domains.js";

/**
 * Generate ready-to-use LinkedIn headline & bio suggestions tailored to the user's profile.
 */
export function generateLinkedInKit(user = {}) {
  const domain = user.domain || "Full Stack";
  const profile = getDomainProfile(domain);
  const name = user.name || "Developer";
  const topLangs = user.github?.topLanguages?.map((l) => l.language).slice(0, 3) || [];
  const matchedSkills = user.resume?.analysis?.matchedSkills?.slice(0, 5) || profile.coreSkills.slice(0, 4);
  const skillText = [...new Set([...topLangs, ...matchedSkills])].slice(0, 4).join(" | ");
  const targetCompanyPart = user.dreamCompany ? ` | Aspiring ${user.dreamCompany} Engineer` : "";

  const headlines = [
    `${profile.targetRole} | ${skillText}${targetCompanyPart}`,
    `Building scalable ${domain} projects | ${skillText} | Open to ${profile.targetRole} opportunities`,
    `${name} — ${domain} Developer | Turning ideas into production code (${skillText})`
  ];

  const repoCount = user.github?.repositories ?? user.github?.stats?.totalRepos;
  const githubLine = repoCount
    ? `Across ${repoCount} public repositories on GitHub, I love shipping clean, practical software.`
    : `I actively build and document hands-on projects to sharpen my engineering craft.`;

  const about = [
    `Hi, I'm ${name}, a passionate ${profile.targetRole} focused on ${domain} engineering.`,
    `My core toolkit includes ${skillText}. ${githubLine}`,
    user.dreamCompany
      ? `Currently leveling up my system design, DSA, and production architecture skills with a goal of contributing to teams like ${user.dreamCompany}.`
      : `Always excited to collaborate on impactful engineering problems, open source, and developer tooling.`
  ].join("\n\n");

  return { headlines, about };
}

/**
 * Provide coaching advice using live Gemini/OpenAI API if configured, otherwise smart offline coaching.
 */
export async function getCoachingAdvice(topic, user = {}) {
  const summary = calculateOverallScore(user);
  const domain = user.domain || "Full Stack";
  const profile = getDomainProfile(domain);

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const openAiKey = process.env.OPENAI_API_KEY?.trim();

  const prompt = `You are CareerForge AI Coach. Give concise, practical, actionable advice (5-7 bullet points) for this topic: "${topic}".
User context: Name=${user.name || "Developer"}, Domain=${domain}, Experience=${user.experienceLevel || "Fresher"}, DreamCompany=${user.dreamCompany || "Top Tech"}, OverallScore=${summary.overallScore}/100, ResumeScore=${user.resume?.analysis?.score ?? "Not analyzed"}, GitHubScore=${user.github?.score ?? "Not analyzed"}.`;

  if (geminiKey) {
    try {
      const res = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        { contents: [{ parts: [{ text: prompt }] }] },
        { timeout: 15000 }
      );
      const text = res.data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return { mode: "Gemini AI", advice: text.trim() };
    } catch {
      // Fallback cleanly to offline coach
    }
  }

  if (openAiKey) {
    try {
      const res = await axios.post(
        "https://api.openai.com/v1/chat/completions",
        {
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 450
        },
        {
          headers: { Authorization: `Bearer ${openAiKey}` },
          timeout: 15000
        }
      );
      const text = res.data?.choices?.[0]?.message?.content;
      if (text) return { mode: "OpenAI", advice: text.trim() };
    } catch {
      // Fallback cleanly to offline coach
    }
  }

  // Smart profile-aware offline coaching
  const missingSkills = user.resume?.analysis?.missingCoreSkills || [];
  const bullets = [];

  if (/resume|ats|cv/i.test(topic)) {
    bullets.push("Lead every project/experience bullet with Action Verb + What You Built + Measurable Result.");
    bullets.push(`Prioritize adding missing ${domain} keywords where genuine: ${missingSkills.slice(0, 5).join(", ") || profile.coreSkills.slice(0, 4).join(", ")}.`);
    bullets.push("Keep formatting single-column, ATS-clean, and include clickable GitHub + LinkedIn links.");
    bullets.push(`Current Resume ATS Score: ${user.resume?.analysis?.score ?? "Not uploaded yet"}. Run 'careerforge resume' after each revision.`);
  } else if (/github|repo|portfolio/i.test(topic)) {
    bullets.push("Pin your top 3-4 original projects that best represent your target role.");
    bullets.push("Add architecture diagrams, setup commands, screenshots/GIFs, and live demo links to every pinned README.");
    bullets.push("Write meaningful commit messages and include automated tests to stand out to engineering managers.");
    bullets.push(`Current GitHub Score: ${user.github?.score ?? "Not connected yet"}.`);
  } else if (/interview|prep|company/i.test(topic)) {
    bullets.push(`Target Role: ${profile.targetRole}${user.dreamCompany ? ` @ ${user.dreamCompany}` : ""}.`);
    bullets.push("Split daily prep: 60% DSA/coding patterns, 25% domain projects/system design, 15% STAR behavioral stories.");
    bullets.push("Prepare 2-minute deep dives on your best project's bottlenecks, trade-offs, and bug fixes.");
    bullets.push("Run `careerforge interview` and `careerforge challenge` daily to build consistency.");
  } else {
    bullets.push(`Your current CareerForge Readiness Score is ${summary.overallScore}/100 (${summary.tier.label}).`);
    summary.nextActions.forEach((action) => bullets.push(action));
  }

  return {
    mode: "Smart Offline Coach",
    advice: bullets.map((b) => `• ${b}`).join("\n")
  };
}
