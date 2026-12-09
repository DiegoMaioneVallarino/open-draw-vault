# v0.60.0 — Geographic Systems

First Geopolitics stage. Reuses WGS84 GeoJSON validation and the three projections from Geographic Atlas. Adds independent screen views (`geographicSystemViews`), without changing previous maps or project schema version.

- Base: Polygon/MultiPolygon only, up to 12 groups. Up to four point/line overlays, with source, license and color. Total across base and overlays: 256 features / 40,000 positions.
- Up to six numeric indicators, joined to base IDs, with units, reference period, source, nature (`synthetic`, `declared`, `derived`), one to four strictly increasing thresholds. Exact threshold belongs to the higher class. Null and unrecorded rows remain distinct in inventory; both appear gray on map. Zero is a valid observation.
- Fixed bounds across layers / indicators; world or data fit, three projections. Four views per scene, time intervals scale with fitDuration. Region highlights retain thematic fill. No automatic normalization of rates, statistical inference, GIS topology checks, external verification or live data.
- JSON models and validated views; preview and commit in scene properties, Data Core export of selected indicator, editable scene and MP4. GUI inserts full-scene views; programmatic views support positions and timing. Overlay provenance preserved in model; limited on-screen labels. Fixed thresholds are author-supplied. Labels clipped by character limits; regional base geometry and overlays are illustrative.
- Demo: six fictional regions, four point locations, two lines, two synthetic indicators; 177-feature old Natural Earth geometry inventory with counts of stored vertices, not a socioeconomic indicator or current border reference. The existing Natural Earth source/license metadata is preserved. No source verification or updated real-world indicator dataset.
- Documentary library now includes this family (four scenes). No automatic fact checking.

Open the demo `Sistemas geográficos · capas e indicadores` or import `examples/geographic-systems.json`. Scene inspector: `Sistemas geográficos · capas e indicadores`, choose a model, projection and indicator, toggle overlays, preview, confirm. JSON model example: `examples/geographic-system-model.json`.
