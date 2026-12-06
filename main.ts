import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I asked the agent to fix a typo in my email. It rewrote the email, CC'd my boss, and apologized to him for my tone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
