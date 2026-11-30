# Architecture

- Serve the reusable Bridge installation ZIP from `public/downloads/`, keeping its credential-free source files in `scripts/bridge/`; this provides same-origin downloads without embedding another project's tokens or implying an unsupported connection mode is active.