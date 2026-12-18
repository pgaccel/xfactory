import { trinoProof } from "./http";

export type QueryResult = {
  columns: string[];
  rows: unknown[][];
  truncated: boolean;
};

type TrinoPage = {
  nextUri?: string;
  columns?: { name: string }[];
  data?: unknown[][];
  error?: { message?: string };
};

const RETRYABLE = new Set([502, 503, 504]);

async function send(url: string, init: RequestInit, proof: string): Promise<TrinoPage> {
  let lastStatus = 0;
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(url, {
      ...init,
      cache: "no-store",
      headers: { ...init.headers, Authorization: `Bearer ${proof}` },
    });
    lastStatus = res.status;
    if (RETRYABLE.has(res.status) && attempt < 2) {
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
      continue;
    }
    const text = await res.text();
    try {
      const body = JSON.parse(text) as TrinoPage & { message?: string };
      if (!res.ok && !body.error) {
        throw new Error(body.message ?? `Trino request failed (HTTP ${res.status})`);
      }
      return body;
    } catch (err) {
      if (err instanceof SyntaxError) throw new Error(`Trino request failed (HTTP ${res.status})`);
      throw err;
    }
  }
  throw new Error(`Trino request failed (HTTP ${lastStatus})`);
}

// Runs SQL through the Trino REST gateway and collects up to maxRows rows.
export async function runQuery(sql: string, request: Request, maxRows = 500): Promise<QueryResult> {
  const base = process.env.TRINO_URL;
  if (!base) throw new Error("Trino is not configured for this sandbox");
  const proof = trinoProof(request);
  let page = await send(`${base}/v1/statement`, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: sql,
  }, proof);
  const columns: string[] = [];
  const rows: unknown[][] = [];
  let truncated = false;
  for (;;) {
    if (page.error) throw new Error(page.error.message ?? "Query failed");
    if (page.columns && columns.length === 0) columns.push(...page.columns.map((c) => c.name));
    for (const row of page.data ?? []) {
      if (rows.length >= maxRows) {
        truncated = true;
        break;
      }
      rows.push(row);
    }
    if (truncated || !page.nextUri) break;
    page = await send(page.nextUri, { method: "GET" }, proof);
  }
  return { columns, rows, truncated };
}
