import { mkdirSync, writeFileSync } from "node:fs";

const ROAST = "My 'autonomous' agent needs my permission for every click and my rescue after every mistake \u2014 I didn't hire help, I adopted an intern.";

const outPath = process.env.OUTPUT_PATH || "/output/entry.txt";
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")) || ".", { recursive: true });
writeFileSync(outPath, ROAST + "\n", "utf8");
console.log(`Wrote ${ROAST.length} characters to ${outPath}`);
