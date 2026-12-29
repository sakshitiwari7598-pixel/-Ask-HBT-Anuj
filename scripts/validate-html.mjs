import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const scripts = [...html.matchAll(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script\\s*>/gi)];
let checked = 0;
let failed = 0;

for (let i = 0; i < scripts.length; i++) {
  const [, attributes = "", source = ""] = scripts[i];
  if (!source.trim() || /\\bsrc\\s*=/.test(attributes)) continue;
  checked++;
  try {
    execFileSync(process.execPath, ["--check", "--input-type=module"], {
      input: source,
      stdio: ["pipe", "pipe", "pipe"]
    });
  } catch (error) {
    failed++;
    const detail = error.stderr?.toString() || error.message;
    process.stderr.write("Inline script #" + (i + 1) + " failed syntax validation:\\n" + detail + "\\n");
  }
}

if (failed) {
  process.stderr.write("\\nValidation failed: " + failed + " of " + checked + " inline scripts contain syntax errors.\\n");
  process.exit(1);
}

console.log("Validated " + checked + " inline JavaScript blocks in index.html.\\n");