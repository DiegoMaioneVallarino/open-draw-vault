# Waves & Optics v0.49.0

En Propiedades → Escena → Ondas y óptica, seleccione el modelo, configure parámetros y confirme. Cada escena admite ocho vistas independientes. La duración física controla la fase de las ondas; los diagramas ópticos son estáticos durante su intervalo de visibilidad. Los modelos no modifican actores ni terrenos.

- Transversal: y=A sin(kx−ωt+φ), k=2π/λ, ω=2πf, v=λf.
- Longitudinal: desplazamiento paralelo a x, con A/λ entre .001 y .12 para evitar inversión de orden de partículas; no es una simulación acústica de presión o densidad.
- Superposición: dos ondas de la misma frecuencia y longitud, propagándose en igual dirección, con amplitudes y fases independientes. Amplitud resultante por suma fasorial.
- Estacionaria: y=A sin(nπx/L) cos(ωt), λ=2L/n y f=v/λ; extremos fijos y armónicos enteros 1–8.
- Interfaz: n₁ sin θ₁=n₂ sin θ₂; ángulo reflejado igual al incidente. Si n₁>n₂ y θ₁ supera el ángulo crítico, no hay rayo transmitido. No se calculan coeficientes de intensidad, polarización ni ondas evanescentes.
- Lente convergente: 1/f=1/dₒ+1/dᵢ y M=−dᵢ/dₒ. dᵢ positivo real, negativo virtual, null en foco (imagen en infinito). Rayos paraxiales; los parámetros no garantizan validez física fuera de esa aproximación. El dibujo recorta rayos e imágenes fuera de cuadro.

Data Core recibe 101 muestras temporales de una sonda en x=λ/4 para ondas, o una fila de resultados estáticos para óptica. Los valores indefinidos se guardan como null. Exportar es crear una instantánea, no establecer una conexión dinámica. Las escalas gráficas son automáticas y no son calibraciones globales del mundo. No hay difracción, dispersión cromática ni simulación electromagnética. Los resultados sirven para modelos didácticos idealizados y no certifican experimentos reales.
