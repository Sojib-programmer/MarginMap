/**
 * Render cron entry point for MarginMap source refresh.
 *
 * Render only schedules and retries the call; MarginMap remains the system of
 * record. The existing refresh endpoint owns connector execution, single-flight
 * locking, idempotent listing updates, and the audit record.
 *
 * Required environment:
 * - SOURCE_REFRESH_SECRET: shared secret accepted by the refresh endpoint.
 * - MARGINMAP_SOURCE_IDS: comma-separated data_sources UUIDs to refresh.
 * Optional:
 * - MARGINMAP_BASE_URL: defaults to the live MarginMap origin.
 */

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function parseSourceIds(value) {
  const ids = (value ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);

  if (ids.length === 0) {
    throw new Error("MARGINMAP_SOURCE_IDS is required");
  }

  const invalid = ids.filter((id) => !UUID_RE.test(id));
  if (invalid.length > 0) {
    throw new Error("MARGINMAP_SOURCE_IDS contains a non-UUID value");
  }

  return [...new Set(ids)];
}

export function refreshUrl(baseUrl, sourceId) {
  const base = new URL(baseUrl);
  if (base.protocol !== "https:") {
    throw new Error("MARGINMAP_BASE_URL must use https");
  }
  return new URL(`/api/public/refresh/${sourceId}`, base).toString();
}

async function refreshOne({ baseUrl, secret, sourceId, fetchImpl, timeoutMs }) {
  const response = await fetchImpl(refreshUrl(baseUrl, sourceId), {
    method: "POST",
    headers: { "x-refresh-secret": secret },
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!response.ok) {
    throw new Error(`refresh ${sourceId} failed with HTTP ${response.status}`);
  }

  return response.json();
}

export async function runRefresh({
  baseUrl = "https://marginmap.assistant.bd",
  secret,
  sourceIds,
  fetchImpl = fetch,
  timeoutMs = 10 * 60 * 1000,
  log = console.log,
} = {}) {
  if (!secret) {
    throw new Error("SOURCE_REFRESH_SECRET is required");
  }

  const results = [];
  for (const sourceId of sourceIds) {
    const result = await refreshOne({ baseUrl, secret, sourceId, fetchImpl, timeoutMs });
    results.push({ sourceId, status: result?.status ?? "unknown" });
    log(`refresh ${sourceId}: ${result?.status ?? "unknown"}`);
  }
  return results;
}

async function main() {
  await runRefresh({
    baseUrl: process.env.MARGINMAP_BASE_URL || "https://marginmap.assistant.bd",
    secret: process.env.SOURCE_REFRESH_SECRET,
    sourceIds: parseSourceIds(process.env.MARGINMAP_SOURCE_IDS),
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  });
}
