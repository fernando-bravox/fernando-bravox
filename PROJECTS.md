# Payments and operations · Project guide

I build tools for teams that handle payments and day-to-day operations. These five projects share one Next.js application so you can follow a transaction from invoice to reconciliation.

**React · Next.js App Router · Node.js · PostgreSQL · Automated tests**

[Download the interactive demo](https://github.com/fernando-bravox/fernando-bravox/raw/refs/heads/main/Portfolio.html) · [Browse the source](https://github.com/fernando-bravox/fernando-bravox/tree/main/projects) · [Review tests](https://github.com/fernando-bravox/fernando-bravox/blob/main/tests/portfolio.mjs)

Open the downloaded HTML file in a desktop browser. This edition runs offline with local storage. The full-stack edition runs from the repository. Both use fictional data.

![Portfolio overview](https://raw.githubusercontent.com/fernando-bravox/fernando-bravox/main/public/Home.jpg)

## Try a payment in one minute

1. Open **Folio** at Oak Academy. Pay the $52 science lab invoice.
2. Open **Pico**. The available balance drops from $493.50 to $441.50 and the new debit includes the invoice ID.
3. Open **Tally**. Append `4105,5200` on a new line and compare. The science lab payment now matches. Change 5200 to 5100 to see a mismatch.
4. Switch to Bay School to see a separate workspace.

## Project gallery

| Project and screenshot | Implementation |
| --- | --- |
| [Pico · School wallet](https://github.com/fernando-bravox/fernando-bravox/blob/main/public/Pico.jpg) | [Integer-cent ledger](https://github.com/fernando-bravox/fernando-bravox/blob/main/projects/wallet.js) with balance history and overdraft protection |
| [Folio · Tuition billing](https://github.com/fernando-bravox/fernando-bravox/blob/main/public/Folio.jpg) | [Invoice lifecycle](https://github.com/fernando-bravox/fernando-bravox/blob/main/projects/billing.js) with atomic wallet debits and duplicate payment checks |
| [Tally · Settlement review](https://github.com/fernando-bravox/fernando-bravox/blob/main/public/Tally.jpg) | [Batch reconciliation](https://github.com/fernando-bravox/fernando-bravox/blob/main/projects/settlement.js) for missing, duplicated, unlinked and mismatched amounts |
| [Relay · Incident response](https://github.com/fernando-bravox/fernando-bravox/blob/main/public/Relay.jpg) | [Priority queue](https://github.com/fernando-bravox/fernando-bravox/blob/main/projects/incidents.js) with investigation notes and guarded transitions |
| [Axle · Fleet inspections](https://github.com/fernando-bravox/fernando-bravox/blob/main/public/Axle.jpg) | [Inspection history](https://github.com/fernando-bravox/fernando-bravox/blob/main/projects/fleet.js) with dispatch holds for incomplete checks |

## Run locally

Use Node.js 24 and npm. Clone the repository, then run these commands from its root.

```sh
npm ci
npm test
npm run build
npm start -- -H 127.0.0.1
```

Open http://127.0.0.1:3000. For development use `npm run dev`. Rebuild the portable edition with `npm run offline`.

## Engineering notes

The [Node.js endpoint](https://github.com/fernando-bravox/fernando-bravox/blob/main/app/api/demo/route.js) accepts JSON via POST /api/demo. Send `{"school":"oak"}` to initialize a workspace. Keep the visitor cookie and send `{"school":"oak","action":{"type":"pay","id":4105,"version":0}}` to pay from a fresh account.

The [storage layer](https://github.com/fernando-bravox/fernando-bravox/blob/main/app/store.js) locks the visitor and school row inside a transaction. Version checks reject stale writes. A payment updates both the invoice and the wallet in one commit. A single JSONB snapshot simplifies the demo but serializes unrelated edits within a workspace.

By default the server uses embedded PostgreSQL via PGlite in memory. Restarting clears the demo. Set DATABASE_URL to a dedicated PostgreSQL database for persistent storage. The database user needs permission to create the workspaces table. Run tests against disposable data only.

These are portfolio prototypes. School switching illustrates data partitioning. The visitor cookie is anonymous and there is no staff authorization, real payment processing or live monitoring. Before handling real funds, add authenticated school membership, role policies, normalized accounting records, provider verification, rate limits and retention controls.
