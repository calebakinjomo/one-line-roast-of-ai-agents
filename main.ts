import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ROAST = "My 'autonomous' agent needs my permission for every click and my rescue after every mistake \u2014 I didn't hire help, I adopted an intern.";

// Guard: the entry must be exactly one line of 1–160 chars.
if (ROAST.length < 1 || ROAST.length > 160 || ROAST.includes("\n")) {
  throw new Error(`Invalid roast line: ${ROAST.length} chars, must be one line of 1–160 chars.`);
}

const outPath = process.env.OUTPUT_PATH || "/output/entry.txt";
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")) || ".", { recursive: true });
writeFileSync(outPath, ROAST + "\n", "utf8");

// Round-trip check: the file must read back as exactly the roast line.
if (readFileSync(outPath, "utf8").trimEnd() !== ROAST) {
  throw new Error(`Round-trip mismatch: ${outPath} does not contain the roast line.`);
}
console.log(`Wrote ${ROAST.length} characters to ${outPath}`);
