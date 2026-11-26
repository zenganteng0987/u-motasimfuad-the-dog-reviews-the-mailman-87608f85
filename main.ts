import { mkdirSync, writeFileSync } from "node:fs";

// One funny one-line review a dog gives the mailman.
// Chosen line (variant B): the toll/bribe + small triumph, dog voice,
// tight ending turn in review format.
const review =
  "I barked at the mailman for a whole year, and today he paid the toll: one biscuit, exact change, no eye contact. Five stars, would guard again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
