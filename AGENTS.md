<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application structure
- Keep the shared learning navigation in the root shell and each workspace section in its own route so navigation and page metadata remain consistent.
- Keep reusable empty learning views in the learning-page module so placeholders can be replaced without duplicating page layout.
- Keep curriculum, practice, tournament and Resources-guide data in `src/lib/{curriculum,questions,tournaments,resource-study-materials}.ts` and render it only through `src/components/curriculum-ui.tsx`, so content edits never touch routes or layout.
- Render math with KaTeX via the `TeX` helper in `curriculum-ui.tsx` (trust off) so formulas stay safe and consistent.
- Write lesson, problem and guide text as Markdown with `$…$`/`$$…$$` math and render it only through the `Markdown`/`Inline` helpers in `curriculum-ui.tsx`, so imported study text needs no per-item markup.
- Tag each official tournament problem with a `moduleIds` list, since one contest question can belong to several modules.
- Give each official problem a `primary` id that is a module or an `extraTopics` entry, and never force an off-curriculum problem into a module, so module counts stay honest.
- Derive official paper links from tournament, year and round in `tournaments.ts` instead of storing them per problem, so a changed archive URL is fixed in one place.
- List an official problem only after its summary has been matched against the linked organizer PDF, so the archive never mislabels a contest question.
- Record an unreviewed module placement of an official problem in its `proposed` field and show it as under review, leaving `primary` on the reviewed topic, so suggestions are never presented as verified.
- Keep lesson and problem ids stable (`sNN` per module, `M<n>.NN` for practice), since saved progress in the browser is keyed by them.
- Record a concern about an organizer's printed answer in the problem's `note` field and show it on the card, leaving links and summaries unchanged, so the archive never silently endorses or rewrites an official key.
- Read `studyGuides` for display and tests from `src/lib/resource-study-materials.ts`, which extends the base guides in `curriculum.ts`, so the Resources page has one source.
- Keep the selected module in the `module` URL search param on Lessons and Practice, validated and resolved in `src/lib/module-selection.ts`, so module links are shareable and survive refresh and Back/Forward.
- Read and write completion only through `src/lib/progress.ts` and the `useProgress` hook, keeping its storage key, so pages and tabs agree and a failed save is shown instead of hidden.
- Render one-of-several filters with the `Segmented` helper in `curriculum-ui.tsx` (Radix ToggleGroup), so every selector has the same keyboard behaviour and selected state.
- Sign people in only through the Lovable Google broker on the public `/auth` page, and keep signed-in pages under `src/routes/_authenticated/`, so there is one sign-in path and one gate.
- Keep the single auth listener in `AuthProvider` (`src/hooks/use-auth.tsx`) mounted in the root route, so components read sign-in state from `useAuth` instead of subscribing themselves.
- Sync completion with the account only in `src/lib/progress-sync.ts` (table `user_progress`): sign-in merges device progress into the account, sign-out clears the device copy, so shared devices never leak progress.
- Delete an account only through `deleteMyAccount`, which takes the user id from the verified session and removes `user_progress` rows before the auth user, so no one can delete another account or leave orphaned data.
- Keep the scratchpad in `src/components/scratchpad.tsx`, mounted once in the shell, with strokes in sheet coordinates, so drawings survive page changes and move with the sheet.
- Expand the scratchpad without scaling its stroke coordinates, repaint via ResizeObserver, and retain its compact position, so resizing never loses drawings or its placement.
- Keep per-person display data in `public.profiles` (created by the signup trigger, read and saved through `useProfile`), validated by `cleanDisplayName`, so the header and account page share one source.
