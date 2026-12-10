#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const os = require("os");

const args = process.argv.slice(2);
let targets = [];
let i = 0;
while (i < args.length) {
  if (args[i] === "--target" || args[i] === "-t") {
    targets.push(args[++i]);
  } else if (args[i] === "--claude") {
    targets.push(path.join(os.homedir(), ".claude", "skills"));
  } else if (args[i] === "--hermes") {
    targets.push(path.join(os.homedir(), ".hermes", "skills"));
  }
  i++;
}
if (targets.length === 0) {
  targets = [path.join(os.homedir(), ".claude", "skills"), path.join(os.homedir(), ".hermes", "skills")];
}

const src = path.join(__dirname, "..", "skills");
for (const t of targets) {
  fs.mkdirSync(t, { recursive: true });
  for (const cat of fs.readdirSync(src)) {
    const catDir = path.join(src, cat);
    if (!fs.statSync(catDir).isDirectory()) continue;
    for (const skill of fs.readdirSync(catDir)) {
      const skillDir = path.join(catDir, skill);
      if (!fs.statSync(skillDir).isDirectory()) continue;
      const dest = path.join(t, skill);
      fs.rmSync(dest, { recursive: true, force: true });
      fs.cpSync(skillDir, dest, { recursive: true });
    }
  }
  console.log("installed to", t);
}
