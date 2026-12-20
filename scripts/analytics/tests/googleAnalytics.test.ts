import assert from "node:assert/strict";
import test from "node:test";
import { airportCode, routeCode } from "../../../src/lib/googleAnalytics";

test("airportCode only permits compact airport codes", () => {
  assert.equal(airportCode(" rctp "), "RCTP");
  assert.equal(airportCode("TSA"), "TSA");
  assert.equal(airportCode("Taipei"), null);
  assert.equal(airportCode("RCTP-123"), null);
});

test("routeCode emits only a pair of airport codes", () => {
  assert.equal(routeCode("rctp", "rjtt"), "RCTP-RJTT");
  assert.equal(routeCode("RCTP", "not an airport"), null);
});
