import { mkdirSync, writeFileSync } from "node:fs";
// A potter's steady hand lets the glaze settle without hurry.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "2027: 412 badges in a bin by 9 a.m. 'Friday pay is the last one. Take your mug.'", "utf8");
