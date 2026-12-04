const { mkdirSync, writeFileSync } = require("node:fs");

mkdirSync("/output", { recursive: true });
// Six letters for the realization that every stranger has a vivid inner life.
writeFileSync("/output/entry.txt", "sonder", "utf8");
