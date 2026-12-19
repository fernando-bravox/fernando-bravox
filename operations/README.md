# Supply & Shift

Two full-stack portfolio projects for a fictional equipment workshop. Both use HTML, CSS, vanilla JavaScript and a PHP JSON API. All records are synthetic. These are independent demonstrations of common business workflows.

[Download the interactive demo](https://github.com/fernando-bravox/fernando-bravox/raw/refs/heads/main/operations/Operations.html) · [PHP API](public/api.php) · [Integration tests](test.py)

Open the downloaded file directly in a desktop browser. This portable edition uses local storage. Run the server edition below to exercise the database transactions and concurrency checks.

## Supply

![Supply purchase requests](Supply.jpg)

Review the eight hydraulic seals at $26.50 each. Approving the request moves $212 from pending value into committed spend and assigns a purchase order. Declining a request creates no purchase order.

The [PHP service](src/procurement.php) uses prepared statements and integer cents. A guarded update and purchase insert share an InnoDB transaction. The [schema](schema.sql) also enforces a unique purchase per requisition. A repeated decision returns HTTP 409.

## Shift

![Shift maintenance board](Shift.jpg)

Start work on a motor, record the diagnosis, then close the order with a resolution note. Filter by asset or status to review the work history.

The [PHP service](src/maintenance.php) talks to the Firebase Realtime Database emulator through its REST API. A submitted stage must match the stored stage. An ETag with If-Match protects the interval between reading and writing the order. Refresh to fetch another operator’s changes.

## Run the server edition

Use PHP 8.2+ with PDO MySQL and HTTP streams enabled, a dedicated MySQL 8 database, Firebase CLI, Java and Python 3. Run from the operations directory. The SQL path was exercised on MariaDB 11.8 using PDO MySQL. The Firebase path was tested on the local Realtime Database emulator.

1. Create an empty database named operations and a dedicated local user with schema and data permissions for that database. Load the tables.
   
   ```sh
   mysql -h 127.0.0.1 -u operations -p operations < schema.sql
   ```

2. Start the local emulator in its own terminal. The demo project ID and loopback address keep the integration local.

   ```sh
   firebase emulators:start --only database --project demo-workshop
   ```

3. In a Bash terminal, start PHP. Supply credentials through the environment. To change the default host or database, set MYSQL_DSN.

   ```sh
   export MYSQL_USER=operations
   read -rs -p "Local database password " MYSQL_PASSWORD
   export MYSQL_PASSWORD
   php -S 127.0.0.1:8181 -t public
   ```

4. Run `python3 test.py` in another terminal against a disposable workspace to add sample records and test both APIs. Open [Supply](http://127.0.0.1:8181/#supply) or [Shift](http://127.0.0.1:8181/#shift). Each test run adds new records.

## API examples

GET /api.php?app=supply or /api.php?app=shift lists records. POST to the same URL with Content-Type application/json. The server returns the refreshed collection. Validation errors return 422 and state conflicts return 409.

| Action | Example JSON |
| --- | --- |
| Request parts | `{"action":"create","title":"Seals","area":"Workshop","qty":8,"cents":2650}` |
| Approve | `{"action":"Approved","id":1}` |
| Open ticket | `{"action":"create","title":"Inspect drive","asset":"Motor 08","priority":"High"}` |
| Start repair | `{"action":"advance","id":"REPLACE_WITH_ORDER_ID","from":"Open","title":"Bearing noise confirmed"}` |

Run `python3 build.py` to regenerate Operations.html after editing the frontend. The local edition uses a separate browser adapter and sample data.

These demos lack production authentication, permission checks and a durable user audit trail. Keep the API and emulator on loopback and use fictional data only.
