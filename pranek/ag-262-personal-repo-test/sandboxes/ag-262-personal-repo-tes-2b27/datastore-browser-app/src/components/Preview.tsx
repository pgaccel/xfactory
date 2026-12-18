"use client";
import { useEffect, useState } from "react";
import { getJson } from "@/lib/client/api";
import type { ColumnInfo, QueryResult } from "@/lib/client/types";
import type { Selection } from "@/lib/client/types";
import ResultGrid from "./ResultGrid";

type Preview = { columns: ColumnInfo[]; sample: QueryResult };

// Columns and up to 500 sample rows for the selected table.
export default function Preview({ selection }: { selection: Selection }) {
  const [data, setData] = useState<Preview | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let live = true;
    setLoading(true);
    setError("");
    setData(null);
    getJson<Preview>("api/preview", selection)
      .then((r) => live && setData(r))
      .catch((err) => live && setError(err instanceof Error ? err.message : "Preview failed"))
      .finally(() => live && setLoading(false));
    return () => {
      live = false;
    };
  }, [selection.catalog, selection.schema, selection.table]);

  return (
    <section className="card">
      <h2 style={{ fontSize: 16, margin: "0 0 4px" }}>{selection.table}</h2>
      <div className="muted">{selection.catalog}.{selection.schema}</div>
      {loading && <div className="muted">Loading…</div>}
      {error && <div className="error">{error}</div>}
      {data && (
        <>
          <h3 style={{ fontSize: 14 }}>Columns</h3>
          <table className="grid">
            <thead><tr><th>Name</th><th>Type</th></tr></thead>
            <tbody>
              {data.columns.map((c) => (
                <tr key={c.name}><td>{c.name}</td><td>{c.type}</td></tr>
              ))}
            </tbody>
          </table>
          <h3 style={{ fontSize: 14 }}>Sample</h3>
          <ResultGrid result={data.sample} />
        </>
      )}
    </section>
  );
}
