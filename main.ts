import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My AI assistant apologized for the mistake, then made the exact same mistake in the apology.";

// Local gate check, mirroring the sealed scorer: 1-160 UTF-8 chars,
// not only whitespace, and at least a few words so the line can land.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${chars} is outside the 1-160 gate`);
}
if (ENTRY.trim().split(/\s+/).length < 5) {
  throw new Error("entry is too short to be a joke");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
