// Fails if messages/en.json and messages/es.json don't have identical key sets.
// Arrays (list items, table rows and cells) count by index, so their shapes must match too.
import { readFileSync } from "node:fs";

const load = (locale) => JSON.parse(readFileSync(`messages/${locale}.json`, "utf8"));
// [key path, value] for every leaf string or number.
const leaves = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" ? leaves(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]],
  );

const enLeaves = leaves(load("en"));
const esLeaves = leaves(load("es"));
const en = new Set(enLeaves.map(([k]) => k));
const es = new Set(esLeaves.map(([k]) => k));

// Untranslated placeholders (CLAUDE.md: "[ES TODO] English text"). A warning, not a failure,
// so a copy change can ship with a placeholder; but it shouldn't go unnoticed.
const todo = esLeaves.filter(([, v]) => typeof v === "string" && v.includes("[ES TODO]"));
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
