import inquirer from "inquirer";
import chalk from "chalk";
import { clearUser, isAuthenticated } from "../services/userService.js";
import { printHeader } from "../utils/ui.js";

export default async function logout() {
  printHeader("🚪 CareerForge Logout");

  if (!isAuthenticated()) {
    console.log(chalk.yellow("⚠ No active session found.\n"));
    return;
  }

  const { confirm } = await inquirer.prompt([
    {
      type: "confirm",
      name: "confirm",
      message: "Are you sure you want to logout and clear local profile data?",
      default: false
    }
  ]);

  if (!confirm) {
    console.log(chalk.yellow("\nLogout cancelled.\n"));
    return;
  }

  clearUser();
  console.log(chalk.green("\n✅ Logout Successful! Local session cleared.\n"));
}
