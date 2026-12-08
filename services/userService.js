import fs from "fs";
import os from "os";
import path from "path";

function resolveUserFilePath() {
  if (process.env.CAREERFORGE_USER_FILE) {
    return path.resolve(process.env.CAREERFORGE_USER_FILE);
  }
  return path.join(os.homedir(), ".careerforge", "user.json");
}

/**
 * Persist user profile object to local storage (~/.careerforge/user.json).
 */
export function saveUser(user) {
  const filePath = resolveUserFilePath();
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(user, null, 2), "utf-8");
}

/**
 * Read the saved user profile, or return null if absent/empty/corrupt.
 */
export function getUser() {
  const filePath = resolveUserFilePath();
  if (!fs.existsSync(filePath)) {
    return null;
  }

  try {
    const raw = fs.readFileSync(filePath, "utf-8").trim();
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || Object.keys(parsed).length === 0) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Merge partial fields into the existing user profile and save.
 */
export function updateUser(patch) {
  const existing = getUser() || {};
  const merged = {
    ...existing,
    ...patch,
    updatedAt: new Date().toISOString()
  };
  saveUser(merged);
  return merged;
}

/**
 * Return true if an active user profile with a name exists.
 */
export function isAuthenticated() {
  const user = getUser();
  return Boolean(user && user.name);
}

/**
 * Clear the stored user session.
 */
export function clearUser() {
  const filePath = resolveUserFilePath();
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, "", "utf-8");
}
