# Territorial Systems · v0.61.0

Rooted hierarchy joined to Geographic Systems base polygons and indicators. Up to 128 nodes, one root, strictly increasing kinds (state, region, province, municipality, settlement; levels may be skipped). Every base feature is mapped to one leaf, parent profiles derive from descendant leaves. This validates logical membership, not geographic containment, overlapping boundaries, legal status or sovereignty. Source and rationale fields are author declarations.

- `sum`: only complete leaf coverage yields a total. Appropriate for declared disjoint additive quantities.
- `weightedMean`: requires a separate nonnegative weight indicator for the same period; computes sum(value × weight)/sum(weight). Every value and weight must exist, including zero-weight leaves (conservative); zero total weight returns null. The author is responsible for unit and denominator compatibility.
- `none`: singleton leaf values can be read; a multi-leaf group has no aggregate. Use for densities without compatible areas, nonadditive measures and ratios without a denominator.

Missing observations differ from explicit null values, and neither is zero. Comparison differences require both values; overlapping descendant leaves are flagged. Data Core exports each node with coverage, status and source. Three previous projections and fixed framing; parent outlines are not dissolved. Dense maps suppress labels. Up to four overlay views, compact mode for documentary captions. The example is entirely fictitious. No actual territorial statistics are provided.

Open preset Sistemas territoriales · jerarquías y perfiles or import `examples/territorial-system-model.json`. Select a territory, indicator and optional comparator, preview then confirm. Export committed profiles to Data Core. `territorialProfile`, `territorialLeaves`, `compareTerritorialProfiles`, `normalizeTerritorialSystem` support programmatic queries. Template ID `territorial-systems` is available to the documentary compiler. Browser interaction still requires manual verification.
