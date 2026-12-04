-- 1. contact_messages: remove vestigial open INSERT policy (writes go through server-side service_role)
DROP POLICY IF EXISTS "Anyone can submit a contact message" ON public.contact_messages;

-- 2. data_sources: restrict SELECT to authenticated users with a non-tautology predicate
REVOKE SELECT ON public.data_sources FROM anon;
DROP POLICY IF EXISTS "public read" ON public.data_sources;
CREATE POLICY "authenticated read"
  ON public.data_sources
  FOR SELECT
  TO authenticated
  USING (auth.uid() IS NOT NULL);

-- 3. sale_comps: restrict SELECT to authenticated users with a non-tautology predicate
REVOKE SELECT ON public.sale_comps FROM anon;
DROP POLICY IF EXISTS "public read" ON public.sale_comps;
CREATE POLICY "authenticated read"
  ON public.sale_comps
  FOR SELECT
  TO authenticated
  USING (auth.uid() IS NOT NULL);

-- 4. market_snapshots: restrict SELECT to authenticated users with a non-tautology predicate
REVOKE SELECT ON public.market_snapshots FROM anon;
DROP POLICY IF EXISTS "public read" ON public.market_snapshots;
CREATE POLICY "authenticated read"
  ON public.market_snapshots
  FOR SELECT
  TO authenticated
  USING (auth.uid() IS NOT NULL);