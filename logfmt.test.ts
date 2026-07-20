import { parse, format } from "./logfmt.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
test("roundtrip", () => {
  const rec = { level: "info", msg: "hello world", code: "200" };
  assert.deepEqual(parse(format(rec)), rec);
});
