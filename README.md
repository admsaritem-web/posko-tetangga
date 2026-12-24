# Posko Tetangga — partner neighborhood post desk

Partner agent site for [SiagaKampung](../siagakampung/): what shelter space,
boats, generators, and medicine refrigeration the neighboring kampung can
offer. Capability and zone only; the registry is fictional demo data, the
calling protocol is real. Open source, MIT.

SiagaKampung asks this desk only after its visitor approves a consent card
naming this origin and the exact request; this network's agents then run in
the caller's browser on the caller's model. No key and no private context
ever reach this site.

Artifacts: `agent-manifest.json`, `posko_tetangga.network.json`,
`links.json`, read-only `bridge/action-bridge.html`
(`get_posko_state`, `list_shelter_capacity`, `check_resource`), and the same
original dependency-free `runtime/runtime.js` as SiagaKampung.

Run on any static HTTPS host with CORS on the public JSON files, or locally
with `python3 -m http.server 8080`. Chat needs the visitor's own key; the
registry reads need none.
