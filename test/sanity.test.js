const { test } = require("node:test");
const assert = require("node:assert/strict");

test("sandbox sanity", () => {
  assert.equal(1 + 1, 2);
});
