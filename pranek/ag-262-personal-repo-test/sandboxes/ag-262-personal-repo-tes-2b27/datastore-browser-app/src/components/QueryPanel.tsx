"use client";
import { useState, type KeyboardEvent } from "react";
import { postJson } from "@/lib/client/api";
import type { QueryResult } from "@/lib/client/types";
import ResultGrid from "./ResultGrid";

type Props = { catalog: string; schema: string };

// SQL editor: read-only statements, Ctrl/Cmd+Enter runs, up to 500 rows shown.
export default function QueryPanel({ catalog, schema }: Props) {
  const [sql, setSql] = useState("");
  const [result, setResult] = useState<QueryResult | null>(null);
  const [error, setError] = useState("");
  const [running, setRunning] = useState(false);

  async function run() {
    if (running) return;
    setRunning(true);
    setError("");
    try {
      const r = await postJson<QueryResult>("api/query", { sql, catalog, schema });
      setResult(r);
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : "Query failed");
    } finally {
      setRunning(false);
    }
  }

  function onKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      run();
    }
  }

  return (
    <section className="card">
      <div className="muted">Running against {catalog}.{schema} · Read-only: SELECT, WITH, SHOW, DESCRIBE, EXPLAIN, VALUES</div>
      <textarea
        className="sql"
        aria-label="SQL query"
        value={sql}
        placeholder="SELECT * FROM ... LIMIT 100"
        onChange={(e) => setSql(e.target.value)}
        onKeyDown={onKey}
      />
      <div className="row">
        <button type="button" className="primary" onClick={run} disabled={running}>
          {running ? "Running…" : "Run query"}
        </button>
        <span className="muted">Ctrl/Cmd+Enter</span>
      </div>
      {error && <div className="error">{error}</div>}
      {result && <ResultGrid result={result} />}
    </section>
  );
}
