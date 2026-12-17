# Render refresh cron

Render is adopted only as MarginMap's external scheduler for source refresh.
MarginMap on Lovable remains the application, GitHub remains source truth, and
Supabase remains the database.

## Service

- Blueprint: `render.yaml`
- Service: `marginmap-source-refresh`
- Type: cron, every six hours
- Command: `node scripts/render-refresh.mjs`
- Expected cost: Render cron minimum, about $1/month at this cadence

The job calls the existing authenticated
`POST /api/public/refresh/:sourceId` endpoint once per configured source. That
endpoint owns connector execution, single-flight locking, idempotent listing
updates, retirement, and the `source_refresh_runs` audit record. Render does
not write to Supabase directly.

## Required environment

Set these in Render; never commit their values:

- `SOURCE_REFRESH_SECRET` — same shared secret configured in MarginMap.
- `MARGINMAP_SOURCE_IDS` — comma-separated `data_sources` UUIDs.
- `MARGINMAP_BASE_URL` — `https://marginmap.assistant.bd`.

The job fails closed when the secret or source IDs are missing or invalid.

## Proof before enabling

1. Configure one real live source and its credentials in MarginMap.
2. Run one manual refresh and verify its `source_refresh_runs` record.
3. Trigger the Render cron once and verify a second successful audit record
   with no duplicate listings.
4. Confirm the Render charge is covered by credit and set a stop/review date
   before the credit expires on 1 December 2027.

Until those checks pass, keep the Render service suspended or uncreated. The
current catalogue is curated sample data and must not be presented as live
marketplace data.
