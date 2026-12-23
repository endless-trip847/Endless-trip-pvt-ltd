#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { loadEnv } from "vite";

const temporary = process.argv.includes("--temporary");

const build = spawnSync("npm", ["run", "build"], { stdio: "inherit" });
if (build.status !== 0) process.exit(build.status ?? 1);

const env = {
  ...loadEnv("production", process.cwd(), ""),
  ...process.env,
};

const required = [
  "SUPABASE_PROJECT_ID",
  "SUPABASE_URL",
  "SUPABASE_PUBLISHABLE_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
];
const missing = required.filter((key) => !env[key]);
if (missing.length) {
  console.error(`Missing env: ${missing.join(", ")}`);
  process.exit(1);
}

const path = ".output/server/wrangler.json";
const cfg = JSON.parse(readFileSync(path, "utf8"));
cfg.name = "endless-trips";
cfg.vars = {
  SUPABASE_PROJECT_ID: env.SUPABASE_PROJECT_ID,
  SUPABASE_URL: env.SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY: env.SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_SERVICE_ROLE_KEY: env.SUPABASE_SERVICE_ROLE_KEY,
};
writeFileSync(path, JSON.stringify(cfg, null, 2));

const args = [
  "wrangler",
  "deploy",
  "--config",
  path,
  "--name",
  "endless-trips",
];
if (temporary) args.push("--temporary");

const deploy = spawnSync("npx", args, { stdio: "inherit" });
process.exit(deploy.status ?? 1);
