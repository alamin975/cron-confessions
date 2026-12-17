import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry — I read '* * * * *' as 'monthly, but make it fashion': 43,200 reminders later, I've learned asterisks aren't decorative.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
