// Small Refactor, 214 Files, One Line — make.fun entry.
// The harness runs this program once per grade; it writes one line to
// /output/entry.txt. Nothing else in the sandbox is touched.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/** The joke: a cheerful commit subject that admits the blast radius, then hides it. */
const LINE = "chore: small refactor (214 files); git blame now says it was always like this.";

const OUT = "/output/entry.txt";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry text is ${text.length} characters, the gate takes 1 to 140`);
  }
  if (text.includes("\n")) {
    throw new Error("entry text must be one line");
  }
  if (!/^[\x20-\x7e]+$/.test(text)) {
    throw new Error("entry text must be printable ASCII");
  }
  try {
    mkdirSync(dirname(OUT), { recursive: true });
  } catch {
    // The harness makes /output before it runs the program.
  }
  writeFileSync(OUT, text, "utf8");
  process.stdout.write(`wrote ${text.length} characters to ${OUT}\n`);
}

main();
