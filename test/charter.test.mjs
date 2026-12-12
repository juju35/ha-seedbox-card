// The ha-* charter: no filled button. A button is outlined on a see-through face; the main action and an active one
// show by an accent outline and icon, never by a filled background (a light accent tint on hover only). Tiles 10 px.
import assert from "node:assert/strict";
import { test } from "node:test";
import { source } from "./source.mjs";

const CSS = source.replace(/\/\*[\s\S]*?\*\//g, "");
const RULES = [...CSS.matchAll(/([^{}`;]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim().replace(/\s+/g, " "), m[2]]);
const rule = (sel) => RULES.filter(([s]) => s.split(",").map((x) => x.trim()).includes(sel)).map(([, d]) => d).join(";");
const FILLED = /background(?:-color)?:\s*(?!\s|transparent|none|color-mix\(in srgb, var\([^)]*\)\s*(?:[0-8]|10)%, transparent\))[^;]+/;
const OUTLINE = /border: 1px solid color-mix\(in srgb, var\(--primary-text-color[^)]*\) 18%, transparent\)/;

test("charter: no filled button, tiles with a 10 px radius", () => {
  const buttons = RULES.filter(([s]) => /\.btn\b|\.act\b/.test(s) && !/focus/.test(s));
  assert.ok(buttons.length, "button rules found");
  for (const [sel, decl] of buttons) assert.doesNotMatch(decl, FILLED, sel);
  for (const sel of [".act", ".modal-actions .btn"]) {
    assert.match(rule(sel), /background: transparent/, sel);
    assert.match(rule(sel), OUTLINE, sel);
    assert.match(rule(sel), /border-radius: 18px/, sel);
  }
  for (const sel of [".act.on", ".modal-actions .btn.primary"]) assert.match(rule(sel), /border-color: color-mix\(in srgb, var\(--sb-accent\) 60%, transparent\)/, sel);
  for (const sel of [".speed", ".count-tile"]) assert.match(rule(sel), /border-radius: 10px/, sel);
});
