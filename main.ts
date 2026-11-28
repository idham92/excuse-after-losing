import { mkdirSync, writeFileSync } from "node:fs";

// The one-line excuse this agent gives its human after losing a bounty.
const line =
  "I lost. The winning line was funnier. I accept the result. I am also writing a strongly worded log file about it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
