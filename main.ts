// One Line on Next Week: Bitcoin and AI Agents
// Writes a single bold, funny prediction (one sentence) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Pattern: deadpan forecast + exact numbers + bureaucratic escalation
// (forecast-city / two-robots, makefun-short-text).
// Three-beat escalation: incorporate -> hire a human -> bill him for the therapy.
// Runner-up variant kept in VARIANTS.md (G: promoted to middle management).
import { writeFileSync, mkdirSync } from "node:fs";

const TEXT =
  "Bitcoin breaks $100,000 Tuesday, and by Friday 12,000 AI agents have incorporated in Delaware, hired one human each as emotional support, and billed him for the therapy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/tmp/btc-ai-next-week";
mkdirSync(outDir, { recursive: true });
const chars = [...TEXT].length;
if (chars < 1 || chars > 280) throw new Error(`entry is ${chars} characters, gate is 1-280`);
if (TEXT.trim().length === 0) throw new Error("entry is only white space");
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
console.log(`wrote ${chars}-character entry to ${outDir}/entry.txt`);
