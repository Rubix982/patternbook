// Copies the checked data file into data.js, so the page reads it as a classic script straight from disk.
//   node make_data.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "../../c044/data/bending_spoons.json");
const data = JSON.parse(readFileSync(src, "utf8"));
writeFileSync(join(here, "data.js"),
  `// Made by make_data.mjs from runs/c044/data/bending_spoons.json. Do not edit by hand.\nwindow.BS = ${JSON.stringify(data)};\n`);
console.log("data.js written from", src);
