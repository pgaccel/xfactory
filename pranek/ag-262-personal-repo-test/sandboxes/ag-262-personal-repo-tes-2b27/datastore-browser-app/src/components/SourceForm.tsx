"use client";
import { useState, type FormEvent } from "react";
import type { Selection } from "@/lib/client/types";

type Props = { onOpen: (s: Selection) => void };

// Sidebar form: catalog, schema and table are typed in by hand.
export default function SourceForm({ onOpen }: Props) {
  const [catalog, setCatalog] = useState("");
  const [schema, setSchema] = useState("");
  const [table, setTable] = useState("");
  const [error, setError] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    const s = { catalog: catalog.trim(), schema: schema.trim(), table: table.trim() };
    if (!s.catalog || !s.schema || !s.table) {
      setError("Enter catalog, schema and table.");
      return;
    }
    setError("");
    onOpen(s);
  }

  return (
    <form className="source-form" onSubmit={submit} aria-label="Table source">
      <label htmlFor="catalog">Catalog</label>
      <input id="catalog" value={catalog} onChange={(e) => setCatalog(e.target.value)} placeholder="e.g. metalake.xstore" />
      <label htmlFor="schema">Schema</label>
      <input id="schema" value={schema} onChange={(e) => setSchema(e.target.value)} placeholder="e.g. sales" />
      <label htmlFor="table">Table</label>
      <input id="table" value={table} onChange={(e) => setTable(e.target.value)} placeholder="e.g. orders" />
      {error && <div className="error">{error}</div>}
      <div className="row">
        <button type="submit" className="primary">Open</button>
      </div>
    </form>
  );
}
