-- Phase 2: lock live-data economics tables from direct scraping.
-- Reads move behind workspace-checked server functions
-- (loadWorkspaceCatalog, listDataSources, runResearch) which use the
-- service role after proving membership, plan and rate limit.
-- Apply only after that code is deployed; applying first would break
-- catalogue loading for signed-in users.

DROP POLICY IF EXISTS "authenticated read" ON public.sale_comps;
DROP POLICY IF EXISTS "authenticated read" ON public.market_snapshots;
DROP POLICY IF EXISTS "authenticated read" ON public.data_sources;
DROP POLICY IF EXISTS "public read" ON public.sale_comps;
DROP POLICY IF EXISTS "public read" ON public.market_snapshots;
DROP POLICY IF EXISTS "public read" ON public.data_sources;

REVOKE SELECT ON public.sale_comps FROM anon, authenticated;
REVOKE SELECT ON public.market_snapshots FROM anon, authenticated;
REVOKE SELECT ON public.data_sources FROM anon, authenticated;

GRANT SELECT ON public.sale_comps TO service_role;
GRANT SELECT ON public.market_snapshots TO service_role;
GRANT SELECT ON public.data_sources TO service_role;
