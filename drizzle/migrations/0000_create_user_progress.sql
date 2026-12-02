CREATE TABLE public.user_progress (
  user_id uuid NOT NULL DEFAULT auth.uid(),
  item_id text NOT NULL CHECK (char_length(item_id) BETWEEN 1 AND 160),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, item_id)
);

GRANT SELECT, INSERT, DELETE ON public.user_progress TO authenticated;
GRANT ALL ON public.user_progress TO service_role;

ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "People read their own progress" ON public.user_progress
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY "People add their own progress" ON public.user_progress
  FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY "People remove their own progress" ON public.user_progress
  FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);