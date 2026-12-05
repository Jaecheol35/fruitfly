# Upstream provenance

- Source: https://github.com/snedea/flybrain
- Cloned: 2026-12-05 (Asia/Seoul)
- Commit: `9191824d17871b7851645782d53d23f213ddb938`
- License: MIT, retained in `upstream/flybrain/license.md`
- `generated/brain.js` wraps upstream `js/constants.js` and `js/connectome.js` into a factory with independent state and an injected seeded random generator. Rebuild with `npm run build`.
- Full connectome data and original browser application are retained unmodified under `upstream/flybrain`.
