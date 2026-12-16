-- Regression check: only the validated service can insert contact inquiries.
-- Each zero denominator deliberately fails the query if its access rule regresses.
SELECT
  1 / ((NOT has_table_privilege('anon', 'public.kaufman_contact_submissions', 'INSERT'))::int) AS anonymous_direct_insert_blocked,
  1 / ((NOT has_table_privilege('authenticated', 'public.kaufman_contact_submissions', 'INSERT'))::int) AS signed_in_direct_insert_blocked,
  1 / (has_table_privilege('service_role', 'public.kaufman_contact_submissions', 'INSERT')::int) AS validated_service_can_insert,
  1 / ((NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'kaufman_contact_submissions'
      AND cmd IN ('INSERT', 'ALL')
  ))::int) AS direct_insert_policy_absent;
