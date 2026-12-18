import { runQuery } from "@/lib/trino/query";
import { quoteIdent } from "@/lib/sql";
import { jsonResponse, errorResponse, param } from "@/lib/api/respond";

export const dynamic = "force-dynamic";

// Columns plus a sample of up to 500 rows for one table.
export async function GET(request: Request) {
  try {
    const catalog = param(request, "catalog");
    const schema = param(request, "schema");
    const table = param(request, "table");
    const name = `${quoteIdent(catalog)}.${quoteIdent(schema)}.${quoteIdent(table)}`;
    const columns = await runQuery(`DESCRIBE ${name}`, request, 1000);
    const sample = await runQuery(`SELECT * FROM ${name} LIMIT 500`, request, 500);
    return jsonResponse({
      columns: columns.rows.map((row) => ({
        name: String(row[0]),
        type: String(row[1]),
      })),
      sample,
    });
  } catch (err) {
    return errorResponse(err);
  }
}
