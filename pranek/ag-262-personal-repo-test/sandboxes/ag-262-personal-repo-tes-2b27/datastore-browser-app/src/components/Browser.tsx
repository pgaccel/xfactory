"use client";
import { useState } from "react";
import type { Selection } from "@/lib/client/types";
import SourceForm from "./SourceForm";
import Preview from "./Preview";
import QueryPanel from "./QueryPanel";

// Main screen: source form on the left, table preview and SQL editor on the right.
export default function Browser() {
  const [selected, setSelected] = useState<Selection | null>(null);
  const [tab, setTab] = useState<"preview" | "query">("preview");

  function open(s: Selection) {
    setSelected(s);
    setTab("preview");
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <SourceForm onOpen={open} />
      </aside>
      <main className="main">
        <div className="tabs">
          <button type="button" className={tab === "preview" ? "primary" : ""} onClick={() => setTab("preview")}>Table preview</button>
          <button type="button" className={tab === "query" ? "primary" : ""} onClick={() => setTab("query")}>SQL query</button>
        </div>
        {tab === "preview" && (selected ? <Preview selection={selected} /> : <p className="muted">Enter a catalog, schema and table in the sidebar and open it to see its columns and a sample.</p>)}
        {tab === "query" && (selected ? <QueryPanel catalog={selected.catalog} schema={selected.schema} /> : <p className="muted">Enter a catalog and schema in the sidebar first; queries run against them.</p>)}
      </main>
    </div>
  );
}
