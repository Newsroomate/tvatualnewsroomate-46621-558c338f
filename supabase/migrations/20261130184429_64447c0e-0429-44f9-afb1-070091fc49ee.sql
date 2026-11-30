-- 1. enable_realtime: no client access
REVOKE EXECUTE ON FUNCTION public.enable_realtime(text) FROM PUBLIC, anon, authenticated;

-- 2. entrevistas
DROP POLICY IF EXISTS "Users can view entrevistas" ON public.entrevistas;
CREATE POLICY "Users can view own or accessible entrevistas" ON public.entrevistas
FOR SELECT TO authenticated
USING (
  auth.uid() = user_id
  OR EXISTS (
    SELECT 1 FROM public.entrevistas_telejornal et
    WHERE et.entrevista_id = entrevistas.id
      AND public.can_access_telejornal(auth.uid(), et.telejornal_id)
  )
);

-- 3. reportagens
DROP POLICY IF EXISTS "Users can view reportagens" ON public.reportagens;
CREATE POLICY "Users can view own or accessible reportagens" ON public.reportagens
FOR SELECT TO authenticated
USING (
  auth.uid() = user_id
  OR EXISTS (
    SELECT 1 FROM public.reportagens_telejornal rt
    WHERE rt.reportagem_id = reportagens.id
      AND public.can_access_telejornal(auth.uid(), rt.telejornal_id)
  )
);

-- 4. modelos_salvos
DROP POLICY IF EXISTS "Authenticated users can view saved models" ON public.modelos_salvos;
CREATE POLICY "Users with permission can view models" ON public.modelos_salvos
FOR SELECT TO authenticated
USING (public.has_effective_permission(auth.uid(), 'visualizar_modelos'::permission_type));

-- 5. contatos_entrevistados
ALTER TABLE public.contatos_entrevistados ALTER COLUMN created_by SET DEFAULT auth.uid();

DROP POLICY IF EXISTS "Authenticated can view contatos" ON public.contatos_entrevistados;
DROP POLICY IF EXISTS "Authenticated can insert contatos" ON public.contatos_entrevistados;
DROP POLICY IF EXISTS "Authenticated can update contatos" ON public.contatos_entrevistados;
DROP POLICY IF EXISTS "Authenticated can delete contatos" ON public.contatos_entrevistados;

CREATE POLICY "Pauta staff can view contatos" ON public.contatos_entrevistados
FOR SELECT TO authenticated
USING (
  created_by = auth.uid()
  OR public.get_current_user_role() = ANY (ARRAY['editor'::text, 'editor_chefe'::text, 'produtor'::text])
  OR public.has_effective_permission(auth.uid(), 'visualizar_todas_pautas'::permission_type)
);

CREATE POLICY "Users can insert own contatos" ON public.contatos_entrevistados
FOR INSERT TO authenticated
WITH CHECK (created_by = auth.uid());

CREATE POLICY "Owners or pauta editors can update contatos" ON public.contatos_entrevistados
FOR UPDATE TO authenticated
USING (
  created_by = auth.uid()
  OR public.has_effective_permission(auth.uid(), 'editar_pauta'::permission_type)
)
WITH CHECK (
  created_by = auth.uid()
  OR public.has_effective_permission(auth.uid(), 'editar_pauta'::permission_type)
);

CREATE POLICY "Owners or pauta managers can delete contatos" ON public.contatos_entrevistados
FOR DELETE TO authenticated
USING (
  created_by = auth.uid()
  OR public.has_effective_permission(auth.uid(), 'excluir_pauta'::permission_type)
);

-- 6. vmix_trigger_logs
DROP POLICY IF EXISTS "Authenticated can view vmix trigger logs" ON public.vmix_trigger_logs;
CREATE POLICY "Users can view vmix logs of accessible telejornais" ON public.vmix_trigger_logs
FOR SELECT TO authenticated
USING (
  user_id = auth.uid()
  OR (telejornal_id IS NOT NULL AND public.can_access_telejornal(auth.uid(), telejornal_id))
  OR public.can_view_audit(auth.uid())
);

-- 7. materias_locks
DROP POLICY IF EXISTS "Users can view all materias locks" ON public.materias_locks;
CREATE POLICY "Users can view locks of accessible materias" ON public.materias_locks
FOR SELECT TO authenticated
USING (
  user_id = auth.uid()
  OR EXISTS (
    SELECT 1
    FROM public.materias m
    JOIN public.blocos b ON b.id = m.bloco_id
    WHERE m.id = materias_locks.materia_id
      AND public.can_access_telejornal(auth.uid(), b.telejornal_id)
  )
);

-- 8. storage: viewer-media uploads bound to the uploader
DROP POLICY IF EXISTS "Authenticated users can upload viewer media" ON storage.objects;
CREATE POLICY "Editors can upload own viewer media" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'viewer-media'
  AND owner_id = (SELECT auth.uid()::text)
  AND public.has_effective_permission(auth.uid(), 'editar_materia'::permission_type)
);