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

## Website architecture
- Keep clinic content in the typed, browser-safe `src/lib/orbit.ts` module; this gives routes one consistent source and avoids unsafe external testimonial data.
- Use TanStack leaf routes for content and shared Orbit components for the header, footer, and repeated sections; this preserves direct URLs and accessible navigation.
- Appointment forms are validation-only until a verified clinic delivery service exists; never imply that a local form review sends or books a request.
- Keep preview indexing disabled and omit production canonical URLs, sitemaps, and medical structured data until the clinic’s production domain and details are confirmed.
- Express the reference-inspired editorial layouts and stripe transitions through global semantic styles, while shared components retain the existing clinic routes and validated appointment behavior.
- Use shared PageIntro for picture-led content openings with route-specific preserved imagery and portrait-safe framing; this keeps animation and mobile behavior consistent without changing clinic claims.
- Keep generated responsive-image metadata in browser-safe `src/lib/hero-images.ts` and render through HeroImage with intrinsic dimensions, width-based srcsets, and tiny CDN placeholders; this avoids server transforms and layout shifts while sharing loading behavior.
- Provide multilingual copy and language selection through `src/lib/i18n-data.ts` and `src/lib/i18n.tsx` and render interactive eye anatomy via the browser-safe canvas `EyeExplorer3D` and inline SVG `EyeCareIllustration` components.
- Use the shared dropdown radio menu for navbar language selection, with expanded choices inside the mobile drawer; this keeps all locales accessible without crowding navigation.
- Keep virtual glasses try-on processing on the device with dynamically imported MediaPipe and locally served model/WASM files; never upload or persist camera frames, and identify generic shape previews as non-inventory.
- Build each of the eight eyewear styles in `src/lib/glasses-geometry.ts` and `src/lib/glasses-materials.ts` and render them in the client-only `GlassesModel` with a perspective camera, side-face width fitting in `src/lib/glasses-attachment.ts`, and depth-only face and head occluders; this gives each style authentic optical parts, true perspective convergence, nose-bridge anchoring, and head-hugging temples without uploading faces.
