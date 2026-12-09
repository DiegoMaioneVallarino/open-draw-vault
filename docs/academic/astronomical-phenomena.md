# v0.54.0 — Astronomical Phenomena

Six deterministic academic views, up to eight per scene. Each view has an independent interval and a represented duration in days. Configure in scene inspector → Fenómenos astronómicos. Save results creates a snapshot of 101 observations in Data Core. Existing scenes and templates remain compatible.

- **phases:** circular synodic model, illuminated fraction (1−cos φ)/2; diagram of the orbit and the apparent lunar disk.
- **solar:** apparent angular radii asin(R/d), normalized by the solar radius; straight apparent passage with configurable closest separation. Disk intersection computes obscured area; distinguish total, annular, partial and no overlap. No terrestrial shadow track.
- **lunar:** linear conical shadow approximation at the lunar plane, Earth and solar radii taken from Celestial Builder. Separate umbral and penumbral overlap. Colors illustrative, not radiative transfer.
- **seasons:** circular year, solar declination asin(sin ε sin λ), horizon day length with polar-day/night branches. Exact equinox at a pole uses a 12 h convention for the degenerate horizon case; no atmospheric refraction. Noon altitude can be negative.
- **transit:** straight chord across a uniform luminous disk; fractional blocked area, not a limb-darkened photometric model. Time assigned by the author, not derived from orbital velocities.
- **tides:** coefficient C=GMR²/d³ for each tide-raising body, degree-two potential C P₂(cos ψ). In the coplanar equatorial slice its varying part is (3/4) C cos(2ψ); combined amplitude is (3/4)|C_m+C_s exp(2iφ)|. The plot depicts exaggerated relative deformation, not water height, local ocean response or tidal forecasts.

Eclipse/transit duration is an authored passage duration. Physical phases use the configured period; no absolute dates, orbital inclination, perturbations, weather or actual eclipse predictions. Reuses reference constants from Celestial Builder, not a coupled orbital simulation. Data exports are snapshots. Model assumptions are documented in the demo and panel. No global layout redesign.
