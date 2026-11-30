# Architecture

- Keep the reusable, credential-free Bridge ZIP in `public/downloads/` and its source in `scripts/bridge/`; generate telejornal-specific configured ZIPs only in the authenticated browser so credentials never enter the repository or a public download.
- Route Bridge commands through the telejornal-scoped queue and receive acknowledgements through `vmix-bridge`; this allows outbound-only local vMix access without exposing its port to the internet.
- Resolve the material editor's vMix telejornal through its block in the shared desktop/mobile tabs; using the primary selected rundown can send GCs to the wrong telejornal in dual view.