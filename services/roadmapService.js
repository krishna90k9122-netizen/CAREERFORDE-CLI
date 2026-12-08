import { getDomainProfile } from "../config/domains.js";

/**
 * Generate a personalized multi-phase career roadmap tailored to domain, dream company, and skill gaps.
 */
export function buildPersonalizedRoadmap(user = {}) {
  const domain = user?.domain || "Full Stack";
  const profile = getDomainProfile(domain);
  const missingSkills = user?.resume?.analysis?.missingCoreSkills || [];
  const dreamCompany = user?.dreamCompany;
  const experienceLevel = user?.experienceLevel || "Student / Fresher";

  const phases = profile.roadmap.map((step) => ({
    phase: step.phase,
    items: [...step.items]
  }));

  if (missingSkills.length > 0) {
    phases[0].items.unshift(
      `Close resume skill gaps first: ${missingSkills.slice(0, 4).join(", ")}`
    );
  }

  if (!user?.github) {
    phases[1].items.push("Connect your GitHub profile and pin your top 3 original repositories");
  }

  if (dreamCompany) {
    phases[2].items.push(
      `Research ${dreamCompany}'s engineering blog, tech stack, and past ${profile.targetRole} interview loops`
    );
  }

  return {
    domain,
    targetRole: profile.targetRole,
    experienceLevel,
    dreamCompany: dreamCompany || "Top Tech Companies",
    focusSkills: missingSkills.length > 0 ? missingSkills.slice(0, 5) : profile.coreSkills.slice(0, 5),
    phases
  };
}
