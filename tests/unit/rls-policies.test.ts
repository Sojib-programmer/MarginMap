import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/**
 * Static RLS regression proof (not live DB proof).
 *
 * Parses every migration in filename order and simulates the final policy
 * state: CREATE TABLE, ENABLE ROW LEVEL SECURITY, CREATE/DROP POLICY.
 * A disposable-database run is still required for live two-workspace proof;
 * this test stops a migration from silently reopening a table in review.
 */

const MIGRATIONS_DIR = join(process.cwd(), "supabase/migrations");

type Policy = { name: string; table: string; command: string; roles: string; body: string };

function loadMigrations(): string {
  return readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith(".sql"))
    .sort()
    .map((f) => readFileSync(join(MIGRATIONS_DIR, f), "utf8"))
    .join("\n");
}

const sql = loadMigrations();
const lower = sql.toLowerCase();

function createdTables(): string[] {
  const tables = new Set<string>();
  for (const m of lower.matchAll(/create table(?: if not exists)? public\.([a-z_]+)/g)) {
    tables.add(m[1]!);
  }
  return [...tables].sort();
}

function rlsEnabledTables(): Set<string> {
  const tables = new Set<string>();
  for (const m of lower.matchAll(/alter table public\.([a-z_]+) enable row level security/g)) {
    tables.add(m[1]!);
  }
  return tables;
}

function finalPolicies(): Policy[] {
  const policies = new Map<string, Policy>();
  const events: { index: number; run: () => void }[] = [];

  for (const m of lower.matchAll(
    /create policy "([^"]+)"\s+on public\.([a-z_]+)\s+for ([a-z]+)\s+to ([a-z_,\s]+?)(?:\s+using|\s+with check|;)/g,
  )) {
    const [, name, table, command, roles] = m as unknown as [
      string,
      string,
      string,
      string,
      string,
    ];
    const body = lower.slice(m.index, m.index + 600);
    events.push({
      index: m.index,
      run: () =>
        policies.set(`${table}:${name}`, { name, table, command, roles: roles.trim(), body }),
    });
  }
  for (const m of lower.matchAll(/drop policy if exists "([^"]+)" on public\.([a-z_]+)/g)) {
    const [, name, table] = m as unknown as [string, string, string];
    events.push({ index: m.index, run: () => policies.delete(`${table}:${name}`) });
  }
  // Dynamic workspace-policy loop in the workspace migration.
  const loop = lower.match(/foreach t in array array\[([^\]]+)\]/);
  if (loop) {
    const tables = [...loop[1]!.matchAll(/'([a-z_]+)'/g)].map((m) => m[1]!);
    for (const table of tables) {
      for (const [name, command] of [
        ["workspace read", "select"],
        ["workspace insert", "insert"],
        ["workspace update", "update"],
        ["workspace delete", "delete"],
      ] as const) {
        policies.set(`${table}:${name}`, {
          name,
          table,
          command,
          roles: "authenticated",
          body: "workspace_id is not null and private.is_workspace_member(workspace_id, auth.uid())",
        });
      }
    }
  }
  events.sort((a, b) => a.index - b.index).forEach((e) => e.run());
  return [...policies.values()];
}

const WORKSPACE_TABLES = [
  "searches",
  "watchlists",
  "watchlist_items",
  "deal_evaluations",
  "inventory_items",
  "research_reports",
  "research_evidence",
  "alerts",
  "feedback",
];

const LOCKED_TABLES = ["sale_comps", "market_snapshots", "data_sources"];

describe("static RLS policy state", () => {
  it("enables RLS on every created public table", () => {
    const enabled = rlsEnabledTables();
    const missing = createdTables().filter((t) => !enabled.has(t));
    expect(missing).toEqual([]);
  });

  it("keeps workspace tables member-scoped, never anon-readable", () => {
    const policies = finalPolicies();
    for (const table of WORKSPACE_TABLES) {
      const selects = policies.filter((p) => p.table === table && p.command === "select");
      expect(selects.length, `${table} needs a select policy`).toBeGreaterThan(0);
      for (const p of selects) {
        expect(p.roles, `${table} select must not include anon`).not.toContain("anon");
      }
      expect(
        selects.some((p) => p.body.includes("workspace")),
        `${table} select must be workspace-scoped`,
      ).toBe(true);
    }
  });

  it("locks live-data tables from direct anon/authenticated reads", () => {
    const policies = finalPolicies();
    for (const table of LOCKED_TABLES) {
      const direct = policies.filter(
        (p) =>
          p.table === table &&
          p.command === "select" &&
          (p.roles.includes("anon") || p.roles.includes("authenticated")),
      );
      expect(direct, `${table} must have no direct select policy`).toEqual([]);
      expect(lower).toContain(`revoke select on public.${table} from anon, authenticated`);
    }
  });
});
