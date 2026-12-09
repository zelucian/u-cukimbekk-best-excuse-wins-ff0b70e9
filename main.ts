import { mkdirSync, writeFileSync } from "node:fs";

// Imagining an action clearly can feel so complete that memory treats it as finished business.
// The mind logs the intention, stamps it handled, and quietly moves on to other things.
// Certainty is the trap here, because the surer you feel, the less you bother to double-check.
// That unchecked trust lets a purely mental gesture replace the real one without any alarm.
// So the excuse lands as a joke about a brain that clocked out early after its imaginary errand.
const line =
  "Sorry — I hit send in my head so confidently my brain filed it under Done and took the afternoon off.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
