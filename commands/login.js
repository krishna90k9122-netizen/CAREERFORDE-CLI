import inquirer from "inquirer";
import chalk from "chalk";
import { DOMAINS, DREAM_COMPANIES, EXPERIENCE_LEVELS } from "../config/domains.js";
import { getUser, saveUser } from "../services/userService.js";
import { printHeader } from "../utils/ui.js";

const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export default async function login() {
  printHeader("🔐 CareerForge Setup & Login");

  const existing = getUser() || {};

  const answers = await inquirer.prompt([
    {
      type: "input",
      name: "name",
      message: "Enter Your Name:",
      default: existing.name || undefined,
      validate: (input) => input.trim() !== "" || "Name cannot be empty!"
    },
    {
      type: "input",
      name: "email",
      message: "Enter Your Email:",
      default: existing.email || undefined,
      validate: (input) => validEmail(input) || "Enter a valid email address!"
    },
    {
      type: "select",
      name: "domain",
      message: "Choose Your Target Domain:",
      pageSize: 12,
      default: existing.domain || DOMAINS[0],
      choices: DOMAINS
    },
    {
      type: "select",
      name: "experienceLevel",
      message: "Select Your Experience Level:",
      default: existing.experienceLevel || EXPERIENCE_LEVELS[0],
      choices: EXPERIENCE_LEVELS
    },
    {
      type: "select",
      name: "dreamCompanyChoice",
      message: "Select Your Dream Company:",
      default: DREAM_COMPANIES.includes(existing.dreamCompany) ? existing.dreamCompany : DREAM_COMPANIES[0],
      choices: DREAM_COMPANIES
    }
  ]);

  let dreamCompany = answers.dreamCompanyChoice;
  if (dreamCompany === "Custom") {
    const { customCompany } = await inquirer.prompt([
      {
        type: "input",
        name: "customCompany",
        message: "Enter Dream Company Name:",
        validate: (input) => input.trim() !== "" || "Company name cannot be empty."
      }
    ]);
    dreamCompany = customCompany.trim();
  }

  const { linkedin } = await inquirer.prompt([
    {
      type: "input",
      name: "linkedin",
      message: "LinkedIn Profile URL (optional, press Enter to skip):",
      default: existing.linkedin || ""
    }
  ]);

  const profile = {
    ...existing,
    name: answers.name.trim(),
    email: answers.email.trim(),
    domain: answers.domain,
    experienceLevel: answers.experienceLevel,
    dreamCompany,
    linkedin: linkedin.trim() || null,
    updatedAt: new Date().toISOString()
  };

  saveUser(profile);

  console.log(chalk.green.bold("\n✅ Profile Saved & Login Successful!"));
  console.log(chalk.gray("--------------------------------------------"));
  console.log(`👤 Name          : ${profile.name}`);
  console.log(`📧 Email         : ${profile.email}`);
  console.log(`💻 Domain        : ${profile.domain}`);
  console.log(`🎓 Experience    : ${profile.experienceLevel}`);
  console.log(`🎯 Dream Company : ${profile.dreamCompany}`);
  console.log(`💼 LinkedIn      : ${profile.linkedin || "Not Connected"}`);
  console.log(chalk.gray("--------------------------------------------"));
  console.log(chalk.cyan("Next: Run `careerforge resume`, `careerforge github`, or `careerforge score`.\n"));
}
