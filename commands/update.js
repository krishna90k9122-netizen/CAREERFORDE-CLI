import inquirer from "inquirer";
import chalk from "chalk";
import { DOMAINS, DREAM_COMPANIES, EXPERIENCE_LEVELS } from "../config/domains.js";
import { getUser, updateUser } from "../services/userService.js";
import { printHeader } from "../utils/ui.js";

const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export default async function updateProfile() {
  const user = getUser();

  if (!user) {
    console.log(chalk.red("\n❌ No user found."));
    console.log(chalk.yellow("Please run `careerforge login` first.\n"));
    return;
  }

  printHeader("✏️ Update CareerForge Profile");

  const updated = await inquirer.prompt([
    {
      type: "input",
      name: "name",
      message: "Enter Your Name:",
      default: user.name,
      validate: (input) => input.trim() !== "" || "Name cannot be empty."
    },
    {
      type: "input",
      name: "email",
      message: "Enter Your Email:",
      default: user.email,
      validate: (input) => validEmail(input) || "Enter a valid email address."
    },
    {
      type: "select",
      name: "domain",
      message: "Choose Your Target Domain:",
      pageSize: 12,
      default: user.domain || DOMAINS[0],
      choices: DOMAINS
    },
    {
      type: "select",
      name: "experienceLevel",
      message: "Experience Level:",
      default: user.experienceLevel || EXPERIENCE_LEVELS[0],
      choices: EXPERIENCE_LEVELS
    },
    {
      type: "select",
      name: "dreamCompanyChoice",
      message: "Dream Company:",
      default: DREAM_COMPANIES.includes(user.dreamCompany) ? user.dreamCompany : "Custom",
      choices: DREAM_COMPANIES
    }
  ]);

  let dreamCompany = updated.dreamCompanyChoice;
  if (dreamCompany === "Custom") {
    const { customCompany } = await inquirer.prompt([
      {
        type: "input",
        name: "customCompany",
        message: "Enter Dream Company Name:",
        default: user.dreamCompany || "",
        validate: (input) => input.trim() !== "" || "Company name cannot be empty."
      }
    ]);
    dreamCompany = customCompany.trim();
  }

  const { linkedin } = await inquirer.prompt([
    {
      type: "input",
      name: "linkedin",
      message: "LinkedIn Profile URL (leave blank to clear):",
      default: user.linkedin || ""
    }
  ]);

  const finalUser = updateUser({
    name: updated.name.trim(),
    email: updated.email.trim(),
    domain: updated.domain,
    experienceLevel: updated.experienceLevel,
    dreamCompany,
    linkedin: linkedin.trim() || null
  });

  console.log(chalk.green("\n✅ Profile Updated Successfully!"));
  console.log(chalk.gray(`Updated profile for ${finalUser.name} (${finalUser.domain}).\n`));
}
