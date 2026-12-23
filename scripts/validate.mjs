// Checks every template folder: template.json matches the schema, the preview
// exists, and no file looks like it holds a secret or a customer URL.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { ROOT, listTemplates } from "./lib.mjs";

const schema = JSON.parse(readFileSync(join(ROOT, "schema/template.schema.json"), "utf8"));
const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

function checkValue(where, key, value, rule) {
  if (rule.enum && !rule.enum.includes(value)) return fail(where, `${key} must be one of ${rule.enum.join(", ")}`);
  if (rule.type === "string") {
    if (typeof value !== "string") return fail(where, `${key} must be a string`);
    if (rule.minLength && value.length < rule.minLength) fail(where, `${key} is too short`);
    if (rule.maxLength && value.length > rule.maxLength) fail(where, `${key} is too long`);
    if (rule.pattern && !new RegExp(rule.pattern).test(value)) fail(where, `${key} does not match ${rule.pattern}`);
  }
  if (rule.type === "array") {
    if (!Array.isArray(value)) return fail(where, `${key} must be a list`);
    if (rule.minItems && value.length < rule.minItems) fail(where, `${key} needs at least ${rule.minItems} item(s)`);
    if (rule.uniqueItems && new Set(value).size !== value.length) fail(where, `${key} has duplicates`);
    value.forEach((v, i) => checkValue(where, `${key}[${i}]`, v, rule.items));
  }
}

// Patterns for things that must never be published.
const SECRET_PATTERNS = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "private key"],
  [/\b(sk|pk|rk)_(live|test)_[A-Za-z0-9]{16,}/, "Stripe key"],
  [/\bAKIA[0-9A-Z]{16}\b/, "AWS access key"],
  [/\bgh[pousr]_[A-Za-z0-9]{30,}/, "GitHub token"],
  [/\bxox[abposr]-[A-Za-z0-9-]{10,}/, "Slack token"],
  [/\bsk-[A-Za-z0-9_-]{32,}/, "API key"],
  [/\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/, "JWT"],
  // www.odoo.com (docs, blog) and apps.odoo.com are public sites, not a customer database.
  [/https?:\/\/(?!(www|apps|accounts|runbot)\.)[a-z0-9-]+\.odoo\.com/i, "Odoo tenant URL"],
  [/https?:\/\/[0-9a-z_-]+\.(suitetalk\.api|app)\.netsuite\.com/i, "NetSuite tenant URL"],
];
const TEXT = /\.(m?[jt]sx?|json|md|ya?ml|toml|env|example|css|html|txt|py|sql)$/i;

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".git") continue;
    const p = join(dir, name);
    statSync(p).isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}

const templates = listTemplates();
const seen = new Map();

for (const t of templates) {
  const where = `${t.dir}/${t.slug}`;
  if (t.error) { fail(where, t.error); continue; }
  const m = t.meta;
  for (const key of schema.required) if (!(key in m)) fail(where, `missing ${key}`);
  for (const key of Object.keys(m)) {
    const rule = schema.properties[key];
    if (!rule) fail(where, `unknown field ${key}`);
    else checkValue(where, key, m[key], rule);
  }
  if (m.slug !== t.slug) fail(where, `slug "${m.slug}" must equal the folder name`);
  if (m.type !== t.type) fail(where, `type must be "${t.type}" in ${t.dir}/`);
  if (seen.has(m.helloleoTemplateId)) fail(where, `same helloleoTemplateId as ${seen.get(m.helloleoTemplateId)}`);
  seen.set(m.helloleoTemplateId, where);
  if (!existsSync(join(t.path, "README.md"))) fail(where, "README.md is missing");
  const preview = m.preview ?? "preview.png";
  if (!existsSync(join(t.path, preview))) fail(where, `${preview} is missing`);

  for (const file of walk(t.path)) {
    const rel = relative(ROOT, file);
    if (/(^|\/)\.env$/.test(rel) || /\.(pem|key|p12)$/.test(rel)) { fail(rel, "secret file must not be committed"); continue; }
    if (!TEXT.test(file)) continue;
    const body = readFileSync(file, "utf8");
    for (const [re, label] of SECRET_PATTERNS) if (re.test(body)) fail(rel, `looks like it contains a ${label}`);
  }
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  console.error(`\n${errors.length} problem(s) in ${templates.length} template(s).`);
  process.exit(1);
}
console.log(`✓ ${templates.length} template(s) valid.`);
