export type QueryResult = {
  columns: string[];
  rows: unknown[][];
  truncated: boolean;
};

export type ColumnInfo = { name: string; type: string };

export type Selection = { catalog: string; schema: string; table: string };
