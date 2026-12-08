import fs from "fs";
import path from "path";
import PDFJS from "pdf-parse-fork/lib/pdf.js/v1.10.100/build/pdf.js";
import { DOMAIN_PROFILES, getDomainProfile } from "../config/domains.js";

const STOPWORDS = new Set([
  "the", "and", "for", "with", "that", "this", "from", "have", "will", "your",
  "you", "are", "our", "work", "team", "role", "job", "years", "year", "experience",
  "skills", "using", "build", "building", "strong", "knowledge", "ability", "good",
  "must", "nice", "preferred", "required", "requirements", "responsibilities", "about",
  "looking", "join", "seeking", "candidates", "candidate", "degree", "computer", "science"
]);

const ALL_KNOWN_TECH = Array.from(
  new Set(
    Object.values(DOMAIN_PROFILES).flatMap((p) => [...p.coreSkills, ...p.bonusSkills])
  )
);

const ACTION_VERBS = [
  "built",
  "developed",
  "designed",
  "architected",
  "implemented",
  "optimized",
  "improved",
  "reduced",
  "increased",
  "automated",
  "deployed",
  "led",
  "created",
  "engineered",
  "delivered",
  "integrated",
  "scaled",
  "launched"
];

/**
 * Extract plain text from a local .pdf, .txt, or .md resume file.
 */
export async function parseResume(filePath) {
  const ext = path.extname(filePath).toLowerCase();

  if (ext === ".txt" || ext === ".md") {
    const content = fs.readFileSync(filePath, "utf-8");
    if (!content.trim()) {
      throw new Error("Resume text file is empty.");
    }
    return content;
  }

  try {
    const buffer = fs.readFileSync(filePath);
    PDFJS.disableWorker = true;
    const doc = await PDFJS.getDocument(buffer);
    let extracted = "";

    for (let i = 1; i <= doc.numPages; i += 1) {
      const page = await doc.getPage(i);
      const textContent = await page.getTextContent({
        normalizeWhitespace: false,
        disableCombineTextItems: false
      });
      let lastY;
      let pageText = "";
      for (const item of textContent.items) {
        if (lastY === item.transform[5] || !lastY) {
          pageText += item.str;
        } else {
          pageText += `\n${item.str}`;
        }
        lastY = item.transform[5];
      }
      extracted += `\n\n${pageText}`;
    }

    doc.destroy();

    if (!extracted.trim()) {
      throw new Error("Could not extract readable text from PDF.");
    }
    return extracted;
  } catch (error) {
    if (error.message === "Could not extract readable text from PDF.") {
      throw error;
    }
    throw new Error("Invalid resume path or corrupted PDF file.");
  }
}

/**
 * Run a deterministic ATS & domain-alignment audit on extracted resume text.
 */
export function analyzeResume(text, options = {}) {
  const raw = String(text || "");
  const lower = raw.toLowerCase();
  const domain = options.domain || "Full Stack";
  const domainProfile = getDomainProfile(domain);

  const words = raw.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const sectionChecks = {
    email: /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(raw),
    phone: /(\+?\d[\d\s\-()]{7,}\d)/.test(raw),
    links: /(github\.com|linkedin\.com|https?:\/\/)/i.test(raw),
    education: /\b(education|b\.?tech|b\.?e\.?|bachelor|master|university|college|gpa|cgpa)\b/i.test(raw),
    experience: /\b(experience|internship|intern|employment|work history|worked at|engineer)\b/i.test(raw),
    projects: /\b(projects?|built|portfolio)\b/i.test(raw),
    skills: /\b(skills|technologies|tech stack|tools|languages|frameworks)\b/i.test(raw)
  };

  const sectionsFound = Object.entries(sectionChecks)
    .filter(([, present]) => present)
    .map(([name]) => name);
  const sectionsMissing = Object.entries(sectionChecks)
    .filter(([, present]) => !present)
    .map(([name]) => name);

  const allDomainSkills = [...domainProfile.coreSkills, ...domainProfile.bonusSkills];
  const matchedSkills = allDomainSkills.filter((skill) => {
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i").test(lower);
  });

  const missingCoreSkills = domainProfile.coreSkills.filter(
    (skill) => !matchedSkills.includes(skill)
  );

  const matchedActionVerbs = ACTION_VERBS.filter((verb) =>
    new RegExp(`\\b${verb}\\b`, "i").test(lower)
  );

  const metricMatches = raw.match(/\b\d+(\.\d+)?(%|x|\+|k|ms|s|users|requests)?\b/gi) || [];
  const quantifiableMatches = raw.match(/\b\d+(\.\d+)?(%|x|\+|k)\b/gi) || [];

  let score = 0;
  const strengths = [];
  const improvements = [];

  // 1. Contact & essential sections (up to 35 pts)
  const sectionScore = Math.round((sectionsFound.length / Object.keys(sectionChecks).length) * 35);
  score += sectionScore;
  if (sectionsMissing.length === 0) {
    strengths.push("All key ATS resume sections and contact details are present.");
  } else {
    improvements.push(`Add or clarify missing sections: ${sectionsMissing.join(", ")}.`);
  }

  // 2. Domain skill match (up to 35 pts)
  const coreMatchedCount = domainProfile.coreSkills.filter((s) => matchedSkills.includes(s)).length;
  const coreRatio = domainProfile.coreSkills.length > 0
    ? coreMatchedCount / domainProfile.coreSkills.length
    : 0;
  const skillScore = Math.round(Math.min(1, coreRatio * 1.15) * 35);
  score += skillScore;

  if (coreMatchedCount >= Math.ceil(domainProfile.coreSkills.length * 0.6)) {
    strengths.push(`Strong ${domain} keyword alignment (${matchedSkills.length} relevant skills detected).`);
  } else {
    improvements.push(
      `Include more ${domain} keywords where accurate (e.g., ${missingCoreSkills.slice(0, 5).join(", ")}).`
    );
  }

  // 3. Action verbs & measurable impact (up to 20 pts)
  const verbScore = Math.min(10, matchedActionVerbs.length * 2);
  const impactScore = Math.min(10, quantifiableMatches.length * 3);
  score += verbScore + impactScore;

  if (matchedActionVerbs.length >= 4) {
    strengths.push(`Uses strong engineering action verbs (${matchedActionVerbs.slice(0, 5).join(", ")}).`);
  } else {
    improvements.push("Start bullet points with strong action verbs (Built, Optimized, Reduced, Automated).");
  }

  if (quantifiableMatches.length >= 2) {
    strengths.push(`Includes quantifiable impact metrics (${quantifiableMatches.slice(0, 4).join(", ")}).`);
  } else {
    improvements.push("Add measurable impact numbers (e.g., 'Reduced API latency by 35%', 'Served 2k+ users').");
  }

  // 4. Resume length / density (up to 10 pts)
  if (wordCount >= 220 && wordCount <= 850) {
    score += 10;
    strengths.push(`Optimal resume length (${wordCount} words — concise 1-page ATS range).`);
  } else if (wordCount >= 120 && wordCount <= 1200) {
    score += 6;
    if (wordCount < 220) {
      improvements.push("Resume looks brief — elaborate on project architecture and impact.");
    } else {
      improvements.push("Trim redundant wording to keep the resume crisp (ideal: 350-750 words).");
    }
  } else {
    score += 2;
    improvements.push(
      wordCount < 120
        ? "Resume text is very short; ensure your projects, skills, and experience are detailed."
        : "Resume is too long; condense into high-impact bullet points."
    );
  }

  return {
    score: Math.min(100, score),
    domain,
    wordCount,
    sectionsFound,
    sectionsMissing,
    matchedSkills,
    missingCoreSkills,
    actionVerbCount: matchedActionVerbs.length,
    quantifiableCount: quantifiableMatches.length,
    numericMentions: metricMatches.length,
    strengths,
    improvements
  };
}

/**
 * Compare resume text against a Job Description and compute keyword alignment.
 */
export function matchJobDescription(resumeText, jdText) {
  const resumeLower = String(resumeText || "").toLowerCase();
  const jdRaw = String(jdText || "");
  const jdLower = jdRaw.toLowerCase();

  if (!resumeLower.trim() || !jdLower.trim()) {
    throw new Error("Both resume text and job description text are required.");
  }

  const jdTechKeywords = ALL_KNOWN_TECH.filter((skill) => {
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i").test(jdLower);
  });

  const extraWords = (jdLower.match(/\b[a-z][a-z0-9+#.-]{2,}\b/g) || [])
    .filter((w) => !STOPWORDS.has(w) && !jdTechKeywords.includes(w));

  const freq = {};
  extraWords.forEach((w) => {
    freq[w] = (freq[w] || 0) + 1;
  });

  const topExtraKeywords = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, Math.max(0, 12 - jdTechKeywords.length))
    .map(([word]) => word);

  const targetKeywords = [...new Set([...jdTechKeywords, ...topExtraKeywords])];
  const matchedKeywords = targetKeywords.filter((kw) => {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i").test(resumeLower);
  });
  const missingKeywords = targetKeywords.filter((kw) => !matchedKeywords.includes(kw));

  const matchPercent = targetKeywords.length > 0
    ? Math.round((matchedKeywords.length / targetKeywords.length) * 100)
    : 0;

  const tips = [];
  if (missingKeywords.length > 0) {
    tips.push(`Add genuine experience/projects mentioning: ${missingKeywords.slice(0, 6).join(", ")}.`);
  }
  if (matchPercent >= 75) {
    tips.push("Strong JD alignment! Tailor your top summary and 2 bullet points directly to this role.");
  } else if (matchPercent >= 50) {
    tips.push("Moderate fit — mirror the exact terminology from the JD in your Skills and Projects sections.");
  } else {
    tips.push("Low keyword overlap — customize your resume bullets for this specific job before applying.");
  }

  return {
    matchPercent,
    totalKeywords: targetKeywords.length,
    matchedKeywords,
    missingKeywords,
    tips
  };
}
