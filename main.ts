import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, exactly as specified: one spoken line, 138 characters,
// no trailing newline. It is written byte-for-byte, every run alike.
const LINE =
  "In my defense the migration finished in four seconds with zero errors \u2014 it just took the whole database somewhere no backup has ever been.";

// The grader mounts its output directory at /output. A local run may
// point OUTPUT_DIR elsewhere; the default matches the sandbox.
const outDir: string = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

// Clear only the directory's contents, never the directory itself:
// the grader's /output is a mount point and removing it fails the run.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Self-check: read the file back and refuse to finish silently if what
// landed on disk is not exactly the line — wrong length, a stray newline,
// or an encoding slip must fail the run loudly instead of being graded.
const written: string = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line byte for byte");
}
if (written.length < 1 || written.length > 140 || written.includes("\n")) {
  throw new Error("entry.txt fails the 1-140 character single-line gate");
}
