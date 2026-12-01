# Architecture

- Keep the reusable, credential-free Bridge ZIP in `public/downloads/` and its source in `scripts/bridge/`; generate telejornal-specific configured ZIPs only in the authenticated browser so credentials never enter the repository or a public download.
- Route Bridge commands through the telejornal-scoped queue and receive acknowledgements through `vmix-bridge`; this allows outbound-only local vMix access without exposing its port to the internet.
- Resolve the material editor's vMix telejornal through its block in the shared desktop/mobile tabs; using the primary selected rundown can send GCs to the wrong telejornal in dual view.
- Send an editor GC as one `send_gc` command (text fields first, overlay on last) and take it off with `overlay_off`; filling text alone never shows the title on air, and a single queued command keeps old text from flashing.
- `vmix_settings.gc_field_mappings[tipo].input` may hold the vMix input key (GUID) instead of its name; operators rename inputs in vMix and the key survives that.
- For single-field GC inputs, combine both GC lines in that field; omit image updates when no photo field is configured, so content is not lost and background artwork is preserved.
