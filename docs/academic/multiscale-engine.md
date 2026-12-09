# v0.42 — Multiscale Engine

Optional scene field `multiscale`. Units and geometry are calibrated independently of illustrations. The mapping is linear: one reference distance per `sceneUnits`, with an origin and positive Y upwards. SVG actors are not automatically resized. Ruler endpoints project with the world; the model clock is fixed on screen. No physical simulation is implied.

`unitRegistry` supports compatible conversions across dimensions, including affine Celsius/Fahrenheit/Kelvin conversions. `yr` is a Julian year (365.25 days); historical time uses a separate year-level calendar, not Gregorian dates. `au` uses 149597870700 m, `ly` uses a Julian year at light speed. `sceneToPhysical` and `physicalToScene` implement reversible coordinate mapping. `scalePresets` provide illustrative reference scales from atomic to stellar.

Physical clocks use `start + rate * videoSeconds` in the selected unit. Historical clocks use an internal astronomical year coordinate, displayed as BCE/CE without a year zero; `fraction` preserves subyear progress internally. Rate may be negative or zero. Scene duration edits leave the clock rate unchanged; world continuation advances the starting clock to the prior scene's end. This is a simple linear chronology, not a calendar with months, days, leap years, or time zones.

The editor offers the calibration, display controls and dimension-filtered unit converter under scene properties. Existing projects remain valid without this field. The four demo scenes are deliberately labeled as illustrative; their artwork is not a scale-accurate model.
