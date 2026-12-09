# Orbital Systems — v0.53.0

Cuatro modos: órbita relativa, binaria, jerarquía planeta-satélite y tres planetas. Las masas iniciales proceden del registro de cuerpos celestes de la v0.52; semiejes y excentricidades de Tierra-Sol y Tierra-Luna son valores de referencia aproximados, no elementos osculantes fechados. Los demás ejemplos son sintéticos.

## Modelo

Usa km, kg y segundos internamente. mu = G(M+m)/10^9, n = sqrt(mu/a^3), P = 2π/n. La anomalía media avanza uniformemente, y E-e sin E=M se resuelve por bisección. La posición relativa es (a(cos E-e), a sqrt(1-e²) sin E), girada por el ángulo del periastro. Las velocidades se obtienen por diferenciación analítica. Los sectores P/12 tienen área igual: 0.5 sqrt(mu*a*(1-e²))*P/12. Las posiciones binarias son -m/(M+m) r y M/(M+m) r. Para la jerarquía se suma el vector local del satélite a la posición planetaria.

## Interfaz y persistencia

`scene.orbitalViews` (hasta 8), cuatro modos, campos de colocación en pantalla, color y tiempo representado independiente de la duración del vídeo. La edición de las referencias crea copias. Se conserva en JSON y plantillas, se ajusta con fitDuration. Exportación de 101 filas por vista a Data Core: tiempo, posición y velocidad relativa de la primera órbita, distancia, rapidez, periodo; cuatro columnas adicionales según modo para otras posiciones.

## Límites

Elipses coplanares ligadas, 0 ≤ e ≤ 0.95. Sin validación de estabilidad orbital, tamaños físicos de marcadores, colisiones, relatividad, inclinación 3D, perturbaciones, efemérides ni sincronización automática con vistas Celestial Builder. La estrella central se mantiene fija en los modos no binarios: aproximación adecuada cuando las masas orbitantes son pequeñas frente a la central. La vista jerárquica ancha contiene un detalle ampliado del satélite. El segmento de velocidad muestra dirección, no longitud proporcional a la rapidez. La animación es determinista; no integra ecuaciones paso a paso.
