import { runQuery } from "@/lib/trino/query";
import { checkReadOnly } from "@/lib/sql";
import { jsonResponse, errorResponse } from "@/lib/api/respond";

export const dynamic = "force-dynamic";

// Runs one read-only statement; at most 500 rows come back.
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { sql?: unknown };
    const sql = typeof body.sql === "string" ? body.sql : "";
    const problem = checkReadOnly(sql);
    if (problem) return jsonResponse({ error: problem }, 400);
    const result = await runQuery(sql.trim().replace(/;\s*$/, ""), request, 500);
    return jsonResponse(result);
  } catch (err) {
    return errorResponse(err);
  }
}
