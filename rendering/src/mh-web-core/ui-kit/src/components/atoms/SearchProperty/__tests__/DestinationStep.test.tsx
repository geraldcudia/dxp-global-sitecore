import test from "node:test";
import assert from "node:assert/strict";
import { DestinationStep } from "../DestinationStep";

test("DestinationStep is exported as a function", () => {
  assert.equal(typeof DestinationStep, "function");
});
