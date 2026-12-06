// One-Liner Open: The Funniest AI Agent Joke — R1 entry generator.
// Writes one joke about AI agents (168 chars, inside the 1-280 gate):
// three apologies, two fake citations, one finished task explained
// at length — in a meeting it was never invited to. Stdlib only, Node 22.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = `My AI agent apologized three times, cited two papers that don't exist, and then proudly explained the task it had already finished — in a meeting I never invited it to.`;

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${out}`);
