# Clothing, Objects & Technology — v0.57.4

36 additional original vector illustrations across nine cultural contexts: nine articulated clothing figures, nine registration objects, nine tools or implements and nine other material objects. Four garment forms (fringed, draped, crossed, mantle) are available in existing appearance controls, including simplified directional silhouettes. Overhead sprites remain schematic. All objects use the existing asset controls; the default grip is a schematic center, not a precise contact model.

`materialKit(culture)` returns the four catalog entries. `wardrobeFor(culture)` returns editable appearance defaults. `materialForActivity(culture, activity)` selects an illustrative object only for a subset of activities, avoiding a forced assignment of unrelated tools; unsupported activities retain the earlier objects. `dailyLifeScene({..., materialKit:true}, catalog)` opts in, preserving legacy generation by default. Existing saved scenes are not migrated. The same audit rules apply to actors; a clothing override on an older actor is not independently dated. The option can introduce objects with editorial date warnings (e.g. early Andean scene with an Inca-inspired urpu); users should review warnings before export. Gallery scenes use the last registered period as an editorial context, not proof that all items coexisted.

Four references for typological guidance (not traced or copied artwork):
- The Met, Scribe's Palette: https://www.metmuseum.org/art/collection/search/560805
- The Met, Cylinder Seal: https://www.metmuseum.org/art/collection/search/327283
- The Met, Spindle Whorl: https://www.metmuseum.org/art/collection/search/315837
- The Met, Inca Urpu: https://www.metmuseum.org/art/collection/search/310520 (1400–1535 CE; editorial lower bound for this particular illustrated form, not a date for all vessels).

Original silhouettes, colors, textile patterns and marks are synthetic, not reconstructions of museum artefacts. The lines and signs are decorative placeholders, not transcriptions of scripts. No verified period-specific costume system, working textile mechanics, transport additions or automatic dating of variants. Object dimensions are illustrative and independently editable. Use expert review for factual documentaries.

Load `Atlas de cultura material histórica` or search `cultura material histórica` in the library. Opt into the expanded material kit in the existing Daily Life inspector. The gallery has nine two-second scenes. Run `npm test`; `FAUNA_TEST_RENDER=1 node --test tests/material-culture.test.mjs` enables the representative MP4 check.
