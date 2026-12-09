import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: a spoken apology for hitting "send" only in your head, which your brain then filed as done.
const line =
  "Sorry — I hit send in my head so confidently my brain filed it under Done and took the afternoon off.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
