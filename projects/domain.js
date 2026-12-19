import { transfer } from "./wallet.js";
import { billing } from "./billing.js";
import { reconcile } from "./settlement.js";
import { triage } from "./incidents.js";
import { inspect } from "./fleet.js";
export function seed(school) {
  const s = {
    version: 0,
    balance: 0,
    entries: [],
    bills: [],
    issues: [],
    units: ["Truck 07", "Van 12", "Bus 03", "Truck 21"].map((label, id) => ({
      label,
      id,
      history: [],
    })),
  };
  transfer(s, {
    amount: school === "oak" ? 65000 : 92500,
    label: "Opening credit",
    credit: true,
  });
  for (const [label, amount] of [
    ["Art supplies", 3250],
    ["Bus pass", 8000],
    ["Swim club", 4400],
    ["Tuition", 18000],
    ["Science lab", 5200],
  ])
    billing(s, { type: "issue", label, amount });
  for (const id of [4101, 4102, 4103]) billing(s, { type: "pay", id });
  reconcile(s, "4101,3250\n4102,7500\n4104,1000");
  for (const [label, level] of [
    ["Billing export delayed", "P3"],
    ["Repeated callback · INV-4102", "P2"],
    ["Checkout timeout · HTTP 504", "P1"],
  ])
    triage(s, { type: "alert", label, level });
  triage(s, { id: 2, stage: 0, label: "Tracing request IDs" });
  inspect(s, { id: 1, checks: [true, false, true] });
  inspect(s, { id: 2, checks: [true, true, true] });
  return s;
}
export function apply(source, a) {
  if (a.version !== source.version)
    throw Error("Workspace changed. Refresh and try again.");
  if (
    ["move", "issue", "alert", "advance"].includes(a.type) &&
    (typeof a.label !== "string" || !a.label.trim() || a.label.length > 70)
  )
    throw Error("Enter a short description.");
  const s = structuredClone(source);
  switch (a.type) {
    case "move":
      transfer(s, a);
      break;
    case "issue":
    case "pay":
      billing(s, a);
      break;
    case "match":
      reconcile(s, a.text);
      break;
    case "alert":
    case "advance":
      triage(s, a);
      break;
    case "inspect":
      inspect(s, a);
      break;
    default:
      throw Error("Unknown operation.");
  }
  s.version++;
  return s;
}
