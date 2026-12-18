const READ_ONLY_START = /^(SELECT|WITH|SHOW|DESCRIBE|EXPLAIN|VALUES)\b/i;
const WRITE_WORDS = /\b(INSERT|UPDATE|DELETE|MERGE|DROP|CREATE|ALTER|TRUNCATE|GRANT|REVOKE|CALL|REFRESH|SET|USE|COMMIT|ROLLBACK|START)\b/i;

// Quote a Trino identifier (catalog names may contain dots).
export function quoteIdent(name: string): string {
  return `"${name.replace(/"/g, '""')}"`;
}

// Read-only gate: one statement, starting with a read keyword, no write verbs.
export function checkReadOnly(sql: string): string | null {
  const body = sql.trim().replace(/--[^\n]*/g, "").replace(/\/\*[\s\S]*?\*\//g, "").trim();
  if (!body) return "Write a query first.";
  const stripped = body.replace(/'(?:[^']|'')*'/g, "''").replace(/"(?:[^"]|"")*"/g, '""');
  const noTrailing = stripped.replace(/;\s*$/, "");
  if (noTrailing.includes(";")) return "Only one statement can run at a time.";
  if (!READ_ONLY_START.test(noTrailing)) {
    return "Only read-only statements are allowed: SELECT, WITH, SHOW, DESCRIBE, EXPLAIN or VALUES.";
  }
  if (WRITE_WORDS.test(noTrailing)) return "Write statements are not allowed.";
  return null;
}
