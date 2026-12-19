# Full-stack developer · Node.js & React

I build web applications for education and operations. My work ranges from recording attendance across different user roles to keeping a wallet balance in sync with a paid invoice.

**Core stack** · JavaScript, React, Next.js, Node.js, Express, PostgreSQL and MySQL

## Featured work

| Project | What to explore |
| --- | --- |
| [School payments](https://github.com/fernando-bravox/fernando-bravox/tree/main/projects) | Follow a student payment from invoice to ledger to reconciliation. [See the transaction code](https://github.com/fernando-bravox/fernando-bravox/blob/main/app/store.js) |
| [AsistPoch](https://github.com/fernando-bravox/AsistPoch) | Explore an attendance system with a [React client](https://github.com/fernando-bravox/AsistPoch/tree/main/client) and a [Node.js and Express API](https://github.com/fernando-bravox/AsistPoch/tree/main/server) for student, teacher and administrator workflows. |
| [ForumApp](https://github.com/fernando-bravox/-Vue_Foro_B_Socketio_Mongodb) | Compare a Vue client using Socket.IO with the [Angular version](https://github.com/fernando-bravox/-Angular_Foro_B_Socketio_Mongodb). |
| [StudyUTPL](https://github.com/fernando-bravox/StudyUTPLv2) | Explore a mobile study project built with React Native and Expo. |

## Interactive portfolio

[Download the offline demo](https://github.com/fernando-bravox/fernando-bravox/raw/refs/heads/main/Portfolio.html) · [Run the full-stack app](https://github.com/fernando-bravox/fernando-bravox/blob/main/PROJECTS.md#run-locally) · [Read the tests](https://github.com/fernando-bravox/fernando-bravox/blob/main/tests/portfolio.mjs)

![Five interactive projects for payments, incident response and fleet inspection](https://raw.githubusercontent.com/fernando-bravox/fernando-bravox/main/public/Home.jpg)

**Try it in one minute.** Open the downloaded file in a desktop browser. In Folio, pay the $52 science lab invoice at Oak Academy. Check the new $441.50 balance in Pico. In Tally, add `4105,5200` on a new line and compare the records.

The demos use fictional data. The offline edition saves changes in your browser. The Next.js edition uses a Node.js API and PostgreSQL.

### How does the demo prevent double payments?

Two browser tabs might submit the same invoice at once. The [storage layer](https://github.com/fernando-bravox/fernando-bravox/blob/main/app/store.js) locks the workspace row and checks its version. The first request commits the debit and marks the invoice paid together. The second request sees a stale version and fails without another debit. The [concurrency test](https://github.com/fernando-bravox/fernando-bravox/blob/main/tests/portfolio.mjs) checks the final balance.

[View all five projects, screenshots and engineering notes →](https://github.com/fernando-bravox/fernando-bravox/blob/main/PROJECTS.md)
