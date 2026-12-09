# v0.55.0 — Cosmic Laboratory

Use Propiedades → Escena → Laboratorio cósmico, or import `examples/cosmic-laboratory.json`. Up to eight screen-space panels per scene. Each panel has its own time interval; scrubbing is deterministic. Saving data makes a snapshot in Data Core, not a live binding. No layout redesign or changes to older scene schemas.

| Mode | Computation | Limits |
|---|---|---|
| evolution | 5 ordered stages, two illustrative branches | Not a stellar evolution solver; equal video intervals do not indicate physical lifetimes. Branch selection is categorical, not a mass threshold. |
| hr | L/L☉ = (R/R☉)^2 (T/5772 K)^4 | Reversed log-temperature axis and log luminosity; guide points synthetic, not a survey or calibrated evolutionary track. |
| blackhole | r_s=2GM/c²; photon sphere=1.5 r_s; ISCO=3 r_s | Schwarzschild, nonrotating and uncharged; coordinate radii, not an apparent shadow or ray-traced image. |
| galaxy | 240 seeded markers in 2–6 spiral arms, graphical rotation | No N-body dynamics, star formation or density-wave physics; projection illustrative. |
| expansion | Flat FLRW with matter and cosmological constant, a=1 today, H=H₀ sqrt(Ωm/a³+1−Ωm); z=1/a−1; D=a D₀ and v=HD | No radiation or curvature; 10–100% of model age, not a simulation of the Big Bang or an observational fit. Recession is change of proper separation, not local velocity. |
| scales | Logarithmic reference ruler (metres) | Not a continuous 3D zoom. References are lengths/radii, not necessarily diameters. |

Data exports: evolutionary stages (5 rows); HR selected star (1); Schwarzschild radii (1); galaxy markers (240); expansion history (101); scale references (8). All are derived or synthetic and can be analyzed with prior Data Core views.

References: NASA [stellar life cycles](https://imagine.gsfc.nasa.gov/educators/lifecycles/LC_main3.html), NASA [black hole anatomy](https://science.nasa.gov/universe/black-holes/anatomy/), Ned Wright [Cosmology Tutorial](https://www.astro.ucla.edu/~wright/cosmo_02). H₀=70 and Ωm=0.3 are illustrative editable defaults, not a claim about the latest observational determination.

Astronomy roadmap v0.52–0.55 complete; physics v0.50 and v0.51 remain deferred. Next: v0.56 Historical Atlas.
