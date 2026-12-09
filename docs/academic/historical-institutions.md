# Historical Institutions — v0.58.2

A qualitative, author-defined diagram engine for historical documentaries. It does not claim a universal institutional hierarchy or authenticate any society. The included society is fictional. No new individual catalog assets are included.

- Six node types: government, religion, education, economy, justice, community. Six directed relation types: authority, service, learning, resource, participation, adjudication. Editorial categories, not universal historical categories.
- Up to 18 nodes, 32 links and four overlays per scene. Nodes use schematic coordinates (1000 × 600 with margins). Labels may be truncated; dense graphs and intersecting links may overlap. No automatic layout or hierarchy enforcement.
- Each node and relation has an inclusive start and exclusive end, within the diagram interval. Relations must exist within both endpoint lifetimes. Closed elements remain faded; future nodes are faded, future edges hidden. At the exact final date ending intervals are closed. No displayed historical year zero. No weights, quantities or economic/behavioral simulation; dots are visual cues only.
- `synthetic` identifies fictional material. `provided` requires source text on every node and link and accepts documented/estimate/uncertain author-supplied certainty labels, not independently validated. Sources are preserved in JSON; Data Core exports relation rows with source and certainty (not node evidence). No direct linkage to atlas, population or city actors yet.
- In Scene properties open Instituciones históricas, load the fictional example, edit JSON, choose a filter and confirm; export relations to Data Core. Existing scene layouts remain unchanged. Use the timeline to review before and after institutional transitions.
- API: `normalizeInstitution`, `normalizeInstitutionViews`, `institutionState`, `institutionDataset`, `renderInstitutionViews` from `dist/historical-institutions.mjs`. Optional `scene.institutionViews` is persisted, retimed, and rendered as a screen overlay. Three demo scenes use one model with different filters.

Future work: claim-level evidence, verified historical case studies, scene actor cross-references, interactive graph editing, source conflicts and richer temporal institutions. Human review required for publication.
