# Statistical Inference — v0.46.0

Cuatro tipos de `scene.inferenceViews` (máximo 8): `confidence`, `hypothesis`, `bootstrap`, `sampling`. Todas las vistas son superposiciones en pantalla con geometría, intervalo de reproducción y color. Se guardan como referencias y parámetros; nunca se guardan resultados aleatorios como fuente de verdad. Las tres primeras leen columnas numéricas de Data Core y omiten `null`. La edición de datos conserva las referencias válidas; la eliminación de un conjunto elimina sus vistas dependientes.

## Inferencia de la media

El intervalo bilateral es media ± t crítico × s/√n, con n−1 grados de libertad y confianza entre 80% y 99%. El contraste bilateral usa t=(media−media nula)/(s/√n) y p=P(|T|≥|t|) con T de Student. El cálculo utiliza beta incompleta regularizada y bisección del cuantil. Se requiere una muestra de al menos dos datos y variación positiva. Se muestra «no rechazar H0», no «aceptar H0». El área sombreada representa las regiones críticas, no el valor p. Las inferencias requieren observaciones independientes y normalidad para la validez exacta del procedimiento t, o una aproximación apropiada. No se prueban los supuestos automáticamente. Un intervalo de confianza frecuentista no es la probabilidad de que el parámetro fijo esté dentro del intervalo observado.

## Bootstrap y distribución de medias

Bootstrap remuestrea con reemplazo una columna, con el mismo tamaño de la muestra original. El intervalo percentil emplea cuantiles R7 de las medias remuestreadas. Es aproximado; las muestras pequeñas, dependientes o constantes pueden no permitir una estimación adecuada. Se muestran intervalos a partir de 20 réplicas visibles (512 como máximo; se aconseja usar el máximo, en especial para colas). No se implementa BCa. Las muestras constantes se marcan como no informativas.

La distribución de medias genera réplicas de tamaño 2–64 a partir de cualquiera de los siete modelos de Probability Engine. Se compara la media observada de las réplicas con E[X] y su dispersión con σ/√n. Las réplicas se revelan de forma determinista, con semilla y ejes estables. Las vistas de muestreo con idéntico modelo en una escena comparten el eje X, aunque los ejes de frecuencia son locales. No se simula una población finita sin reemplazo. Las simulaciones son didácticas, no evidencia de un fenómeno real.

## Uso

Propiedades → Escena → Inferencia estadística. Seleccionar modalidad, fuente de datos o modelo, parámetros e intervalo temporal; confirmar. Demo `Laboratorio de inferencia estadística` y `examples/inference-lab.json`. No incluye regresión, contrastes de dos muestras ni ajuste por comparaciones múltiples.
