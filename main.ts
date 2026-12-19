// Entry builder: writes the judged Node.js program to /output/entry.txt.
// The inner program keeps the first record per id, sorts survivors by
// ascending numeric id, and preserves every field of each survivor.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// Keep first record per id, sort by numeric id, preserve all fields.
const { readFileSync } = require("node:fs");
const records = JSON.parse(readFileSync(0, "utf8"));
const seen = new Set(), kept = [];
for (const r of records)
  if (!seen.has(r.id)) { seen.add(r.id); kept.push(r); } // first wins
kept.sort((a, b) => (a.id > b.id) - (a.id < b.id)); // sign-safe numeric sort
process.stdout.write(JSON.stringify(kept));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program, "utf8");
