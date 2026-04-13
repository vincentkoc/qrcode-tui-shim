import test from "node:test";
import assert from "node:assert/strict";

const mod = await import("../dist/index.js");

test("re-exports render helpers", async () => {
  assert.equal(typeof mod.renderTerminal, "function");
  assert.equal(typeof mod.renderSvg, "function");

  const svg = await mod.renderSvg("https://openclaw.ai");
  assert.match(svg, /<svg/i);
});
