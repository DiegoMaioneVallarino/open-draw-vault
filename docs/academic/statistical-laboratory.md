# v0.47.0 — Statistical Laboratory

Cinco vistas nuevas dentro de Datos y visualizaciones. No requieren dependencias externas ni cambian el esquema de los datasets. Cada vista comparte el límite de 16 vistas por escena y 256 filas por conjunto. Tamaño mínimo de vista 300 × 200.

- Regresión y residuos: ajuste lineal OLS con intercepto; pares válidos por fila, Pearson r, R² (indefinido cuando Y es constante), RMSE y residuos en función de X. No interpreta correlación como causalidad. X constante o menos de dos pares impiden el ajuste.
- Predicción: valor ajustado en X configurable, intervalo de predicción individual t (80–99%), no intervalo de confianza de la media. La API también calcula el intervalo de la media. Exige más de dos pares y error residual positivo para mostrar incertidumbre. Extrapolación explícitamente señalada; presupone linealidad, independencia, normalidad y homocedasticidad de errores. No implica pronóstico fiable.
- Media móvil: promedio retrospectivo de 2–64 filas consecutivas; no imputa ni conecta huecos. El eje representa orden de filas, no fechas ni intervalos reales.
- Welch: contraste bilateral de diferencia A-B de medias independientes, errores estándar no agrupados, grados de libertad de Welch-Satterthwaite fraccionarios, IC y valor p. A es Y y B es X. No supone igualdad de varianzas; requiere independencia y normalidad o aproximación adecuada. No usar para datos pareados. Sin variación en ambas muestras o menos de dos valores por muestra no se estima.

Las vistas pueden recalcularse con el revelado de filas; dominios de regresión/residuos/predicción y Welch pueden adaptarse a los resultados. Fuentes de las tres escenas: datos sintéticos, no mediciones. No se automatiza la comprobación de supuestos, ni hay regresión múltiple, no lineal, intervalos simultáneos, ARIMA o pronóstico temporal.

Ejemplo: `examples/statistical-laboratory.json`. En el inspector, Datos y visualizaciones → Tipo, elige una de las cinco modalidades y selecciona columnas; para predicción configura X y confianza; para Welch la confianza; para tendencia la ventana. Los resultados recalculan al modificar el dataset. Conserva las propiedades de geometría y tiempo de Data Core.

Pruebas numéricas contrastadas con SciPy (referencias OLS y Welch), tratamiento de faltantes, persistencia, revelado, validación y exportación MP4 específica.
