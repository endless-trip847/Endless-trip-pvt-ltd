#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const temporary = process.argv.includes("--temporary");

const build = spawnSync("npm", ["run", "build"], { stdio: "inherit" });
if (build.status !== 0) process.exit(build.status ?? 1);

const path = ".output/server/wrangler.json";
const cfg = JSON.parse(readFileSync(path, "utf8"));
cfg.name = "endless-trips";
writeFileSync(path, JSON.stringify(cfg, null, 2));

const args = ["wrangler", "deploy", "--config", path, "--name", "endless-trips"];
if (temporary) args.push("--temporary");

const deploy = spawnSync("npx", args, { stdio: "inherit" });
process.exit(deploy.status ?? 1);
