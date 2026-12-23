import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const KINDS = { apps: "app", agents: "agent" };

/** Every template folder under apps/ and agents/ (archive/ is skipped). */
export function listTemplates() {
  const out = [];
  for (const [dir, type] of Object.entries(KINDS)) {
    const base = join(ROOT, dir);
    if (!existsSync(base)) continue;
    for (const slug of readdirSync(base).sort()) {
      const path = join(base, slug);
      if (!statSync(path).isDirectory()) continue;
      const file = join(path, "template.json");
      let meta = null;
      let error = null;
      try {
        meta = JSON.parse(readFileSync(file, "utf8"));
      } catch (e) {
        error = existsSync(file) ? `template.json is not valid JSON: ${e.message}` : "template.json is missing";
      }
      out.push({ dir, type, slug, path, meta, error });
    }
  }
  return out;
}
