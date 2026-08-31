import assert from "node:assert/strict";
import { test } from "node:test";
import { parseLeadPayload } from "./leads.ts";

test("accepts a valid contact payload", () => {
  const result = parseLeadPayload({
    source: "contact",
    name: "Alex Example",
    email: "alex@example.com",
    phone: "555-0100",
    message: "Please call back.",
  });

  assert.deepEqual(result, {
    ok: true,
    data: {
      source: "contact",
      name: "Alex Example",
      email: "alex@example.com",
      phone: "555-0100",
      message: "Please call back.",
    },
  });
});

test("accepts a valid quote payload", () => {
  const result = parseLeadPayload({
    source: "quote",
    name: "Alex Example",
    email: "alex@example.com",
    phone: "",
    message: "Need a quote.",
    projectType: "Deck",
    timeframe: "Spring",
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.source, "quote");
    assert.equal(result.data.projectType, "Deck");
    assert.equal(result.data.timeframe, "Spring");
  }
});

test("rejects a missing name", () => {
  const result = parseLeadPayload({
    source: "contact",
    name: "  ",
    email: "alex@example.com",
    phone: "",
    message: "Hello",
  });

  assert.deepEqual(result, { ok: false, error: "Name is required" });
});

test("rejects a missing email", () => {
  const result = parseLeadPayload({
    source: "contact",
    name: "Alex",
    email: "",
    phone: "",
    message: "Hello",
  });

  assert.deepEqual(result, { ok: false, error: "Email is required" });
});

test("rejects an invalid object", () => {
  const result = parseLeadPayload({ foo: 1 });
  assert.deepEqual(result, { ok: false, error: "Invalid payload" });
});
