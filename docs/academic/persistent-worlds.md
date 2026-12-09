# Persistent Worlds — v0.41

- `project.worlds[]`: `{id,name,background,terrain}`. Hasta 16 referencias. El terreno usa la estructura validada de Terrain Builder.
- `scene.worldId`: referencia opcional a un mundo existente. El mapa local permanece serializado en `scene.spatial.terrain`; no se resuelve implícitamente desde la referencia.
- `worldFromScene`, `applyWorld`, `worldMatches`, `removeWorld`: crear/publicar, aplicar, comparar y desvincular referencias de forma explícita.
- `continueWorldScene`: genera una escena nueva de cuatro segundos desde el final de una escena espacial vinculada. Mantiene IDs, atributos de capa y anclajes estáticos; evalúa las pistas de dirección y conserva el último estado visual como evento a tiempo cero. `constructionInitial` admite `excavated` y `cleared` en recursos compatibles, hasta una nueva operación de construcción.
- Las cámaras nuevas parten de la última perspectiva. No se copian pistas temporales, elecciones, audio, texto, datos o efectos. Se conservan identidades, contexto académico, iluminación, clima y filtro. Los movimientos sociales o cíclicos no se convierten en posiciones finales. Las pistas de transporte y ocupación se rechazan.
- Eliminar una referencia no elimina los mapas locales ni los actores. La operación se incluye en el historial del editor. Las escenas anteriores no se modifican al continuar.
- Limitaciones: plano 960×540, snapshots explícitos sin sincronización bidireccional, sin georreferenciación ni simulación continua. Las operaciones de construcción posteriores pueden generar un salto visual si no coinciden con el estado anterior.
