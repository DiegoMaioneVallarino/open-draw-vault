# v0.52.0 — Celestial Builder

Base: v0.49.0. Las etapas v0.50 (Thermodynamics & Fluids) y v0.51 (Fields & Modern Physics) se posponen por decisión del usuario; no se consideran realizadas.

En Propiedades → Escena → Cuerpos celestes, elige una referencia editable o una familia, ajusta los parámetros y confirma. Cada escena admite 8 vistas, con posición, tamaño, intervalo y horas representadas independientes. Guarda resultados en Data Core para obtener una fila de magnitudes calculadas. El comparador A/B usa radios lineales comunes, sin tamaño mínimo artificial. Los radios subpíxel se indican explícitamente.

## Modelo
Radio en km, masa en kg, temperatura en K y periodo de rotación con signo en horas. Un periodo negativo invierte la rotación ilustrativa. Volumen esférico = 4πR³/3; densidad = M/V; gravedad = GM/R²; velocidad de escape = sqrt(2GM/R). Para estrellas únicamente, luminosidad de cuerpo negro = 4πR²σT⁴. Constantes G=6.67430e-11 SI, σ=5.670374419e-8 SI. No se calcula estructura interna, evolución estelar, estabilidad ni rotación diferencial. Masa y radio editables no certifican que exista un cuerpo físicamente viable. La gravedad no incluye oblaticidad ni fuerzas centrífugas.

## Procedencia
Referencias redondeadas del Sol, ocho planetas, Luna y Plutón. Radios medios, masas y periodos aproximados procedentes de las siguientes tablas; temperaturas planetarias de referencia convertidas desde °C a K (redondeadas); para el Sol temperatura efectiva. Las temperaturas no son directamente equivalentes entre superficies, atmósferas y fotosferas.
- NASA Planetary Fact Sheet: https://nssdc.gsfc.nasa.gov/planetary/factsheet/
- JPL Planetary Physical Parameters: https://ssd.jpl.nasa.gov/planets/phys_par.html
- NASA Sun Fact Sheet: https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html

El asteroide y cometa iniciales son ficticios. Texturas, anillos, ejes y colas son geometría original esquemática, no imágenes observacionales ni mapas. El color no es una medida de temperatura. Las vistas individuales tienen escalas gráficas distintas; no comparar sus diámetros dibujados. Solo el comparador tiene escala lineal común. No se simulan órbitas, eclipses o dinámica gravitatoria en esta versión.
