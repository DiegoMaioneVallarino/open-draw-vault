# Probability Engine — v0.45.0

El panel **Propiedades → Escena → Probabilidad y experimentos** crea hasta 8 vistas fijas en pantalla. Elige modo, modelo, parámetros, título, geometría y tiempo; confirma para insertar o actualizar. Las vistas se guardan en `scene.probabilityViews` y se reproducen en el motor de escenas, plantillas académicas y exportación MP4. No dependen de un dataset preexistente.

## Modelos

| Modelo | A | B | Restricción |
|---|---|---|---|
| Normal | Media | Desviación típica | Desviación positiva |
| Uniforme continua | Mínimo | Máximo | Amplitud ≥ 0.001 |
| Exponencial | Tasa | — | Tasa positiva |
| Binomial | Número de ensayos | Probabilidad de éxito | 1–60 ensayos, p en [0,1] |
| Poisson | Tasa | — | 0.01–30 |
| Bernoulli | Probabilidad de éxito | — | p en [0,1] |
| Dado uniforme | Caras | — | 2–20 caras |

Las curvas continuas muestran **densidad**, no masa en un punto. Las discretas muestran **masa de probabilidad**. Se calculan esperanza y varianza teóricas. El dominio normal se trunca a media ± 4 desviaciones; el exponencial a 8/λ. El pie indica la masa visible. Poisson agrupa el resto de la cola. Los experimentos continuos emplean intervalos de amplitud igual y añaden categorías de cola explícitas (excepto uniforme, cuyo soporte es finito).

## Experimentos y datos

Hasta 2048 observaciones por experimento. El generador Mulberry32 utiliza una semilla entera de 32 bits. El prefijo de muestras visible crece con la reproducción. Volver a un fotograma conserva las observaciones. Las barras enfrentan masa teórica y frecuencia relativa observada; el eje Y se ajusta a las frecuencias visibles. Las etiquetas de intervalos continuos indican sus extremos inferiores; las colas se identifican explícitamente. **Guardar muestra en Data Core** guarda los primeros 256 resultados como máximo, como copia independiente, con columnas Ensayo y Resultado. No representa mediciones externas.

## Árbol condicional

Dos acontecimientos binarios: P(A), P(B|A) y P(B|no A). Las cuatro hojas muestran probabilidades conjuntas, cuya suma es uno. No supone independencia salvo que ambas probabilidades condicionales coincidan.

## Alcance

Modelo educativo, no motor de inferencia ni simulador físico. La CDF normal usa aproximación numérica de erf (error absoluto del orden de 1.5e-7 para erf); Poisson se limita a λ ≤ 30. No incluye distribuciones conjuntas continuas, generadores criptográficos ni árboles de profundidad arbitraria. El usuario conserva la responsabilidad de justificar los supuestos del modelo.
