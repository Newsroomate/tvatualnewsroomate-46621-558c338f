CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

ALTER TABLE public.vmix_settings
  ADD COLUMN IF NOT EXISTS connection_mode text NOT NULL DEFAULT 'cloud',
  ADD COLUMN IF NOT EXISTS bridge_token text NOT NULL DEFAULT encode(extensions.gen_random_bytes(24), 'hex'),
  ADD COLUMN IF NOT EXISTS bridge_last_seen timestamptz,
  ADD COLUMN IF NOT EXISTS bridge_vmix_ok boolean,
  ADD COLUMN IF NOT EXISTS bridge_latency_ms integer,
  ADD COLUMN IF NOT EXISTS bridge_info jsonb;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'vmix_settings_connection_mode_check'
  ) THEN
    ALTER TABLE public.vmix_settings
      ADD CONSTRAINT vmix_settings_connection_mode_check
      CHECK (connection_mode IN ('cloud', 'bridge'));
  END IF;
END $$;

CREATE UNIQUE INDEX IF NOT EXISTS vmix_settings_bridge_token_idx
  ON public.vmix_settings (bridge_token);

CREATE TABLE IF NOT EXISTS public.vmix_commands (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  telejornal_id uuid NOT NULL REFERENCES public.telejornais(id) ON DELETE CASCADE,
  action text NOT NULL,
  urls jsonb NOT NULL DEFAULT '[]'::jsonb,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'done', 'error', 'expired')),
  result jsonb,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  executed_at timestamptz
);

GRANT SELECT, INSERT ON public.vmix_commands TO authenticated;
GRANT ALL ON public.vmix_commands TO service_role;

ALTER TABLE public.vmix_commands ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view commands for accessible telejornais"
ON public.vmix_commands FOR SELECT TO authenticated
USING (
  auth.uid() IS NOT NULL
  AND public.can_access_telejornal(auth.uid(), telejornal_id)
);

CREATE POLICY "Users can queue commands for accessible telejornais"
ON public.vmix_commands FOR INSERT TO authenticated
WITH CHECK (
  created_by = auth.uid()
  AND public.can_access_telejornal(auth.uid(), telejornal_id)
);

CREATE INDEX IF NOT EXISTS vmix_commands_pending_idx
  ON public.vmix_commands (telejornal_id, status, created_at);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime'
      AND schemaname = 'public'
      AND tablename = 'vmix_commands'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.vmix_commands;
  END IF;
END $$;