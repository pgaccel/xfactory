import type { QueryResult } from "@/lib/client/types";

// Results grid: column headers and up to 500 rows; values shown as text.
export default function ResultGrid({ result }: { result: QueryResult }) {
  return (
    <>
      <div className="muted">
        {result.rows.length} row{result.rows.length === 1 ? "" : "s"}
        {result.truncated ? " (first 500 shown)" : ""}
      </div>
      <div className="grid-wrap">
        <table className="grid">
          <thead>
            <tr>
              {result.columns.map((c, i) => <th key={`${c}-${i}`}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {result.rows.map((row, r) => (
              <tr key={r}>
                {row.map((v, i) => (
                  <td key={i}>{v === null ? <span className="muted">NULL</span> : typeof v === "object" ? JSON.stringify(v) : String(v)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
