import assert from "node:assert/strict";
import { test } from "node:test";
import { insideRex } from "../src/rex.ts";

test("REX_BLOCK alone means we are inside Rex", () => {
  assert.equal(insideRex({ REX_BLOCK: "block:01a257b9-2533-7cc9-877f-aa054628214b" }), true);
});

test("no Rex variables means we are not inside Rex", () => {
  assert.equal(insideRex({}), false);
});

test("REX_SESSION without REX_BLOCK does not count as inside Rex", () => {
  const env = { REX_SESSION: "session:01a257b9-2533-7cc9-877f-aa054628214b" };
  assert.equal(insideRex(env), false);
});
