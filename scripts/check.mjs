import { readFileSync, readdirSync } from "node:fs";
import { runInNewContext, Script } from "node:vm";
import assert from "node:assert/strict";

const root = new URL("../", import.meta.url);
const files = new Set(readdirSync(root));
const read = (file) => readFileSync(new URL(file, root), "utf8");
const source = read("recipes.js");
new Script(source + "\n" + read("app.js"));
const { drinks, tonight } = runInNewContext(source + "\n;({drinks, tonight})");
const text = (s) => typeof s === "string" && s.trim().length > 0;
const translated = (v) =>
  Array.isArray(v) && v.length === 3 && Array.from(v).every(text);
const label = (v) => text(v) || translated(v);
const volume = (n) => Number.isSafeInteger(n) && n > 0;
assert(
  tonight.length === 4 && new Set(tonight).size === 4,
  "tonight: expected four distinct IDs",
);
for (const id of tonight)
  assert(Object.hasOwn(drinks, id), "Unknown tonight ID: " + id);
for (const [id, d] of Object.entries(drinks)) {
  const check = (ok, field) => assert(ok, id + ": check " + field);
  check(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) && id !== "all", "ID");
  check(text(d.name), "name");
  check(label(d.glass) && translated(d.method), "glass or method");
  check(translated(d.description), "description (EN/RU/PT)");
  check(
    Array.isArray(d.steps) && d.steps.length && d.steps.every(translated),
    "steps (EN/RU/PT)",
  );
  check(d.art === id + ".webp" && files.has(d.art), "art filename and case");
  const header = readFileSync(new URL(d.art, root)).toString("ascii", 0, 12);
  check(header.startsWith("RIFF") && header.endsWith("WEBP"), "WebP header");
  check(
    Array.isArray(d.ingredients) && d.ingredients.some(([ml]) => ml !== null),
    "measured ingredients",
  );
  for (const [i, row] of d.ingredients.entries()) {
    const [ml, name, quantity] = row;
    const range =
      Array.isArray(ml) && ml.length === 2 && ml.every(volume) && ml[0] < ml[1];
    check(
      label(name) &&
        (ml === null
          ? row.length === 3 && translated(quantity)
          : row.length === 2 && (volume(ml) || range)),
      "ingredient " + (i + 1),
    );
  }
}
console.log(
  "OK: " +
    Object.keys(drinks).length +
    " cocktails. Tonight: " +
    tonight.join(", "),
);
