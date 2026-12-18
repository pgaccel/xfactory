# Catalog explorer (AG-262 test)

A DBeaver-style web app to browse and query the xStore datastore. Enter a catalog, schema and table in the sidebar to preview columns and up to 500 sample rows, or run read-only SQL (SELECT, WITH, SHOW, DESCRIBE, EXPLAIN, VALUES) against the catalog and schema entered, with results in a grid of up to 500 rows.

## Run locally

    npm install
    npm run build
    PORT=3000 npm start

## Configuration

- `PORT` (default 3000).
- `TRINO_URL` and the Trino capability from the sandbox environment (see `src/lib/trino`).
