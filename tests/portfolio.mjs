import test from "node:test";
import assert from "node:assert/strict";
import { apply, seed } from "../projects/domain.js";
import { run } from "../app/store.js";
const fresh = seed("oak");
const pay = { type: "pay", id: 4104, version: 0 };
test("Payment updates both records atomically", () => {
  const s = apply(fresh, pay);
  assert.equal(s.balance, 31350);
  assert.equal(s.entries[0].delta, -18000);
  assert.throws(() => apply(s, { ...pay, version: 1 }), /already paid/);
  assert.throws(() => apply(s, pay), /changed/);
});
test("Reject fractional cents, negatives and overdrafts", () => {
  for (const amount of [0, 1.5, -80, 49351])
    assert.throws(() =>
      apply(fresh, { type: "move", amount, label: "Meal", version: 0 }),
    );
});
test("Reconcile missing, duplicate, matched and orphan records", () => {
  const s = apply(fresh, {
    type: "match",
    text: "4101,3250\n4102,8000\n4102,8000\n4142,500",
    version: 0,
  });
  assert.deepEqual(
    s.report.toSorted((a, b) => a.id - b.id).map((r) => r.status),
    ["Matched", "Duplicate", "Missing", "Unlinked"],
  );
  assert.equal(fresh.report[1].status, "Mismatch");
});
test("Incident cannot skip investigation", () =>
  assert.throws(() =>
    apply(fresh, {
      type: "advance",
      id: 3,
      label: "done",
      stage: 1,
      version: 0,
    }),
  ));
test("All vehicle checks are mandatory for release", () => {
  for (const checks of [
    [true, true, false],
    [false, true, true],
    [true, false, true],
  ])
    assert.equal(
      apply(fresh, { type: "inspect", checks, id: 0, version: 0 }).units[0]
        .history[0].result,
      "Hold",
    );
});
test("Concurrent requests commit once and isolate workspaces", async () => {
  const id = crypto.randomUUID();
  const batch = await Promise.allSettled([
    run(id, "oak", pay),
    run(id, "oak", pay),
  ]);
  assert.equal(batch.filter((r) => r.status === "fulfilled").length, 1);
  assert.equal((await run(id, "oak")).balance, 31350);
  assert.equal((await run(id, "bay")).version, 0);
  assert.equal((await run(crypto.randomUUID(), "oak")).version, 0);
  const db = await globalThis.portfolioDB;
  await (db.close ? db.close() : db.end());
});
