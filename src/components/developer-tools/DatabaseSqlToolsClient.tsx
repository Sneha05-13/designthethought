"use client";

import React, { useState } from "react";
import { ArrowRight, KeyRound, Plus, Trash2 } from "lucide-react";
import CodePanel from "./CodePanel";
import ToolActionBar from "./ToolActionBar";
import StatusBanner, { ToolStatusState } from "./StatusBanner";
import {
  buildSchemaSqlDdl,
  formatSql,
  generateSampleSqlInserts,
  generateSqlInsertsFromRecords,
  SchemaTable,
  SQL_SAMPLE_TEMPLATES,
  SqlFormatMode,
  sqlToJson,
  SqlValidationResult,
  validateSqlSyntax,
} from "@/lib/developer-tools/sqlTools";
import { MOCK_FIELD_TYPES } from "@/lib/developer-tools/mockJsonGenerator";

export function SqlFormatterClient({
  exampleInput,
  placeholder,
}: {
  exampleInput: string;
  placeholder: string;
}) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<SqlFormatMode>("readable");
  const [uppercase, setUppercase] = useState(true);
  const [status, setStatus] = useState<ToolStatusState>({
    tone: "idle",
    title: "Ready.",
    detail: "Paste SQL queries or load an example to format locally.",
  });

  const runFormat = (
    text: string,
    nextMode: SqlFormatMode = mode,
    nextUpper: boolean = uppercase
  ) => {
    const res = formatSql(text, nextMode, nextUpper);
    if (!res.ok) {
      setOutput("");
      setStatus({
        tone: "error",
        title: "SQL formatting error",
        detail: res.message,
        line: res.line,
      });
      return;
    }
    setOutput(res.output);
    setStatus({
      tone: "success",
      title: "SQL formatted",
      detail: `Applied ${nextMode} layout${nextUpper ? " with uppercase keywords" : ""}.`,
    });
  };

  return (
    <div className="space-y-4">
      <ToolActionBar
        primaryLabel="Format SQL"
        onPrimaryAction={() => runFormat(input)}
        onLoadExample={() => {
          setInput(exampleInput);
          runFormat(exampleInput);
        }}
        onClear={() => {
          setInput("");
          setOutput("");
          setStatus({ tone: "idle", title: "Cleared." });
        }}
        copyText={output}
        copyLabel="Copy SQL"
      >
        <div className="flex flex-wrap items-center gap-3 pl-1">
          <select
            aria-label="SQL format mode"
            value={mode}
            onChange={(e) => {
              const next = e.target.value as SqlFormatMode;
              setMode(next);
              if (input.trim()) runFormat(input, next, uppercase);
            }}
            className="h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading"
          >
            <option value="readable">Readable Indented</option>
            <option value="compact">Compact Single-Line</option>
          </select>

          <label className="inline-flex items-center gap-2 text-xs font-heading font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => {
                const next = e.target.checked;
                setUppercase(next);
                if (input.trim()) runFormat(input, mode, next);
              }}
              className="accent-[#527D9D]"
            />
            <span>Uppercase keywords</span>
          </label>
        </div>
      </ToolActionBar>

      <StatusBanner status={status} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <CodePanel
          id="sql-fmt-in"
          label="SQL Input"
          value={input}
          onChange={setInput}
          placeholder={placeholder}
        />
        <CodePanel
          id="sql-fmt-out"
          label="Formatted SQL"
          value={output}
          readOnly
          placeholder="Formatted SQL output will appear here..."
        />
      </div>
    </div>
  );
}

export function SqlValidatorClient({
  exampleInput,
  placeholder,
}: {
  exampleInput: string;
  placeholder: string;
}) {
  const [input, setInput] = useState("");
  const [report, setReport] = useState<SqlValidationResult | null>(null);
  const [status, setStatus] = useState<ToolStatusState>({
    tone: "idle",
    title: "Client-side syntax checker.",
    detail:
      "Checks quotes, balanced parentheses, and common SQL clause patterns locally—not a live database execution engine.",
  });

  const runValidate = (text: string) => {
    const res = validateSqlSyntax(text);
    setReport(res);
    if (!res.valid) {
      setStatus({
        tone: "error",
        title: "SQL syntax issues detected",
        detail: res.errors[0],
      });
      return;
    }
    setStatus({
      tone: "success",
      title: `No lexical/structural syntax errors (${res.statementType})`,
      detail:
        res.warnings.length > 0
          ? `${res.warnings.length} advisory note(s) shown on the right.`
          : "Quotes, parentheses, and primary clauses look well-formed.",
    });
  };

  return (
    <div className="space-y-4">
      <ToolActionBar
        primaryLabel="Validate SQL"
        onPrimaryAction={() => runValidate(input)}
        onLoadExample={() => {
          setInput(exampleInput);
          runValidate(exampleInput);
        }}
        onClear={() => {
          setInput("");
          setReport(null);
          setStatus({
            tone: "idle",
            title: "Cleared.",
            detail: "Paste SQL to check syntax locally.",
          });
        }}
      />

      <StatusBanner status={status} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7">
          <CodePanel
            id="sql-val-in"
            label="SQL Query"
            value={input}
            onChange={setInput}
            placeholder={placeholder}
          />
        </div>

        <div className="lg:col-span-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] p-5 space-y-4">
          <h2 className="font-heading text-xs uppercase tracking-[0.08em] font-bold">
            Syntax Diagnostics
          </h2>

          {report ? (
            <div className="space-y-3 text-sm">
              <div className="text-xs font-mono text-[#687A89] dark:text-[#9BB0C2]">
                Detected Statement:{" "}
                <strong className="text-[#283D50] dark:text-[#EAF2F8]">
                  {report.statementType}
                </strong>
              </div>

              {report.errors.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-xs font-heading font-bold text-rose-700 dark:text-rose-300">
                    Errors ({report.errors.length})
                  </div>
                  <ul className="list-disc pl-5 text-xs space-y-1 text-rose-800 dark:text-rose-200">
                    {report.errors.map((e, i) => (
                      <li key={i}>{e}</li>
                    ))}
                  </ul>
                </div>
              )}

              {report.warnings.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-xs font-heading font-bold text-amber-700 dark:text-amber-300">
                    Warnings ({report.warnings.length})
                  </div>
                  <ul className="list-disc pl-5 text-xs space-y-1 text-amber-800 dark:text-amber-200">
                    {report.warnings.map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}

              {report.valid && report.warnings.length === 0 && (
                <p className="text-xs text-emerald-700 dark:text-emerald-300">
                  No structural syntax errors or safety warnings detected.
                </p>
              )}
            </div>
          ) : (
            <p className="text-xs text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
              This browser utility verifies quotes, comment blocks, balanced parentheses, commas, and clause structure locally without executing SQL on a database server.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function SqlToJsonClient({
  exampleInput,
  placeholder,
}: {
  exampleInput: string;
  placeholder: string;
}) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<ToolStatusState>({
    tone: "idle",
    title: "Ready.",
    detail: "Paste SQL INSERT statements or pipe-delimited table text.",
  });

  const runConvert = (text: string) => {
    const res = sqlToJson(text);
    if (!res.ok) {
      setOutput("");
      setStatus({ tone: "error", title: "Conversion failed", detail: res.message });
      return;
    }
    setOutput(res.json);
    setStatus({
      tone: "success",
      title: "Converted to JSON",
      detail: `Parsed ${res.rowCount} records from ${res.sourceFormat}.`,
    });
  };

  return (
    <div className="space-y-4">
      <ToolActionBar
        primaryLabel="Convert SQL to JSON"
        onPrimaryAction={() => runConvert(input)}
        onLoadExample={() => {
          setInput(exampleInput);
          runConvert(exampleInput);
        }}
        onClear={() => {
          setInput("");
          setOutput("");
          setStatus({ tone: "idle", title: "Cleared." });
        }}
        copyText={output}
        copyLabel="Copy JSON"
        downloadContent={output}
        downloadFilename="sql-converted.json"
        downloadMimeType="application/json;charset=utf-8"
      />

      <StatusBanner status={status} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <CodePanel
          id="sql-json-in"
          label="SQL INSERT or Table Input"
          value={input}
          onChange={setInput}
          placeholder={placeholder}
        />
        <CodePanel
          id="sql-json-out"
          label="JSON Output"
          value={output}
          readOnly
          placeholder="Converted JSON array will appear here..."
        />
      </div>
    </div>
  );
}

export function SqlInsertGeneratorClient({
  exampleInput,
  placeholder,
}: {
  exampleInput: string;
  placeholder: string;
}) {
  const [tableName, setTableName] = useState("employees");
  const [columnsRaw, setColumnsRaw] = useState("");
  const [singleBatch, setSingleBatch] = useState(true);
  const [recordsJson, setRecordsJson] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<ToolStatusState>({
    tone: "idle",
    title: "Ready.",
    detail: "Provide a JSON array of records and table name to generate escaped SQL INSERTs.",
  });

  const runGenerate = (
    jsonText: string,
    nextTable = tableName,
    nextCols = columnsRaw,
    nextBatch = singleBatch
  ) => {
    const res = generateSqlInsertsFromRecords({
      tableName: nextTable,
      columnsRaw: nextCols,
      recordsJson: jsonText,
      singleBatch: nextBatch,
    });
    if (!res.ok) {
      setOutput("");
      setStatus({ tone: "error", title: "Cannot generate SQL", detail: res.message });
      return;
    }
    setOutput(res.sql);
    setStatus({
      tone: "success",
      title: "SQL INSERT generated",
      detail: `Generated safely escaped SQL for ${res.rowCount} records into "${nextTable}".`,
    });
  };

  return (
    <div className="space-y-4">
      <ToolActionBar
        primaryLabel="Generate SQL INSERT"
        onPrimaryAction={() => runGenerate(recordsJson)}
        onLoadExample={() => {
          setRecordsJson(exampleInput);
          setTableName("employees");
          setColumnsRaw("");
          runGenerate(exampleInput, "employees", "", singleBatch);
        }}
        onClear={() => {
          setRecordsJson("");
          setOutput("");
          setColumnsRaw("");
          setStatus({ tone: "idle", title: "Cleared." });
        }}
        copyText={output}
        copyLabel="Copy SQL"
        downloadContent={output}
        downloadFilename={`${tableName || "records"}-insert.sql`}
        downloadMimeType="text/sql;charset=utf-8"
      >
        <div className="flex flex-wrap items-center gap-2.5 pl-1">
          <label htmlFor="ins-table" className="text-xs font-heading font-semibold">
            Table:
          </label>
          <input
            id="ins-table"
            type="text"
            value={tableName}
            onChange={(e) => setTableName(e.target.value)}
            className="w-28 h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
          />
          <label htmlFor="ins-cols" className="text-xs font-heading font-semibold">
            Columns:
          </label>
          <input
            id="ins-cols"
            type="text"
            value={columnsRaw}
            onChange={(e) => setColumnsRaw(e.target.value)}
            placeholder="Auto from JSON"
            className="w-36 h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
          />
          <label className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={singleBatch}
              onChange={(e) => {
                const next = e.target.checked;
                setSingleBatch(next);
                if (recordsJson.trim()) runGenerate(recordsJson, tableName, columnsRaw, next);
              }}
              className="accent-[#527D9D]"
            />
            <span>Multi-row batch</span>
          </label>
        </div>
      </ToolActionBar>

      <StatusBanner status={status} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <CodePanel
          id="sql-ins-in"
          label="Sample Records (JSON Array)"
          value={recordsJson}
          onChange={setRecordsJson}
          placeholder={placeholder}
        />
        <CodePanel
          id="sql-ins-out"
          label="Generated SQL INSERT Statements"
          value={output}
          readOnly
          placeholder="SQL INSERT statements will appear here..."
        />
      </div>
    </div>
  );
}

const INITIAL_SCHEMA_TABLES: SchemaTable[] = [
  {
    name: "users",
    columns: [
      { name: "id", type: "UUID", isPrimaryKey: true },
      { name: "email", type: "VARCHAR(255)" },
      { name: "full_name", type: "VARCHAR(120)" },
      { name: "created_at", type: "TIMESTAMP" },
    ],
  },
  {
    name: "orders",
    columns: [
      { name: "id", type: "UUID", isPrimaryKey: true },
      {
        name: "user_id",
        type: "UUID",
        isForeignKey: true,
        referencesTable: "users",
        referencesColumn: "id",
      },
      { name: "total_cents", type: "INTEGER" },
      { name: "status", type: "VARCHAR(32)" },
    ],
  },
  {
    name: "order_items",
    columns: [
      { name: "id", type: "UUID", isPrimaryKey: true },
      {
        name: "order_id",
        type: "UUID",
        isForeignKey: true,
        referencesTable: "orders",
        referencesColumn: "id",
      },
      { name: "sku", type: "VARCHAR(64)" },
      { name: "quantity", type: "INTEGER" },
    ],
  },
];

export function SchemaVisualizerClient() {
  const [tables, setTables] = useState<SchemaTable[]>(INITIAL_SCHEMA_TABLES);
  const [newTableName, setNewTableName] = useState("");
  const [activeTableIdx, setActiveTableIdx] = useState(0);

  const ddlSql = buildSchemaSqlDdl(tables);
  const activeTable = tables[activeTableIdx] || tables[0];

  const relationships = tables.flatMap((tbl) =>
    tbl.columns
      .filter((col) => col.isForeignKey && col.referencesTable)
      .map((col) => ({
        fromTable: tbl.name,
        fromColumn: col.name,
        toTable: col.referencesTable!,
        toColumn: col.referencesColumn || "id",
      }))
  );

  const addTable = () => {
    const clean = newTableName.trim().replace(/[^a-zA-Z0-9_]/g, "_");
    if (!clean) return;
    setTables((prev) => [
      ...prev,
      { name: clean, columns: [{ name: "id", type: "UUID", isPrimaryKey: true }] },
    ]);
    setActiveTableIdx(tables.length);
    setNewTableName("");
  };

  const addColumnToActive = () => {
    setTables((prev) =>
      prev.map((t, idx) =>
        idx === activeTableIdx
          ? {
              ...t,
              columns: [...t.columns, { name: `col_${t.columns.length + 1}`, type: "VARCHAR(120)" }],
            }
          : t
      )
    );
  };

  const updateColumn = (
    colIdx: number,
    patch: Partial<SchemaTable["columns"][number]>
  ) => {
    setTables((prev) =>
      prev.map((t, tIdx) =>
        tIdx === activeTableIdx
          ? {
              ...t,
              columns: t.columns.map((c, cIdx) => (cIdx === colIdx ? { ...c, ...patch } : c)),
            }
          : t
      )
    );
  };

  const removeColumn = (colIdx: number) => {
    setTables((prev) =>
      prev.map((t, tIdx) =>
        tIdx === activeTableIdx && t.columns.length > 1
          ? { ...t, columns: t.columns.filter((_, cIdx) => cIdx !== colIdx) }
          : t
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Table & Column Builder */}
        <div className="lg:col-span-5 p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold">
              Schema Builder
            </span>
            <button
              type="button"
              onClick={() => {
                setTables(INITIAL_SCHEMA_TABLES);
                setActiveTableIdx(0);
              }}
              className="text-xs font-heading font-semibold text-[#687A89] hover:text-[#283D50] cursor-pointer"
            >
              Reset Example
            </button>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newTableName}
              onChange={(e) => setNewTableName(e.target.value)}
              placeholder="New table name..."
              aria-label="New table name"
              className="flex-1 h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
            />
            <button
              type="button"
              onClick={addTable}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white text-xs font-heading font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Table</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {tables.map((t, idx) => (
              <button
                key={`${t.name}-${idx}`}
                type="button"
                onClick={() => setActiveTableIdx(idx)}
                className={`px-2.5 py-1 rounded text-xs font-mono font-semibold border cursor-pointer ${
                  idx === activeTableIdx
                    ? "border-[#527D9D] bg-[#283D50] dark:bg-[#527D9D] text-white"
                    : "border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]"
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>

          {activeTable && (
            <div className="space-y-2 pt-2 border-t border-[#DCE8F1] dark:border-[#24384A]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#527D9D] dark:text-[#7DAAC9]">
                  Editing: {activeTable.name}
                </span>
                <button
                  type="button"
                  onClick={addColumnToActive}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[11px] font-heading font-semibold cursor-pointer"
                >
                  <Plus className="w-3 h-3" aria-hidden="true" />
                  <span>Add Column</span>
                </button>
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {activeTable.columns.map((col, cIdx) => (
                  <div
                    key={cIdx}
                    className="p-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        aria-label="Column name"
                        value={col.name}
                        onChange={(e) => updateColumn(cIdx, { name: e.target.value })}
                        className="w-1/2 h-7 px-2 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] font-mono text-xs"
                      />
                      <input
                        type="text"
                        aria-label="Column type"
                        value={col.type}
                        onChange={(e) => updateColumn(cIdx, { type: e.target.value })}
                        className="w-1/2 h-7 px-2 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] font-mono text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => removeColumn(cIdx)}
                        disabled={activeTable.columns.length <= 1}
                        aria-label="Delete column"
                        className="p-1 text-[#687A89] hover:text-rose-600 disabled:opacity-30 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-[11px]">
                      <label className="inline-flex items-center gap-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(col.isPrimaryKey)}
                          onChange={(e) => updateColumn(cIdx, { isPrimaryKey: e.target.checked })}
                          className="accent-[#527D9D]"
                        />
                        <span>PK</span>
                      </label>
                      <label className="inline-flex items-center gap-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(col.isForeignKey)}
                          onChange={(e) =>
                            updateColumn(cIdx, {
                              isForeignKey: e.target.checked,
                              referencesTable: col.referencesTable || tables[0]?.name,
                              referencesColumn: col.referencesColumn || "id",
                            })
                          }
                          className="accent-[#527D9D]"
                        />
                        <span>FK</span>
                      </label>
                      {col.isForeignKey && (
                        <select
                          aria-label="Referenced table"
                          value={col.referencesTable || ""}
                          onChange={(e) =>
                            updateColumn(cIdx, {
                              referencesTable: e.target.value,
                              referencesColumn: "id",
                            })
                          }
                          className="h-6 px-1.5 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] font-mono text-[11px]"
                        >
                          {tables.map((targetTbl) => (
                            <option key={targetTbl.name} value={targetTbl.name}>
                              &rarr; {targetTbl.name}.id
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Visual Entity Diagram + Relationships */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-4">
            <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold block">
              Visual Schema Diagram ({tables.length} Tables · {relationships.length} Relations)
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tables.map((tbl) => (
                <div
                  key={tbl.name}
                  className="rounded-[8px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#FFFFFF] dark:bg-[#15212C] overflow-hidden"
                >
                  <div className="px-3.5 py-2 bg-[#283D50] dark:bg-[#1E3346] text-white font-mono text-xs font-bold flex items-center justify-between">
                    <span>{tbl.name}</span>
                    <span className="text-[10px] opacity-80">{tbl.columns.length} cols</span>
                  </div>
                  <div className="divide-y divide-[#DCE8F1] dark:divide-[#24384A] text-xs font-mono">
                    {tbl.columns.map((col, idx) => (
                      <div key={idx} className="px-3.5 py-2 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          {col.isPrimaryKey && (
                            <KeyRound className="w-3 h-3 text-amber-600 shrink-0" aria-hidden="true" />
                          )}
                          <span className="truncate font-semibold">{col.name}</span>
                          {col.isForeignKey && (
                            <span className="px-1 py-0.5 rounded bg-[#E5F1FA] dark:bg-[#172837] text-[10px] text-[#527D9D]">
                              FK
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-[#687A89] dark:text-[#9BB0C2] shrink-0">
                          {col.type}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {relationships.length > 0 && (
              <div className="pt-3 border-t border-[#DCE8F1] dark:border-[#24384A] flex flex-wrap gap-2">
                {relationships.map((rel, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-[11px]"
                  >
                    <span>
                      {rel.fromTable}.{rel.fromColumn}
                    </span>
                    <ArrowRight className="w-3 h-3 text-[#527D9D]" aria-hidden="true" />
                    <span className="font-bold text-[#527D9D] dark:text-[#7DAAC9]">
                      {rel.toTable}.{rel.toColumn}
                    </span>
                  </span>
                ))}
              </div>
            )}
          </div>

          <ToolActionBar
            primaryLabel="SQL DDL Ready"
            onPrimaryAction={() => {}}
            onLoadExample={() => setTables(INITIAL_SCHEMA_TABLES)}
            onClear={() => setTables([{ name: "table_1", columns: [{ name: "id", type: "UUID", isPrimaryKey: true }] }])}
            copyText={ddlSql}
            copyLabel="Copy SQL DDL"
            downloadContent={ddlSql}
            downloadFilename="schema.sql"
            downloadMimeType="text/sql;charset=utf-8"
          />

          <CodePanel
            id="schema-ddl-out"
            label="Exported CREATE TABLE SQL DDL"
            value={ddlSql}
            readOnly
            rows={10}
          />
        </div>
      </div>
    </div>
  );
}

export function SampleSqlDataClient() {
  const [templateKey, setTemplateKey] = useState<
    "users" | "products" | "employees" | "orders"
  >("users");
  const [tableName, setTableName] = useState(SQL_SAMPLE_TEMPLATES.users.tableName);
  const [fields, setFields] = useState<Array<{ col: string; type: string }>>(
    Object.entries(SQL_SAMPLE_TEMPLATES.users.schema).map(([col, type]) => ({
      col,
      type,
    }))
  );
  const [count, setCount] = useState(10);
  const [singleBatch, setSingleBatch] = useState(true);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<ToolStatusState>({
    tone: "idle",
    title: "Ready.",
    detail: "Select a table template or customize columns, then click Generate Sample SQL.",
  });

  const handleTemplate = (key: "users" | "products" | "employees" | "orders") => {
    const tpl = SQL_SAMPLE_TEMPLATES[key];
    setTemplateKey(key);
    setTableName(tpl.tableName);
    setFields(Object.entries(tpl.schema).map(([col, type]) => ({ col, type })));
  };

  const runGenerate = () => {
    const schemaObject: Record<string, string> = {};
    for (const f of fields) {
      if (f.col.trim()) schemaObject[f.col.trim()] = f.type;
    }
    const res = generateSampleSqlInserts({
      tableName,
      schemaObject,
      count,
      singleBatch,
    });
    if (!res.ok) {
      setOutput("");
      setStatus({ tone: "error", title: "Generation failed", detail: res.message });
      return;
    }
    setOutput(res.sql);
    setStatus({
      tone: "success",
      title: "Sample SQL generated",
      detail: `Created ${res.rowCount} varied INSERT rows for "${tableName}".`,
    });
  };

  return (
    <div className="space-y-4">
      <div className="p-3.5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] flex flex-wrap items-center gap-2">
        <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mr-2">
          Templates:
        </span>
        {(["users", "products", "employees", "orders"] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => handleTemplate(key)}
            className={`px-3 py-1.5 rounded-[6px] border text-xs font-heading font-semibold capitalize cursor-pointer ${
              templateKey === key
                ? "border-[#527D9D] bg-[#283D50] dark:bg-[#527D9D] text-white"
                : "border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]"
            }`}
          >
            {key}
          </button>
        ))}
      </div>

      <ToolActionBar
        primaryLabel="Generate Sample SQL"
        onPrimaryAction={runGenerate}
        onLoadExample={() => handleTemplate("users")}
        onClear={() => {
          setOutput("");
          setStatus({ tone: "idle", title: "Cleared." });
        }}
        copyText={output}
        copyLabel="Copy SQL"
        downloadContent={output}
        downloadFilename={`${tableName || "sample"}-seed.sql`}
        downloadMimeType="text/sql;charset=utf-8"
      >
        <div className="flex flex-wrap items-center gap-3 pl-1">
          <label htmlFor="sql-sample-table" className="text-xs font-heading font-semibold">
            Table:
          </label>
          <input
            id="sql-sample-table"
            type="text"
            value={tableName}
            onChange={(e) => setTableName(e.target.value)}
            className="w-28 h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
          />
          <label htmlFor="sql-sample-count" className="text-xs font-heading font-semibold">
            Rows:
          </label>
          <input
            id="sql-sample-count"
            type="number"
            min={1}
            max={200}
            value={count}
            onChange={(e) => setCount(Number(e.target.value) || 1)}
            className="w-20 h-8 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
          />
          <label className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={singleBatch}
              onChange={(e) => setSingleBatch(e.target.checked)}
              className="accent-[#527D9D]"
            />
            <span>Batch VALUES</span>
          </label>
        </div>
      </ToolActionBar>

      <StatusBanner status={status} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold">
              Column Mapping ({fields.length})
            </span>
            <button
              type="button"
              onClick={() =>
                setFields((p) => [...p, { col: `field_${p.length + 1}`, type: "text" }])
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Column</span>
            </button>
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {fields.map((f, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  aria-label={`Column name ${idx + 1}`}
                  value={f.col}
                  onChange={(e) =>
                    setFields((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, col: e.target.value } : item))
                    )
                  }
                  className="w-1/2 h-8 px-2 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
                />
                <select
                  aria-label={`Field type ${idx + 1}`}
                  value={f.type}
                  onChange={(e) =>
                    setFields((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, type: e.target.value } : item))
                    )
                  }
                  className="w-1/2 h-8 px-2 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs"
                >
                  {MOCK_FIELD_TYPES.map((ft) => (
                    <option key={ft.id} value={ft.id}>
                      {ft.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() =>
                    setFields((prev) =>
                      prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev
                    )
                  }
                  aria-label="Remove column"
                  className="p-1 text-[#687A89] hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <CodePanel
            id="sql-sample-out"
            label="Generated SQL INSERT Script"
            value={output}
            readOnly
            placeholder="Click Generate Sample SQL to create varied INSERT rows..."
          />
        </div>
      </div>
    </div>
  );
}
