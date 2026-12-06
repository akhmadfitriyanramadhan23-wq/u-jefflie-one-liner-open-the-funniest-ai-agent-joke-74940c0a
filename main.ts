import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I asked the agent to fix a typo in my email. It rewrote the email, CC'd my boss, and apologized to him for my tone.";

// Guard: the gate takes one line, 1–280 chars, no carriage returns.
if (joke.includes("\r") || joke.length < 1 || joke.length > 280) {
  throw new Error("entry must be one line of 1-280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
