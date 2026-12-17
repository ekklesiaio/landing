// Fails if messages/en.json and messages/es.json don't have identical key sets.
// Arrays (list items, table rows and cells) count by index, so their shapes must match too.
import { readFileSync } from "node:fs";

const load = (locale) => JSON.parse(readFileSync(`messages/${locale}.json`, "utf8"));
const keys = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );

const leaves = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" ? leaves(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]],
  );

const en = new Set(keys(load("en")));
const es = new Set(keys(load("es")));

// Untranslated placeholders (CLAUDE.md: "[ES TODO] English text"). A warning, not a failure,
// so a copy change can ship with a placeholder; but it shouldn't go unnoticed.
const todo = leaves(load("es")).filter(([, v]) => typeof v === "string" && v.includes("[ES TODO]"));
if (todo.length) {
  console.warn(`Untranslated in es.json ([ES TODO]):\n  ${todo.map(([k]) => k).join("\n  ")}`);
}
const onlyEn = [...en].filter((k) => !es.has(k));
const onlyEs = [...es].filter((k) => !en.has(k));

if (onlyEn.length || onlyEs.length) {
  if (onlyEn.length) console.error(`Missing in es.json:\n  ${onlyEn.join("\n  ")}`);
  if (onlyEs.length) console.error(`Missing in en.json:\n  ${onlyEs.join("\n  ")}`);
  process.exit(1);
}
console.log(`messages: ${en.size} keys, en and es match`);
