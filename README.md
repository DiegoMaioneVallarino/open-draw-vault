# Open Draw Vault

Editor en español para componer animaciones con ilustración vectorial original. El catálogo incluye 354 recursos, entre ellos 156 animales y 35 personas, además de flores, extraterrestres, árboles, rocas, objetos, herramientas, vehículos e instrumentos. El editor tiene 46 fondos, 23 demostraciones, 21 opciones de filtro, 30 efectos de partículas, 12 estados de clima, 14 movimientos y 10 transiciones. El navegador guarda el proyecto localmente.

Explora **Personajes** para ver personas y extraterrestres, y **Mundo** para ver árboles, rocas, objetos, herramientas, vehículos e instrumentos. En **Animales**, los filtros **Aves** e **Insectos** permiten explorar especies voladoras. Haz clic en una figura para incorporarla a la escena. Usa **Añadir por nombre** o la tecla **N** para buscar en todo el catálogo por nombre o alias en español.

Puedes ampliar el catálogo con hasta 24 ilustraciones SVG propias. Los archivos deben contener geometría SVG básica y ocupar hasta 80 KB. Al descargar el guion, las figuras importadas se incluyen en `customAnimals` para poder abrir el proyecto en otro navegador.

## Ejecutar

Requiere Node.js 22.13 o posterior. Sin dependencias que instalar.

```sh
npm run dev
```

El servidor imprime la dirección del editor. Para habilitar la generación puedes iniciar el proceso con la variable de entorno `OPENAI_API_KEY` o introducir una clave de OpenAI en **Generar con IA**. El servidor envía el guion a la API de Responses con salidas JSON estructuradas. La clave introducida en el formulario se utiliza para esa solicitud y se borra del campo. El modelo predeterminado es `gpt-4.1-mini`.

## Entornos

Abre **Entornos** y elige **Fondos** para cambiar el entorno de la escena activa. El buscador filtra por nombre, identificador y descripción tanto los fondos como las demostraciones. En **Demostraciones** puedes cargar secuencias de varias escenas con animales y movimientos preparados para cada entorno nuevo. Prueba **Luces de ciudad** para ver la lluvia de neón, **Viaje de la costa al arrecife** para explorar el bosque de kelp o **Del taller a la Luna** para combinar vehículos, herramientas y transiciones. Los efectos de ambiente se calculan a partir de la posición en la línea de tiempo. Así, el fotograma que ves al mover el cabezal corresponde al que se exporta en SVG o WebM.

| Entorno | Valor de `background` | Ambiente |
| --- | --- | --- |
| Bajo el agua | `ocean` | Arrecife, luz submarina y burbujas |
| Abismo marino | `abyss` | Profundidades y bioluminiscencia |
| Cosmos | `cosmos` | Planetas, nebulosa y estrellas |
| Polar | `arctic` | Montañas heladas, nieve y auroras |
| Volcánico | `volcanic` | Montañas de lava y partículas de ceniza |
| Sabana | `savanna` | Llanura con acacias |
| Bosque | `forest` | Montañas y coníferas |
| Desierto | `desert` | Dunas y cactus |
| Noche | `night` | Llanura bajo la luna |
| Selva tropical | `rainforest` | Dosel denso, lianas y humedad entre los árboles. |
| Pantano | `swamp` | Agua quieta, juncos e islas de barro. |
| Costa tropical | `beach` | Palmeras, arena clara y espuma sobre la orilla. |
| Valle alpino | `alpine` | Picos nevados, pradera y un lago de montaña. |
| Bosque otoñal | `autumn` | Robles cobrizos y un sendero cubierto de hojas. |
| Jardín de cerezos | `cherry-garden` | Cerezos en flor, un estanque y un puente rojo. |
| Pradera florida | `prairie` | Hierba abierta con flores bajas y colinas suaves. |
| Cañón rojo | `canyon` | Estratos rojizos y un río entre paredes de roca. |
| Acantilados costeros | `coastal-cliffs` | Paredes de piedra, mar abierto y un faro. |
| Granja | `farm` | Granero, cercas y surcos de cultivo. |
| Pueblo de piedra | `village` | Casas de tejado, chimeneas y una plaza de adoquines. |
| Ciudad | `city` | Avenida frente a un horizonte de edificios. |
| Ciudad neón | `neon-city` | Rascacielos nocturnos y reflejos de colores en la avenida. |
| Gruta de cuarzo | `cave` | Cuarzos iluminados entre estalactitas y roca púrpura. |
| Bosque de hongos | `mushroom-grove` | Un sotobosque fantástico con sombreros gigantes. |
| Superficie lunar | `lunar` | Cráteres, relieve gris y un planeta en el horizonte. |
| Bosque de kelp | `kelp-forest` | Columnas de algas altas y haces de luz submarina. |
| Taller | `workshop` | Ventanal, banco de trabajo y panel para herramientas. |
| Puerto | `harbor` | Muelles, almacenes y agua alrededor de un embarcadero. |
| Tundra | `tundra` | Llanura nevada con pinos dispersos y un cielo pálido. |
| Glaciar | `glacier` | Paredes de hielo azul, témpanos y un lago helado. |
| Oasis | `oasis` | Dunas, palmeras y un estanque de agua turquesa. |
| Valle de géiseres | `geyser` | Piscinas termales, vapor y un géiser en erupción. |
| Bosque de bambú | `bamboo-forest` | Cañas altas, luz filtrada y niebla entre los tallos. |
| Cascada | `waterfall` | Una caída de agua entre paredes verdes y un estanque. |
| Arrozales en terraza | `rice-terraces` | Laderas escalonadas con agua y brotes verdes. |
| Lago al amanecer | `lake-dawn` | Agua en calma, montañas violetas y el sol en el horizonte. |
| Cenote | `cenote` | Agua turquesa bajo una apertura en la roca y raíces colgantes. |
| Selva con pirámide | `pyramid-jungle` | Un templo escalonado que asoma entre el follaje. |
| Campo de agave | `agave-field` | Hileras de agave azul bajo un volcán lejano. |
| Noche de muertos | `day-of-dead` | Cempasúchil, velas y papel picado bajo la luna. |
| Ruinas sumergidas | `sunken-ruins` | Columnas rotas, arena y rayos de luz bajo el agua. |
| Nebulosa | `nebula` | Gas violeta y rosa, un planeta anillado y estrellas. |
| Planeta rojo | `mars` | Dunas rojizas, rocas oscuras y dos lunas diminutas. |
| Islas flotantes | `sky-islands` | Islas de roca entre nubes y un cielo despejado. |
| Pueblo nevado | `snowy-village` | Casas con tejados helados y ventanas encendidas. |
| Campo de girasoles | `sunflower-field` | Girasoles en filas bajo un cielo claro y colinas suaves. |

Los guiones anteriores que usan `ocean` se abren con el entorno actualizado **Bajo el agua**.

**Luz del bioma** ajusta cuánto influye la paleta del entorno en los elementos vectoriales de la escena. El valor inicial es 72. Usa 0 para conservar sus colores originales o eleva el valor para intensificar la adaptación al entorno. La intensidad se guarda en el guion y se aplica en la reproducción y las exportaciones de escena.

## Catálogo ampliado

La última ampliación añade 54 animales y 46 elementos del mundo. Todos se pueden buscar por nombre o alias en español (por ejemplo `tlacuache`, `cempasúchil` o `guepardo`).

- **Mamíferos (24 nuevos):** oso pardo, jaguar, guepardo, leopardo, mono, ardilla, castor, zorrillo, armadillo, oveja, burro, tapir, facóquero, oso hormiguero, zorro del desierto, lince, wómbat, ornitorrinco, tlacuache, coatí, xoloitzcuintle, además de orca, narval y morsa en el agua.
- **Aves (10):** cisne, ganso, guajolote, gallina, garza, cóndor, quetzal, buitre, correcaminos y loro.
- **Reptiles y anfibios (6):** dragón de Komodo, cobra, tortuga gigante, tortuga marina, rana dardo y rana de ojos rojos.
- **Peces (5):** koi, cirujano azul, pez ángel, pez espada y tiburón martillo.
- **Insectos e invertebrados (9):** monarca, abejorro, grillo, cigarra, mosquito, erizo de mar, cangrejo ermitaño, camarón y ciempiés.
- **Árboles y plantas (9):** saguaro, nopal, agave, ahuehuete, jacaranda, secuoya, platanero, pino nevado y ciprés.
- **Rocas (5), flores (4):** peñasco, mojón de piedras, roca volcánica, pilar de roca y guijarros; cempasúchil, rosa, loto y campanilla.
- **Objetos (15):** pirámide escalonada, iglú, molino, cabaña, ofrenda de muertos, piñata, calavera de azúcar, espantapájaros, tipi, nido, tronco, tocón, fuente, buzón y nenúfares.
- **Vehículos (6):** canoa, trineo, camioneta, avioneta, carreta y motocicleta.
- **Herramientas (3) e instrumentos (4):** caña de pescar, horca y antorcha; marimba, bongós, guitarrón y clarinete.

Las nuevas demostraciones son **México vivo**, **Círculo polar**, **Oasis y géiseres**, **Islas y profundidades** y **Un día de campo**.

## Filtros y transiciones

Usa **Filtro** para cambiar el aspecto de la escena completa y ajustar la intensidad de 0 a 100. Los tipos son `none`, `warm`, `cool`, `sepia`, `mono`, `contrast`, `pastel`, `film`, `neon`, `golden-hour`, `moonlight`, `teal-orange`, `rose`, `forest-green`, `arctic-blue`, `ink`, `high-key`, `low-key`, `infrared`, `comic`, `copper`.

**Transición de salida** controla el paso desde la escena actual hasta la siguiente. Los tipos son `cut`, `dissolve`, `wipe`, `fade`, `iris`, `wipe-up`, `split`, `diagonal`, `flash`, `slide`. El efecto ocupa el tramo final de la escena y conserva la duración total del proyecto. La última escena termina en su propio fotograma.

## Clima y acciones

En el inspector de escena, abre **Clima** para elegir un estado inicial y uno final. Usa el mismo modo en ambos para que las condiciones se mantengan. Si son distintos, **Transición** sitúa el punto medio del cambio como porcentaje de la duración de la escena. Por ejemplo, al 50 % de una escena de ocho segundos la transición se centra en el segundo cuatro. La intensidad se aplica a ambos estados.

| Clima | Valores de `start` y `end` |
| --- | --- |
| Despejado | `clear` |
| Lluvia | `rain` |
| Tormenta | `storm` |
| Niebla | `fog` |
| Viento | `wind` |
| Nevada | `snow` |
| Calor | `heat` |
| Tormenta de arena | `sandstorm` |
| Llovizna | `drizzle` |
| Granizada | `hail` |
| Caída de ceniza | `ashfall` |
| Neblina marina | `sea-mist` |

Selecciona una figura y usa **Acción**. Puedes sostener una herramienta, hacer un gesto de golpe, cavar, regar, conducir un vehículo, tocar un instrumento o animar el aleteo de un ave. Elige el recurso asociado en el selector de la acción. Para desplazar un vehículo por tierra, usa **Rodar** en el selector de movimiento. El movimiento de la figura y su acción se reproducen al mismo tiempo.

## Partículas

En el inspector de la escena, abre **Partículas** para combinar hasta ocho efectos y ajustar la densidad de cada uno. Los efectos se reproducen cuando mueves el cabezal y se incluyen en los fotogramas SVG y los vídeos WebM. El interruptor **Atmósfera animada** controla la animación integrada del entorno. Las partículas de la escena tienen sus propios controles.

| Efecto | Valor de `type` |
| --- | --- |
| Pétalos | `petals` |
| Polen | `pollen` |
| Burbujas | `bubbles` |
| Luciérnagas | `fireflies` |
| Polvo estelar | `stardust` |
| Nieve | `snow` |
| Brasas | `embers` |
| Gotas de lluvia | `rain` |
| Hojas | `leaves` |
| Polvo | `dust` |
| Salpicaduras | `splash` |
| Humo | `smoke` |
| Confeti | `confetti` |
| Destellos | `sparkles` |
| Bruma rasante | `mist` |
| Rocío marino | `sea-spray` |
| Nubes ligeras | `cloud-whisps` |
| Hojas de arce | `maple-leaves` |
| Semillas al viento | `seed-fluff` |
| Humo de chimeneas | `chimney-smoke` |
| Lluvia de neón | `neon-rain` |
| Motas de cristal | `crystal-motes` |
| Esporas | `spores` |
| Meteoros | `meteors` |
| Plancton | `plankton` |
| Motas a contraluz | `dust-shafts` |
| Notas musicales | `music-notes` |
| Corazones | `hearts` |
| Granizo | `hail` |
| Plumas | `falling-feathers` |

## Guion

Abre **Guion JSON** y pega o importa un archivo con esta estructura.

```json
{
  "title": "Mariposas en el claro",
  "scenes": [
    {
      "name": "Un vuelo entre el polen",
      "duration": 4,
      "background": "forest",
      "lighting": 72,
      "filter": { "type": "pastel", "strength": 30 },
      "transition": { "type": "cut", "duration": 0.8 },
      "weather": { "start": "clear", "end": "wind", "intensity": 35, "transition": 65 },
      "animals": [
        { "id": "flower-daisy", "x": 448, "y": 476, "scale": 1.35, "animation": "idle", "flip": false },
        { "id": "butterfly", "x": 480, "y": 340, "scale": 1.05, "animation": "fly", "flip": false }
      ],
      "particles": [
        { "type": "pollen", "density": 35 }
      ]
    }
  ]
}
```

- `duration` está en segundos y admite valores de 0.5 a 60.
- `x` e `y` sitúan el centro inferior de la figura en un lienzo de 960 × 540. `scale` va de 0.15 a 3.
- `background` es el identificador del entorno que ocupa el lienzo.
- `lighting` es opcional en el editor y acepta un entero de 0 a 100. Cuando se omite, la escena usa 72.
- `filter` es opcional y utiliza un `type` de la lista de filtros y un entero `strength` de 0 a 100.
- `transition` es opcional. `type` elige el efecto de salida y `duration` indica su duración solicitada en segundos, de 0.25 a 3.
- `weather` es opcional. `start` y `end` usan los valores de la tabla de clima. `intensity` acepta enteros de 1 a 100 y `transition` acepta enteros de 0 a 100.
- `atmosphere` es opcional y controla los efectos del entorno animado. Usa `false` para desactivarlos. En los guiones anteriores y las escenas generadas con IA se activan por defecto.
- `animals` contiene todos los elementos vectoriales de la escena, incluidos personajes, plantas, rocas, herramientas, vehículos e instrumentos. Consulta el catálogo integrado en `dist/catalog.mjs`. El editor también acepta los nombres y alias en español.
- `animation` elige el movimiento de la figura. Acepta `idle` (reposo), `walk` (caminar), `bounce` (saltar), `fly` (volar), `swim` (nadar), `float` (flotar), `orbit` (orbitar), `roll` (rodar), `run` (correr), `sway` (balancearse), `flutter` (revolotear), `drift` (ir a la deriva), `dance` (bailar), `spin` (girar).
- `action` es opcional en cada figura y se guarda como `{ "type": "...", "asset": "..." }`. Usa `none` o `flap` con `asset: null`. Con `hold`, `swing`, `dig` y `water`, indica el identificador de una herramienta. Con `ride`, indica el de un vehículo. Con `music`, indica el de un instrumento.
- `particles` es opcional en el editor. Cada efecto usa un `type` de la tabla y una `density` entera de 1 a 100. La generación con IA devuelve una lista vacía si la escena no necesita partículas.
- Cada proyecto admite hasta 48 escenas, con hasta 48 figuras por escena.

**Exportar** descarga un fotograma SVG, el guion JSON editable o la animación completa en WebM. La exportación de vídeo usa MediaRecorder y se realiza en tiempo real.

## Compilar

```sh
npm run build
```

El comando genera el Worker de Sites en `dist/server/index.js` con todas las ilustraciones y el editor. El manifiesto de origen está en `.openai/hosting.json`.

`npm run build:offline` genera `out/open-draw-vault.html` para usar el editor en el navegador sin servidor. Para acceder a **Generar con IA**, usa `npm run dev` y abre `http://localhost:3000`.

## Dirección y storyboard

En **Entornos → Demostraciones → Luma y la tormenta**, reproduce la toma de siete segundos. Abre **Storyboard**, elige la figura `luma` y pulsa un tramo de su pista. Puedes mover el cabezal, cambiar el inicio y la duración, añadir o quitar acciones, seleccionar la figura de destino o arrastrar sobre la vista previa para fijar el destino de un desplazamiento. **Aplicar al editor** confirma la edición y **Deshacer** permite recuperarla. Para probar el guion por separado, importa `examples/luma.json`.

El formato v2 añade `sceneId`, `narration`, `assetId` y `actorId`. Se conserva `id` como alias de recurso para proyectos anteriores. Reutiliza el mismo `actorId` para el mismo personaje en tomas distintas. Las figuras con pista siguen sus posiciones temporizadas. Una pista vacía conserva el movimiento cíclico del editor. Los tiempos son segundos locales de la toma. Ordena los tramos sin solapamientos. Los efectos discretos comienzan en `start` y persisten hasta otra orden.

| Acción | Datos además de start y length | Efecto |
|---|---|---|
| move | x, y | Interpola hasta el punto del lienzo. |
| approach | target | Llega al punto inicial de otro actor de la toma. |
| wait | | Mantiene la posición. |
| turn | | Invierte la orientación horizontal. |
| behind | target | Pasa a la capa inmediatamente anterior al índice de composición del destino. |
| hide / show | | Oculta o vuelve a mostrar la figura. |

## API de proyectos en Node

El servidor de `npm run dev` guarda los proyectos creados por API en SQLite dentro de `.fauna-data`. Puedes elegir otra carpeta con `FAUNA_DATA_DIR`. La API persistente requiere el servidor Node. El Worker estático compilado conserva el generador del editor. El HTML autónomo permite abrir, editar y exportar guiones locales.

Desde PowerShell en la carpeta que contiene `package.json`:

```powershell
$env:OPENAI_API_KEY = 'TU_CLAVE_DE_OPENAI'
$env:FAUNA_API_TOKEN = 'TU_TOKEN_PRIVADO_DE_INTEGRACION'
npm run dev
```

Desde una segunda ventana PowerShell, asigna a `FAUNA_API_TOKEN` el mismo valor y envía la narración:

```powershell
$headers = @{ Authorization = "Bearer $env:FAUNA_API_TOKEN"; 'Idempotency-Key' = 'cuento-luma-001' }
$body = @{ narration = 'Luma es un ajolote. Cruza el pantano. Otro ajolote la sigue. Luma espera y se esconde detrás de una roca.' } | ConvertTo-Json
$r = Invoke-RestMethod -Method Post -Uri 'http://localhost:3000/api/v1/projects' -Headers $headers -ContentType 'application/json; charset=utf-8' -Body ([Text.Encoding]::UTF8.GetBytes($body))
Start-Process $r.editorUrl
```

La respuesta incluye `projectId`, `editorUrl` y `project`. El enlace abre el storyboard con una credencial de lectura específica del proyecto en el fragmento de la URL. Quien lo recibe puede leer esa versión. Aplicarla al editor guarda una copia editable en ese navegador. También puedes consultar `GET /api/v1/projects/{projectId}` con el token de integración. Repetir la misma narración y clave devuelve el mismo proyecto. Reutilizar la clave con otra narración devuelve 409. El servidor devuelve 422 si el proyecto generado incumple el formato.

Con `FAUNA_API_TOKEN` configurado, la clave OpenAI del servidor se reserva para la ruta autenticada. El formulario **Generar con IA** admite una clave por solicitud. Ejecuta `npm test` para verificar migración, reproducción, validación, persistencia e idempotencia.

## Segunda entrega · Cine

Abre **Entornos → Demostraciones → Luma y la tormenta → Storyboard**. En **Cámara, voz y subtítulos** puedes ajustar el acercamiento, seguir una figura, cargar una grabación y colocar un trueno, una campana o una gota en el cabezal. **Reproducir toma** permite escuchar y revisar el borrador. **Aplicar al editor** confirma los cambios.

Cada toma admite hasta 60 segundos. La voz importada se convierte a PCM mono de 24 kHz. La duración de la grabación reajusta proporcionalmente los tiempos de las acciones y sonidos. En una grabación importada, las marcas de subtítulos iniciales se estiman por longitud del texto y son editables. **Generar voz con IA** usa OpenAI, sintetiza por fragmentos y fija los subtítulos con la duración real de cada fragmento. La clave por solicitud se utiliza en el servidor Node. El HTML autónomo permite trabajar con grabaciones locales. Los proyectos con voz pueden superar la cuota de almacenamiento del navegador; **Exportar → Guion JSON** incluye el audio.

**Revisar la toma con IA** permite cambiar toda la escena o solo la figura seleccionada. Compara la versión original y la propuesta con el cabezal, acepta o descarta y aplica al editor. Si cambia la narración, la propuesta retira la locución anterior y prepara subtítulos para volver a grabarla.

### Renderizado en Node

Para crear MP4 instala FFmpeg con el decodificador **librsvg** y los codificadores **libx264** y **aac**. Comprueba la instalación en Windows con `ffmpeg -decoders | findstr librsvg` y `ffmpeg -encoders | findstr "libx264 aac"`. Si el ejecutable está fuera del PATH, configura `FAUNA_FFMPEG` con su ruta. Ejecuta el servidor y configura `FAUNA_API_TOKEN` como en la sección anterior. El editor servido por Node ofrece **Exportar → MP4 en el servidor**. Los proyectos del catálogo integrado se renderizan a 960 × 540 y 24 fps. El estado y el MP4 final se guardan en `.fauna-data/renders`. Si se reinicia el servidor durante una exportación, el trabajo se marca como interrumpido y puede solicitarse de nuevo.

| Petición | Uso |
|---|---|
| POST /api/v1/projects | Envía `narration` o un `project` completo. El campo opcional `voice: true` añade voz sintetizada a las tomas narradas que carecen de ella. |
| POST /api/v1/projects/{id}/revisions | Envía `sceneId`, `instruction` y opcionalmente `actorId`. Devuelve un nuevo proyecto y enlace para revisión. El proyecto original conserva su propia URL. |
| POST /api/v1/projects/{id}/renders | Devuelve 202 con `statusUrl`. Admite `{}`, o los opcionales `voice`, `captions` y `project` para exportar una copia editada. |
| GET {statusUrl} | Devuelve `queued`, `rendering`, `ready` o `failed`. Cuando termina incluye `downloadUrl`. |
| GET {downloadUrl} | Descarga el MP4 con audio AAC y subtítulos dibujados sobre la imagen. |

Las escrituras requieren el token de integración. Para consultar estado o descargar basta el token de integración o la credencial de lectura específica del proyecto. Las URLs de trabajo son relativas al servidor.

Ejemplo PowerShell para exportar una historia ya creada usando `$r.projectId` y `$headers` del ejemplo anterior:

```powershell
$base = 'http://localhost:3000'
$job = Invoke-RestMethod -Method Post -Uri "$base/api/v1/projects/$($r.projectId)/renders" -Headers $headers -ContentType 'application/json' -Body '{"voice":true,"captions":true}'
do {
  Start-Sleep -Seconds 2
  $status = Invoke-RestMethod -Uri ($base + $job.statusUrl) -Headers $headers
} while ($status.status -in 'queued','rendering')
if ($status.status -ne 'ready') { throw $status.error }
Invoke-WebRequest -Uri ($base + $status.downloadUrl) -Headers $headers -OutFile 'historia.mp4'
```

La demostración incluida combina una pista de efectos, cámara y subtítulos. Puedes incorporar tu propia voz antes de exportar.

## Historias ramificadas

Abre **Entornos → Demostraciones → Luma ante la tormenta** y pulsa **Probar historia**. Reproduce la primera toma y decide si Luma busca refugio o sigue los destellos. Puedes volver a la decisión anterior, reiniciar y descargar un guion lineal con las tomas recorridas. Importa ese guion en el editor para exportarlo como video.

Para crear tu historia, añade las tomas en la línea de tiempo. En **Storyboard → Decisiones y desenlaces**, selecciona una toma, elige qué debe ocurrir al terminar y vincula cada decisión con otra toma. Puedes permitir que una ruta vuelva a una toma anterior. **Aplicar al editor** guarda los cambios.

En JSON, `choices` admite hasta cuatro pares `{ "label": "...", "target": "sceneId" }`. Con `ending: true` la toma termina la historia. Las tomas sin esos campos continúan en el orden del proyecto. En el reproductor interactivo, cada toma comienza al aceptar la decisión. El editor y el servidor exportan la línea de tiempo en su orden habitual. Para renderizar un recorrido concreto, utiliza el JSON que descarga el reproductor.

## v0.10.0 — Motor paramétrico

Esta versión mantiene el formato de proyecto `version: 2` y el mismo editor. En **Mundo → Construcciones** aparecen Casa modular, Torre modular y Taller modular. Añade una figura, selecciónala y abre **Modificadores y variantes** en el inspector. Los deslizadores previsualizan el cambio; al confirmarlo se registra en el historial y se guarda el proyecto. Las variantes se guardan dentro del proyecto y pueden aplicarse a cualquier aparición del mismo recurso. Restablecer recupera los valores originales; Variar asigna una nueva semilla y una intensidad de variación cromática.

Los nueve parámetros generales son `rotation`, `width`, `height`, `opacity`, `primary`, `material`, `weathering`, `seed`, `variation`. Los materiales son tratamientos cromáticos (no texturas físicas). El color principal sustituye un color hexadecimal de relleno identificado en el SVG; no implica segmentación semántica completa de los recursos anteriores. Las construcciones admiten además `floors`, `windows`, `roof`, `wall`, `roofColor`, `trim`, `damage`. La puerta ocupa una posición de ventana en el piso inferior. Su geometría y las grietas se generan de forma reproducible. Para construcciones, `primary` actúa como sustitución del color de muros; restablece los parámetros si deseas recuperar la paleta original.

Prueba el preset **Calle de los constructores** o importa `examples/parametric-street.json`. La demo no requiere una API. La generación asistida emplea el esquema ampliado, con `parameters: null` para los objetos no modificados; una llamada real a OpenAI requiere configuración de API. La biblioteca histórica, rigs generalizados, texturas físicas, parámetros semánticos de todas las piezas y agrupaciones masivas pertenecen a versiones posteriores.

```sh
npm test
npm run build
npm run build:offline
npm run dev
```

Se recomienda Node.js 22.13 o superior (el servidor utiliza SQLite integrado). Para MP4 en servidor se necesita FFmpeg con librsvg y libx264. En modo autónomo no están disponibles las operaciones que requieren un servidor.

### v0.11.0 — Generador modular de personajes

La biblioteca incorpora 12 perfiles paramétricos (369 recursos en total). En **Personajes → Personas**, busca `modular`, añade un perfil y abre **Modificadores y variantes**. Los 17 parámetros específicos permiten cambiar edad visual, estatura, complexión, piel, cabello, peinado, barba, expresión, vestimenta, tres colores de vestuario, calzado, tocado, accesorio, postura y mirada. Las opciones se dibujan en SVG mediante un único generador; no son imágenes rasterizadas. El botón Variar genera rasgos reproducibles a partir de una semilla, conservando vestimenta y accesorios elegidos.

Los personajes pueden copiarse a otra escena conservando `actorId`. **Sincronizar apariencia** propaga manualmente los parámetros visuales a sus apariciones existentes, respetando expresión, postura, mirada, rotación, anchura, altura, opacidad y posición locales. La copia elimina acciones y pistas dirigidas de la escena de origen para evitar referencias inválidas. Las variantes se guardan por perfil de recurso dentro del proyecto y sobreviven a importación/exportación JSON y deshacer/rehacer.

Abre **Entornos → Demostraciones → El reparto de la expedición** o importa `examples/modular-cast.json`. El esquema de IA incluye los parámetros específicos, que son nulos para otros recursos. Las poses son estáticas; los ciclos articulados y la biblioteca de culturas históricas quedan para fases posteriores. Los 35 personajes anteriores conservan su arte original.

Verificación: `FAUNA_TEST_RENDER=1 npm test` (26 pruebas, incluidas exportaciones MP4 reales en un entorno con FFmpeg y librsvg). `npm run build` y `npm run build:offline` generan las dos builds.

### v0.12.0 — Civilizations Library

Cuatro paquetes culturales estilizados (Egipto antiguo, Roma antigua, Mesoamérica y Europa medieval), cada uno con 20 entradas: seis construcciones, seis perfiles del generador de personajes y ocho objetos/herramientas/transportes. Los nombres históricos describen inspiración artística, no reconstrucciones arqueológicas; Mesoamérica y Europa medieval son agrupaciones amplias, no culturas homogéneas.

- 80 entradas de catálogo adicionales (449 totales). Las 24 construcciones derivan de 16 arquetipos geométricos y ocho variantes. El resto incluye perfiles y equipamiento reutilizable, no 80 motores independientes.
- Filtros de cultura en Personajes y Mundo, alias de búsqueda y cuatro fondos específicos con iluminación ambiental. Cuatro demostraciones de dos escenas; JSON en `examples/demo-*.json`.
- Generador `cultural-building`: muros, cubierta/base, detalles, densidad de ornamentos y deterioro visual (pátina y marcas en la base); además de los parámetros comunes. La semilla determina las marcas. Sin cambios estructurales por daño en esta versión.
- Cuatro vestimentas y cuatro tocados nuevos en el generador de personajes. El equipamiento incluye anclajes de mano y asiento cuando corresponde. Se conservan los IDs anteriores.
- Metadatos de cultura y esquema de parámetros disponibles en el Worker y servidor local. No requiere una API para editar, reproducir o exportar los recursos.
- `FAUNA_TEST_RENDER=1 npm test` verifica también la exportación MP4 con FFmpeg; los tests de cultura cubren catálogo, búsqueda, parámetros, fondos, persistencia y render.

Pendiente: precisión histórica por región y periodo, rig articulado, conjuntos de edificios, formación de ejércitos, pruebas completas de interacción de navegador y llamada real al proveedor de IA.

### v0.13.0 — World Builder

- 13 recursos de asentamientos, con siete distribuciones y seis perfiles culturales.
- En **Mundo → Asentamientos**, añade un conjunto y abre **Modificadores y variantes**. Cambia distribución, cantidad (4–40), separación, variación de tamaño, vegetación, edificio destacado, suelo, caminos, colores y deterioro. La semilla reproduce la composición; el botón Variar crea otra.
- Los asentamientos reutilizan los edificios culturales y el generador modular. Se guardan como una sola capa lógica, con los parámetros y variantes del proyecto, sin crear 40 actores independientes.
- Dos demostraciones: **Cuatro mundos** y **Del campamento a la ciudad**. Los JSON correspondientes están en `examples/`.
- Caché acotada de 96 composiciones paramétricas. El renderizador compartido mantiene las configuraciones en la previsualización y la exportación.
- No incluye edición individual de edificios dentro del conjunto ni una simulación urbana. Las composiciones son estilizadas; la cantidad cuenta módulos de edificios o tiendas, sin contar caminos, vegetación o murallas.
- `npm test` y `FAUNA_TEST_RENDER=1 npm test` (FFmpeg instalado). 37 pruebas superadas con exportación real habilitada.

### v0.14.0 — Army & Crowd Engine

- 18 nuevos perfiles de agrupaciones (480 entradas de catálogo): ejército modular, infantería, caballería ilustrada, desfile, multitud, procesión, caravana, rebaño, bandada, banco de peces y ocho perfiles culturales de ejército/población.
- **Mundo → Agrupaciones → Modificadores y variantes**: 1–180 integrantes en una capa, cinco distribuciones visuales, separación, variación, colores, semilla, movimiento interno (quieto/marcha/paseo/flujo), velocidad y sincronización. Las agrupaciones humanas disponen de detalle compacto/detallado/automático; los ejércitos también tienen composición de unidades y color de estandartes.
- Los grupos humanos de hasta 24 integrantes usan el generador de personajes detallado en modo automático; a partir de 25 usan geometría compacta. Las agrupaciones animales usan siluetas vectoriales especializadas, no rigs de las especies existentes. La geometría y distribución se cachean (64 configuraciones), y los movimientos internos se calculan por tiempo local de escena.
- Compatible con variantes, JSON, direcciones de movimiento del actor, render de escena y exportación MP4. Dos demostraciones de cuatro escenas: Cuatro desfiles históricos y Poblaciones en movimiento; ejemplos JSON en `examples/`.
- Los movimientos son transformaciones de figuras completas, no animación esquelética, física ni simulación de combate. El límite de 180 es por agrupación, no una garantía de rendimiento con 48 agrupaciones simultáneas. No se puede seleccionar un individuo dentro del conjunto. El detalle histórico es ilustrativo. No se ha validado aún la interacción de navegador ni una llamada real al proveedor de IA.
- Verificación: `FAUNA_TEST_RENDER=1 npm test` (44 pruebas con exportación MP4 real), `npm run build`, `npm run build:offline`.

### v0.15.0 — Massive Library Expansion

El catálogo contiene 800 perfiles registrados (320 incorporaciones), de los cuales 296 nuevos son perfiles de 107 arquetipos SVG y 24 utilizan el generador de personajes de v0.11. No se cuentan las combinaciones arbitrarias de parámetros como entradas del catálogo. Algunos perfiles comparten geometría y difieren en acabado: no son 320 arquetipos independientes.

- Nuevas familias: infraestructura, mobiliario, alimentos, prehistóricos, criaturas, microorganismos, hongos, ciencia y salud, vida cotidiana e industria; ampliaciones de construcciones, transportes, objetos, herramientas, vegetación y flores.
- 4 paquetes culturales adicionales de 16 perfiles: Japón histórico, China histórica, Andes prehispánicos y Mesopotamia antigua. Cada paquete tiene 5 construcciones, 6 personajes y 5 objetos/elementos complementarios. Son aproximaciones estilizadas, con vestimenta modular genérica y entornos preexistentes; no reconstrucciones históricas ni nuevos generadores de ejércitos/asentamientos.
- 120 perfiles con `generator: library-shape`, parámetro `segments` (límites por arquetipo), color principal y los modificadores generales; otros perfiles usan los modificadores generales o el generador de personajes. Las variantes se conservan en el formato de proyecto existente.
- Los nuevos identificadores se derivan de la familia, el nombre y la cultura mediante un hash corto determinista. No renombrar las entradas publicadas sin migración. Se conservan todos los identificadores de la v0.14.
- Nuevos filtros de biblioteca sin alterar el layout principal; el área de filtros tiene desplazamiento vertical para conservar espacio para las ilustraciones. Las familias nuevas de Mundo se clasifican como `prop` para mantener compatibilidad con el motor. Las tres nuevas familias animadas están disponibles en Animales.
- Dos demostraciones, nueve escenas, disponibles también en `examples/library-new-worlds.json` y `examples/library-through-time.json`.
- La metadata de los recursos y el esquema de IA incluyen `segments` y su máximo por recurso. No se ha verificado una llamada real a la API.

Pruebas: `npm test`; para incluir exportaciones MP4 reales, `FAUNA_TEST_RENDER=1 npm test` (CMD: `set FAUNA_TEST_RENDER=1 && npm test`).

### v0.16.0 — Articulated Motion Engine

- 99 perfiles existentes con rig procedural: 60 humanos modulares, 10 criaturas terrestres, 7 aladas, 2 acuáticas, 14 vehículos con ruedas, 2 molinos, 2 submarinos y 2 robots. No aumenta el número de entradas del catálogo (800).
- Selecciona el recurso y abre **Modificadores y variantes**: animación interna (auto, still o clips compatibles), velocidad del ciclo (0.25–3), intensidad (0–100), desfase (0–360°). Los controles se filtran según el rig. `auto` usa la animación de la instancia; con pistas de dirección usa locomoción durante `move`/`approach`, con una envolvente de entrada y salida. `still` conserva la geometría estática; no desactiva el desplazamiento global.
- Personajes: brazos con extremos variables, piernas con rodillas calculadas, cabeza, respiración, parpadeo y boca de habla procedural, saludo, baile, salto y flexión de piernas para sentarse. La mano y los accesorios compatibles siguen la pose. Los ajustes de movimiento son locales a la escena y no se propagan al sincronizar apariencia.
- Criaturas: rotaciones locales de patas/colas, aletas y deformación del plano de alas. Vehículos: radios de rueda, aspas y hélices. Robots: extremidades articuladas. El movimiento depende del tiempo de la escena, no de temporizadores o animaciones CSS.
- Dos demostraciones, seis escenas: `examples/motion-character-lab.json` y `examples/motion-world-lab.json`. Compatibilidad con JSON, inspector, variantes, renderizador común y esquema AI. Los metadatos del servidor indican los clips compatibles.
- Alcance: rigs procedurales básicos, no editor de huesos ni cinemática inversa, retargeting, colisiones, contacto exacto con el suelo, lip sync fonético ni pistas de clips arbitrarios. Las ilustraciones antiguas sin rig conservan su movimiento previo; grupos de v0.14 conservan su movimiento colectivo. La flexión de piernas no simula una silla ni desplaza todo el torso. Los atuendos largos pueden ocultar las extremidades.
- Pruebas: `npm test`; para habilitar MP4 real, `FAUNA_TEST_RENDER=1 npm test` en Linux/macOS, o `set FAUNA_TEST_RENDER=1&& npm test` en CMD.

### v0.17.0 — Narrative Event Engine

En el Storyboard, abre **Acontecimientos narrativos**, elige una de las doce recetas, asigna uno o dos actores existentes, indica el intervalo y, cuando corresponda, el destino. La propuesta puede reproducirse y explorarse con el cabezal antes de añadirla a las pistas. El botón «Aplicar al editor» conserva los cambios en el proyecto. Los conflictos de tiempo se rechazan sin sobrescribir pistas existentes.

- Encuentro, conversación, despedida, llegada, viaje, migración, desfile, celebración, construcción, revelación, evacuación y transformación de escala.
- Dos nuevos cues editables: `motion` con `clip` (según rig), y `scale` con `from`/`to` (.15–3). Los gestos tienen entrada y salida suavizadas y la escala se interpola linealmente. La construcción representa crecimiento visual, no ensamblaje de piezas; la conversación no sintetiza audio de diálogo.
- Las recetas compilan a las pistas existentes, sin añadir otro formato de persistencia. No existe edición de la receta original después de aceptar; se editan sus cues. La cámara opcional afecta toda la toma, y los sonidos opcionales se añaden al comienzo del evento.
- La IA puede generar `motion` y `scale` en el esquema Worker; no se le exponen todavía las recetas como operaciones independientes. Los actores deben existir previamente y la primera versión admite uno o dos roles lógicos por acontecimiento (pueden ser agrupaciones enteras).
- Demostraciones: Encuentros y despedidas e Historias de mundos en movimiento. Pruebas: `node --test tests/narrative-events.test.mjs` o `FAUNA_TEST_RENDER=1 npm test` (Linux/macOS; en CMD, `set FAUNA_TEST_RENDER=1` antes de `npm test`).

## v0.18.0 — Composition & Editing Tools

La disposición general del editor y el catálogo de 800 recursos se conservan. En Capas aparece una barra compacta de selección y un apartado desplegable de composición. Haz clic en una figura o en su capa; Mayús/Ctrl + clic agrega o retira figuras (los grupos se seleccionan juntos). Arrastra una figura seleccionada para trasladar la selección; el cuadrado del recuadro escala proporcionalmente la selección y el círculo superior gira una figura individual. Los gestos modifican la transformación base y, para traslación/escala, las pistas de destino `move`/`scale`; no editan keyframes arbitrarios. Se registra un único paso de historial al finalizar cada gesto y se cancela al perder la captura antes de soltar.

En Capas puedes agrupar, separar, duplicar, quitar, ocultar, bloquear y arrastrar filas para reordenarlas. Frente/Fondo ofrece una alternativa al arrastre. Bloqueo protege la composición en el editor principal; no bloquea la dirección temporal del storyboard. Ocultar también excluye la figura de la exportación, aunque la identidad sigue disponible para las referencias. No hay grupos anidados. Alinear y distribuir utilizan los anclajes, respetando los límites de lienzo y trayectorias. La rotación de conjuntos no está implementada.

Atajos: Ctrl+D (duplicar), Ctrl+G (agrupar), Ctrl+Mayús+G (separar), Ctrl+A (seleccionar escena), Supr (eliminar), Escape (deseleccionar), flechas (desplazar), Mayús+flechas (10 unidades), Ctrl+Z / Ctrl+Mayús+Z (historial). Copiar/pegar propiedades conserva identidades y posiciones y aplica únicamente parámetros compatibles. Los conjuntos se guardan en el documento (máximo 30); incluyen geometría, disposición, grupos, parámetros y acciones de objeto, no pistas temporales. Al insertarlos se asignan nuevas identidades. Duplicar conserva pistas internas y elimina las referencias temporales a actores externos a la copia. El límite de 48 capas lógicas se mantiene.

Los campos opcionales `groupId`, `locked`, `hidden` y `sets` son compatibles con el formato de proyecto `version: 2`. Favoritos y los últimos 50 recursos añadidos se guardan localmente en el navegador, con filtros por biblioteca. Prueba **Entornos → Demostraciones → Laboratorio de composición**, o importa `examples/composition-market.json`.

Verificación: `FAUNA_TEST_RENDER=1 npm test` (en CMD: `set FAUNA_TEST_RENDER=1 && npm test`), `npm run build` y `npm run build:offline`. Las pruebas del motor no sustituyen las pruebas de interacción con ratón/táctil en un navegador real; el navegador del entorno de desarrollo bloqueó la navegación por políticas administrativas.

## v0.19.0 — Intelligent Narrative Director

`POST /api/generate` utiliza por defecto el director inteligente. Conserva `{project}` y añade `report` con reparto, solicitudes, sustituciones, avisos y acontecimientos compilados. Los clientes antiguos pueden seleccionar `mode: "legacy"`.

- Plan narrativo: reparto lógico, escenas, narración, duración, cultura y decisiones opcionales, con identificadores estables.
- Recuperación local: hasta ocho candidatos por rol según familia, nombre/alias y cultura. Es búsqueda léxica, no embeddings.
- Casting: selección restringida a candidatos, en lotes de hasta 12 roles. Apariencia persistente y parámetros comprobados.
- Composición: lotes de hasta cuatro escenas. Capas, cámara, ambiente y acciones. Las apariciones ausentes se recuperan con aviso; los cambios locales se limitan a transformación, expresión, pose y movimiento.
- Coreografía: los doce acontecimientos se compilan con `compileEvent`; las pistas incompatibles o solapadas se descartan con avisos.
- Validación: el mismo `validateProject` del editor comprueba la salida y se informa de ramas inaccesibles. El informe aparece antes de abrir el storyboard; el proyecto no se sustituye hasta aplicarlo.

`npm run dev` y **Generar con IA** requieren clave OpenAI o `OPENAI_API_KEY` en el servidor. La build autónoma permite editar pero no generar desde `file:`. La generación por etapas requiere varias llamadas (tres para un reparto de hasta 12 roles y hasta cuatro escenas); historias largas pueden consumir más tokens y tiempo. Cada llamada tiene un límite de 90 s. No hay reintentos automáticos ni verificación con una clave real. La reparación es determinista y limitada, no garantiza exactitud narrativa/histórica. Las pruebas utilizan un proveedor simulado. `FAUNA_TEST_RENDER=1 npm test` activa además las pruebas de vídeo. El build Worker enlaza módulos del motor en un solo archivo sin dependencias nuevas.

## v0.20.0 — Spatial World & Camera

El mapa espacial es optativo y se activa en **Propiedades → Escena → Mapa y perspectivas**. Los proyectos anteriores no cambian. `scene.spatial = {view:'top'|'oblique'|'low', yaw:0..359.999, cuts?:[{at,view,yaw}]}`. Cada toma mantiene los mismos actores, `actorId`, parámetros, coordenadas x/y (suelo de 960 × 540 unidades) y acciones independientemente de la cámara. Hay tres alturas ortográficas y ocho ángulos en el editor. Para cambiar perspectiva durante la reproducción, desplaza el cursor temporal, pulsa **Corte en cursor** y cambia vista/ángulo; **Quitar corte** elimina el corte activo. Se puede usar cámara fija, push y follow. Los cambios se guardan en JSON y deshacer/rehacer.

Para mover un actor, arrástralo desde cualquier vista espacial; la proyección inversa convierte el gesto a coordenadas del suelo. Para animarlo, selecciona un actor visible y desbloqueado, pulsa **Trazar ruta**, marca hasta 16 destinos dentro del mapa y **Aplicar**. Se añaden acciones `move` al tiempo restante después de las acciones existentes (intervalos iguales). La guía de ruta es solo del editor. El storyboard permite ajustar los tiempos. Los controles de escala y rotación del inspector siguen disponibles; los tiradores de transformación directa están desactivados en modo espacial. Las capas se ordenan por profundidad proyectada. La generación inteligente admite el campo opcional `spatial` cuando se solicita mapa/perspectivas. El renderizador compartido soporta SVG y MP4 con cortes de cámara.

Demo: **La ciudad desde todos los ángulos**, 12 segundos y cuatro planos en una sola toma; `examples/spatial-city.json`.

Alcance: 2.5D ortográfico, no reconstrucción 3D. Los recursos originales se usan como sprites verticales en las vistas inclinadas; la vista cenital utiliza representaciones de planta simplificadas con colores y componentes compatibles. Agrupaciones/asentamientos reutilizan su distribución procedural. No hay altura independiente, colisiones, navegación automática, terreno editable, mapas mayores de 960 × 540, ni vistas de espalda/laterales verdaderas de todo el catálogo. Los fondos ilustrados tradicionales se sustituyen por terreno procedural en modo espacial. No se ha verificado la interfaz en un navegador real porque Chromium bloquea el acceso local en el entorno.

## v0.21.0 — Terrain Builder

En Propiedades → Escena → Mapa y perspectivas → Constructor de terreno, selecciona un tipo, pulsa Dibujar y marca puntos sobre el mapa; Aplica para guardar o Cancela para descartar. Caminos y ríos son líneas de al menos dos puntos; las demás zonas son polígonos de al menos tres. Hasta 48 elementos y 32 puntos por elemento. Cambia el color y anchura de una capa, reordénala o elimínala; cada edición confirmada se puede deshacer. Un mapa personalizado reemplaza los caminos automáticos; Restaurar caminos base recupera el fondo anterior. El terreno se guarda en `scene.spatial.terrain` en coordenadas 960×540, independiente de las vistas y compatible con el director inteligente y la exportación. Demo: El valle de los caminos.

Limitaciones: terreno plano ilustrado, sin alturas físicas, colisiones ni búsqueda de caminos. Las capas son por escena, no todavía un mundo global compartido entre escenas. Los contornos existentes se redibujan si se desea cambiar su geometría.

## v0.22.0 — Spatial Navigation

En **Propiedades → Escena → Mapa y perspectivas**, selecciona un actor visible y desbloqueado, pulsa **Ruta automática** y marca un destino libre. También puedes elegir un edificio o una zona en **Destino del mapa → Calcular acceso**. La previsualización no modifica el proyecto; **Aplicar** añade instrucciones `move` al final de la pista, repartiendo el tiempo restante proporcionalmente a las distancias. Se conservan las rutas manuales. Si la pista ya ocupa toda la toma, acorta o elimina acciones antes de añadir una ruta.

- `spatial-navigation.mjs`: A* sobre cuadrícula de 12 unidades, 8 vecinos, verificación conservadora de segmentos cada 2 unidades y simplificación por visibilidad. El radio depende del tamaño del actor.
- Obstáculos estáticos: huellas rectangulares aproximadas de construcciones/asentamientos, árboles y rocas; lagos, montañas y ríos. Los caminos normales no autorizan cruces de agua. Para un puente, dibuja un camino sobre el río, marca **Camino transitable sobre río (puente)** y proporciona anchura suficiente. El puente se conserva como `crossing: true` en la geometría del terreno.
- Destinos semánticos: accesos exteriores aproximados de objetos sólidos y puntos transitables de caminos, plazas, zonas urbanas, parcelas y bosques. No son interiores ni puertas físicas.
- El director inteligente repara desplazamientos terrestres de escenas espaciales al compilar la historia. Una ruta imposible se convierte en espera con aviso; las animaciones explícitas de vuelo/nado quedan fuera de la reparación. Los proyectos anteriores no se recalculan automáticamente.
- La ruta queda horneada como acciones estándar; editar después el terreno o las posiciones de obstáculos exige volver a calcularla. No hay colisión dinámica, prevención de choques entre actores, alturas físicas ni garantía de ruta óptima continua. Los asentamientos se consideran huellas completas; puede no existir una ruta en pasos estrechos. El mapa sigue siendo de 960 × 540 unidades.
- Demo **El puente del mercado** (`examples/navigation-bridge.json`). Pruebas: `npm test`; para vídeo real, `FAUNA_TEST_RENDER=1 npm test` (en CMD Windows, `set FAUNA_TEST_RENDER=1` antes de `npm test`).

## v0.23.0 — Directional Sprites

- En escenas espaciales, el rumbo mundial (norte 0°, este 90°, sur 180°, oeste 270°) se deriva de los tramos `move` y `approach`, conserva el último rumbo durante las pausas y admite giros de 180° con `turn`.
- La cámara selecciona uno de ocho sectores relativos al rumbo; los cortes nunca modifican la identidad ni las coordenadas del actor. La vista cenital utiliza el rumbo continuo.
- 60 personajes modulares con siluetas frontal, lateral, posterior, diagonales y cenital; 3 edificios modulares con fachadas procedurales y 14 perfiles de transporte con ruedas con representaciones según orientación. Los vehículos conservan su dibujo de perfil y su animación original de ruedas. Los demás recursos mantienen el render anterior.
- El inspector de escenas espaciales ofrece **Orientación en el mapa** (`heading`: `auto` o uno de ocho puntos cardinales). Es una propiedad local de escena, no parte de la identidad visual sincronizada. En `auto`, la dirección sigue la trayectoria; el rumbo manual es fijo, incluso durante el movimiento.
- Demo: **Una vuelta por la plaza** (`examples/directional-city.json`). Una viajera fija, un guardia que recorre la plaza y dos edificios con orientaciones distintas; ocho cortes de cámara más cenital.
- Compatibilidad: la representación no espacial no cambia. Las vistas son ilustraciones procedurales 2.5D, no un modelo 3D; los accesorios y gestos laterales/posteriores se aproximan, la cenital no compone herramientas externas, los edificios culturales y la fauna no tienen aún vistas especializadas. Las fachadas y los vehículos no son reconstrucciones geométricas exactas.
- Pruebas: `npm test`; exportación real: `FAUNA_TEST_RENDER=1 npm test` en bash o `set FAUNA_TEST_RENDER=1&& npm test` en CMD.


## v0.24.0 — Entity & Anchor Engine

Fauna Studio ahora se llama **Open Draw Vault** (`open-draw-vault`). Conservamos los formatos JSON y la configuración de servidor anterior; el editor lee el almacenamiento local antiguo cuando aún no hay un proyecto guardado con la nueva clave.

Selecciona una capa y abre **Entidad y anclajes** en el inspector. Elige un padre y un punto (origen, centro, parte superior, izquierda, derecha, frente, detrás o mano aproximada), ajusta los desfases y pulsa Vincular. El hijo sigue las coordenadas animadas del padre y la proyección de la cámara. Las cadenas de vínculos son válidas, pero los ciclos y las referencias a figuras inexistentes se rechazan. La altura es visual en el modo espacial; los anclajes genéricos no son restricciones físicas ni puntos de asiento precisos. Al desvincular se restaura la pista propia. Los cinco estados narrativos son metadatos persistentes, aún no disparan animaciones.

La demostración **La caravana de los vínculos** muestra una jerarquía carro → viajera → farol y una bandera vinculada a una construcción. Los vínculos son locales a una escena y duran toda la toma. Las copias de conjuntos remapean los vínculos internos; los vínculos externos se eliminan. Las fases de recoger/soltar, transferencia temporal, ocupación de vehículos, cinemática de contacto y reacciones de estado se implementarán en las siguientes versiones.

## v0.25.0 — Prop Interaction Engine

Selecciona un objeto portátil y abre **Interacciones con objetos** en el inspector. Elige el personaje receptor y el instante de la escena (o usa el cabezal). Añade eventos de recoger, entregar, utilizar, dejar de utilizar y soltar. La lista permite saltar a cada evento y quitarlo si la pista resultante es válida. La demostración **El farol compartido** contiene la secuencia completa.

`propEvents` es una pista local ordenada de `{type, at, parentId?}`: hasta 24 eventos por objeto y 128 por escena. Al recoger y entregar se vincula el mismo actor a la mano; al soltar, se reconstruye la última posición resuelta y se deposita sobre el plano del suelo del portador. Utilizar activa un estado y un gesto visual genérico (o un aro cenital). La evaluación es determinista y no modifica el proyecto original. El cambio de duración reescala los instantes, la duplicación remapea referencias internas y los conjuntos estáticos omiten pistas temporales.

Limitaciones: contacto aproximado, sin acercamiento automático ni caída física. Una mano genérica por personaje; un objeto con interacciones no puede tener una pista de movimiento propia. Utilizar no simula aún el funcionamiento específico de cada herramienta. El director IA todavía no genera estas pistas.

## v0.26.0 — Vehicle Occupancy

Selecciona un personaje y abre **Transporte y ocupación**. Elige vehículo, asiento e instante y pulsa Subir; añade Bajar en el instante deseado. Mueve el vehículo mediante el storyboard. Los asientos abiertos muestran una pose sentada en personajes modulares, mientras que las cabinas cerradas ocultan al ocupante y sus objetos vinculados sin eliminar su identidad. Los asientos son aproximaciones cinematográficas por familia de recurso, no interiores físicos.

`vehicleEvents` es una pista local de hasta 24 eventos `{type:'board', at, parentId, seatId}` o `{type:'exit', at}`. Comparte el límite de 128 eventos por escena con `propEvents`. El motor comprueba ocupación exclusiva, transiciones, ciclos y solapamientos con acciones del personaje. Al desembarcar calcula una posición exterior aproximada y conserva las acciones posteriores. La evaluación es determinista y reversible; no modifica el proyecto. La copia a otra escena y los conjuntos estáticos omiten pistas temporales. La duplicación remapea referencias internas. Incluye la demostración «De la estación al mercado» (automóvil y caballo).

Limitaciones: embarque instantáneo, posiciones de salida sin búsqueda de caminos, asientos aproximados, sin interior ni controles de conducción/altitud; la trayectoria se asigna al transporte. La IA todavía no crea esta pista automáticamente. No existe detección dinámica de colisiones entre pasajeros.

## v0.27.0 — Human Interaction Engine

En **Interacciones humanas** del inspector de un personaje modular, elige otro personaje, el inicio y la duración; pulsa una de las ocho acciones: dar la mano, abrazar, besar, discutir, bailar juntos, ayudar, saludar o consolar. La pista `humanEvents` del iniciador contiene `{type,target,start,length}`; ambos actores aparecen en la pista de consulta. Cada coreografía interpola acercamiento, contacto y separación en el mundo compartido y se reconstruye al buscar un fotograma. Los movimientos vuelven a las posiciones originales al acabar. Se conservan la identidad y los parámetros de apariencia; las expresiones y los gestos son temporales. Prueba **Encuentros humanos** o importa `examples/human-encounters.json`.

Se validan los intervalos, referencias y disponibilidad de ambos actores, y se remapean las referencias al duplicar. Máximo 24 acciones por iniciador y 64 por escena. Requiere personajes modulares visibles, en reposo, sin vínculos propios ni pistas de vehículo/objeto y sin acciones simultáneas. Las poses, contacto y aproximación son estilizados, no cinemática inversa ni navegación de obstáculos; las modificaciones posteriores incompatibles pueden desactivar una coreografía hasta corregir su pista. No se han incorporado a la generación IA.

## v0.28.0 — Emotional Engine

El inspector de personajes modulares incluye **Emociones y mirada**: elige uno de diez estados, intensidad, inicio, duración, transición y dirección de mirada (incluido un actor objetivo). La pista local `emotionEvents` interpola rasgos faciales y postura de forma determinista sin reemplazar la locomoción ni las coreografías. Los eventos no se solapan y admiten 24 por personaje, 128 por escena. La duplicación remapea objetivos internos; eliminar un objetivo restaura la mirada habitual. La demostración **Laboratorio de emociones** contiene dos escenas. El efecto cenital es limitado; no hay seguimiento ocular 3D, cinemática inversa ni generación IA de pistas emocionales en esta versión.

## v0.29.0 — Projectile Engine

El inspector de escena incorpora **Trayectorias y objetos en vuelo**. Elige forma, curva (arco, recta o caída), color, tamaño, altura gráfica, inicio, duración, estela y efecto de llegada. Pulsa «Marcar origen y destino», selecciona dos puntos del escenario y aplica. La previsualización no modifica el proyecto hasta confirmar. Pulsa una entrada de la pista para saltar a su punto medio, o × para eliminarla.

Las pistas `scene.projectiles` contienen hasta 32 eventos con identificador, forma, puntos `from` y `to`, tiempo y estilo. El motor evalúa cada fotograma de manera determinista; las coordenadas se proyectan mediante la cámara espacial cuando está activa. La vista cenital no representa altura. Las llegadas ofrecen anillo o destello durante 0,45 s, recortado al final de la toma. La demo «Laboratorio de trayectorias» y `examples/projectile-lab.json` contienen seis eventos entre dos escenas.

Son curvas gráficas dirigidas por el usuario, no física balística: no hay cálculo de armas, colisiones, daños, seguimiento de blancos, lanzamiento desde anclajes ni reacciones causales sobre actores. Los efectos se componen por encima de las figuras. El director IA no genera esta pista todavía. La próxima versión ampliará los efectos y las reacciones narrativas.

## v0.30.0 — Reaction Engine

En Propiedades → Escena → Reacciones y efectos visuales, añade destellos expansivos, humo, polvo, fragmentos decorativos, ondas o salpicaduras. Los disparadores son tiempo directo, llegada de una trayectoria o final de otra reacción, con espera opcional. La posición puede ser fija o heredarse del disparador. Opcionalmente asigna una emoción a un personaje modular; su pista emocional explícita tiene prioridad. Las reacciones concurrentes sobre un mismo personaje se resuelven por inicio más reciente y luego por ID. El motor valida las referencias, rechaza ciclos y verifica la duración de toda la cadena. Eliminar un disparador elimina sus descendientes; eliminar un personaje solo elimina su respuesta emocional. La pista se escala con `fitDuration` y se guarda en JSON. Ejemplo: `examples/reaction-lab.json`, preset «Laboratorio de reacciones».

Son efectos cinematográficos 2.5D, no un modelo de fuerzas, daños, explosivos o colisiones. Los efectos se superponen al escenario; su centro se proyecta con la cámara, pero las partículas son gráficos en pantalla. No hay integración automática con el director IA ni persistencia de efectos entre escenas.

## v0.31.0 — Object States

En Propiedades → Escena → Estados y reparación de objetos, selecciona un objeto, un estado y un instante (o el inicio/final de una reacción). El estado permanece hasta el siguiente cambio. `scene.objectStates` admite 96 eventos y rechaza cambios simultáneos del mismo objeto. El motor conserva el actor y sus parámetros originales, reconstruye los estados al retroceder, elimina dependencias huérfanas y escala los tiempos con `fitDuration`. Duplicar una escena conserva sus pistas; duplicar una figura individual no copia sus estados temporales. Ejemplo: `examples/object-restoration.json`, preset «El taller de restauración».

Siete estados: intacto, desgastado, deteriorado, averiado, destruido, en reparación y reparado. Los efectos son gráficos genéricos: opacidad, grietas, escombros estilizados y andamios. No modifican colisiones, ocupación, anclajes, mecánica ni navegación. No hay persistencia entre escenas ni integración con el director IA. Los metadatos de entidad anteriores permanecen independientes.

## v0.32.0 — Mechanical Systems

Abre **Propiedades → Escena → Mecanismos y transmisiones**. Añade un engranaje, pistón, polea, grúa, palanca o cinta transportadora, ajusta su posición, tamaño, color, intervalo, ciclos y fase. Selecciona un mecanismo existente para editarlo. Un mecanismo puede funcionar de forma independiente o seguir a otro mediante una relación de transmisión manual con signo. Entre engranajes, el modo automático usa `-dientesOrigen/dientesDestino`. Se rechazan ciclos, orígenes ausentes y conexiones incompatibles. Los cambios participan en el historial de edición del proyecto. Antes de eliminar un origen deben desvincularse sus dependientes.

La demostración **Laboratorio de mecanismos** y `examples/mechanical-lab.json` contienen siete mecanismos, seis conexiones y dos escenas con perspectivas frontales, oblicuas, cenitales y bajas. Las fases se reconstruyen de forma determinista desde el tiempo; el movimiento se congela antes y después del intervalo y se conserva la fase al ajustar proporcionalmente la duración. Las conexiones se representan mediante líneas discontinuas. El motor opera en coordenadas de escena y no calcula fuerzas, colisiones ni geometría real de engrane. Las cargas de grúa, polea y cinta forman parte de su ilustración; todavía no pueden transportar actores externos. Los mecanismos no son actores de la biblioteca ni reaccionan a los estados de daño; la IA no genera estas pistas todavía. El dibujo de la maquinaria es esquemático en las vistas espaciales, no una proyección 3D.

## v0.33.0 — Construction Engine

Abre **Propiedades → Escena → Construcción y ensamblaje** para añadir, editar y eliminar operaciones temporales sobre objetos compatibles: `build`, `assemble`, `excavate` y `dismantle`. La pista `scene.construction` admite hasta 64 operaciones con identificadores únicos, actor válido e intervalos no solapados por actor. Cada operación se evalúa directamente a partir del tiempo y mantiene su resultado hasta la siguiente. Antes de la primera operación, un desmontaje parte del objeto completo; las demás parten de una parcela ilustrada. La construcción revela la ilustración existente desde abajo (lateralmente en vista cenital); el ensamblaje la revela lateralmente. El desmontaje invierte el revelado y deja una parcela; la excavación muestra una cavidad esquemática. La construcción y el ensamblaje recuperan el arte del actor, incluidos sus estados visuales. Las operaciones se guardan, se ajustan con `fitDuration`, se remapean al duplicar figuras y se eliminan cuando se borra el actor. Los conjuntos de biblioteca siguen siendo estáticos.

La demostración **De los cimientos al taller** (`examples/construction-yard.json`) contiene dos escenas y cuatro operaciones por escena, con perspectivas frontal, oblicua, cenital y baja. No se simula la construcción física: la excavación no altera el terreno real ni las colisiones; el ensamblaje no separa piezas reales del SVG; los materiales son decorativos. No hay vinculación automática con grúas, trabajadores ni reacciones. Las operaciones son locales a la escena. Los cambios de operación pueden producir saltos visuales si los estados de inicio y fin no coinciden. No se ha ampliado el esquema del director inteligente.

## v0.34.0 — Academic Core

Nueva biblioteca **Académico**, diez paquetes registrados, veinte recursos vectoriales tipados y diez demostraciones. Clasificación por disciplina, tema y subtema, dos parámetros gráficos por recurso, lienzo neutro y metadatos opcionales por escena. Conserva la biblioteca narrativa de 800 recursos. Modo inicial exclusivamente ilustrativo, sin modelos científicos validados. Véase `docs/academic/README.md` y `docs/academic/manifests.json`.

## v0.35.0 — Symbol Designer

En Mundo → Símbolos hay seis arquetipos: bandera, escudo, emblema, estandarte, icono e insignia científica. Selecciona una entidad y abre Modificadores y variantes. El diseñador permite combinar siete patrones y hasta doce capas de doce tipos geométricos; arrastra un motivo en la vista previa o ajusta su posición, tamaño, rotación, color y opacidad. Puedes ordenar, duplicar y eliminar capas. Aplicar confirma un cambio reversible, Descartar restaura el diseño de la escena. Guarda variantes para reutilizarlas en cualquier arquetipo de símbolos del proyecto o exporta el diseño como SVG sin soporte. La galería Laboratorio de identidades incluye seis ejemplos ficticios y dos escenas.

`symbolDesign` es un parámetro JSON validado, no código SVG arbitrario. Los polígonos se recortan contra los contornos convexos sin identificadores SVG compartidos. El registro académico no cambia; símbolos son una familia transversal, no una undécima disciplina. Las vistas espaciales representan los diseños como insignias planas. La aplicación de identidades sobre ropa y vehículos, la sincronización automática de variantes, fuentes tipográficas y trazos libres quedan fuera de v0.35. La IA no edita las capas todavía.

## v0.36.0 — Identity System

Las identidades compartidas se guardan en `scene.identities`, cada una con un diseño vectorial validado y una lista de miembros (`actorId`, `slot`, `size`, `dx`, `dy`). No duplican los polígonos ni el diseño en cada actor. Se admiten hasta 24 identidades y 96 marcas por escena. Las superficies compatibles incluyen uniforme y tocado (60 personajes modulares), carrocería (34 vehículos ilustrados; cubierta en los perfiles car/truck/train) y fachada/cubierta (3 edificios modulares).

En Propiedades → Escena → Identidades compartidas, selecciona un símbolo de la escena, una variante guardada, una plantilla incorporada o una identidad de otra escena. Crea una identidad, selecciona una o varias capas y pulsa Aplicar a selección. Automático selecciona la superficie principal de cada tipo de actor. Actualizar diseño reemplaza el diseño central y actualiza sus miembros en esa escena. Los diseños copiados de otra escena son independientes; al copiar un personaje se preservan sus marcas y se evita sobrescribir una identidad incompatible. Las marcas siguen el espacio local de su anfitrión; se ocultan con la destrucción, el desmontaje o la cabina cerrada según los motores existentes. Los tocados sólo muestran marcas cuando están presentes. Las capas bloqueadas no se modifican desde el inspector.

La demostración «Expediciones Aurora y Terra» muestra identidades ficticias en dos escenas. Las marcas usan anclajes gráficos aproximados, no mapeado de texturas, y no se propagan a los miembros internos de las formaciones paramétricas ni a los conjuntos guardados. No hay sincronización automática entre escenas, deformación de tejido ni edición académica mediante IA.

## v0.37.0 — Spatial Typography

En Propiedades → Escena → Textos y carteles espaciales se pueden añadir, editar y eliminar hasta 48 textos por escena: carteles, fórmulas Unicode, señales, etiquetas, títulos y rótulos. Los textos del escenario se proyectan con la cámara espacial; los de pantalla permanecen fijos. Las etiquetas vinculadas siguen el punto de anclaje del actor con desplazamientos gráficos y se ocultan si el actor está oculto, dentro de una cabina o destruido. Se admiten cuatro líneas, 240 caracteres, tres familias tipográficas genéricas, alineación, peso, color, tamaño, rotación, inicio, duración y fundido. El texto se escapa como contenido SVG, no se interpreta como HTML. El proyecto JSON incluye `scene.typography`; se eliminan referencias al eliminar actores y se reescalan los intervalos al ajustar duración con `fitDuration`. Ejemplo: `examples/typography-lab.json`.

Limitaciones: no es un editor LaTeX, no incluye fuentes embebidas ni ajuste automático de líneas, y las etiquetas se superponen al escenario sin oclusión ni resolución automática de colisiones. Los rótulos usan anclajes aproximados y no se deforman con fachadas. Las etiquetas no se duplican al copiar actores; sí se conservan al duplicar la escena. Edición mediante el inspector, sin arrastre directo.

## v0.38.0 — Visual Annotation Engine

En Propiedades → Escena → Anotaciones visuales, selecciona una de siete herramientas: flecha, resaltador, cota, máscara, conector, enfoque o trazo libre. Pulsa Dibujar/redibujar y arrastra sobre el lienzo. Los trazos libres, flechas y resaltadores admiten hasta 64 puntos; las demás herramientas se definen con dos extremos. Confirma para guardar, o cancela para descartar la geometría. Puedes seleccionar una anotación existente para cambiar su estilo, tiempo o redibujarla. En espacio mundo, el extremo final puede seguir a un actor con desplazamiento gráfico. El borrador muestra la geometría sin resolver el vínculo; la vinculación se aplica al confirmar. Las máscaras son rectangulares y se dibujan exclusivamente en pantalla. Las cotas muestran texto manual, no mediciones físicas. El revelado de trazos se calcula según la longitud de los segmentos, con fundido opcional. Cada escena admite 64 anotaciones.

`scene.annotations` almacena puntos, estilo y tiempos validados. Se eliminan las anotaciones que referencian actores borrados, y `fitDuration` reescala los tiempos. Las anotaciones se incluyen en SVG y vídeo. Demostración: `examples/annotation-lab.json`. No hay suavizado de trazos, oclusión, selección directa de anotaciones confirmadas ni duplicación de vínculos al copiar actores; las marcas de mundo se proyectan en la cámara y las de pantalla son independientes. La interfaz permite vincular el extremo final, aunque el formato admite referencias en otros puntos.

## v0.39.0 — Route & Flow Engine

En **Propiedades → Escena → Anotaciones, rutas y flujos**, selecciona Ruta o Flujo, dibuja un recorrido con el ratón y confirma. Ambas herramientas comparten el límite de 64 anotaciones por escena y 64 puntos por recorrido. La ruta utiliza una línea discontinua y el flujo una línea tenue. Elige partículas, flechas o paquetes, hasta 24 marcadores por sentido, ida/vuelta/ambos sentidos y hasta 20 ciclos por intervalo. El movimiento recorre los segmentos según su longitud proyectada, con velocidad gráfica constante para una geometría fija. Los nombres son editables; el revelado y fundido usan la pista temporal existente. En espacio mundo puedes asociar ambos extremos a actores y ajustar sus desplazamientos. La previsualización de dibujo no resuelve estos vínculos hasta confirmar. Si un actor vinculado se oculta o se destruye visualmente, la ruta se oculta; al eliminarlo se limpia la referencia. La demostración **Laboratorio de rutas y flujos** contiene dos escenas y cuatro recorridos. Son transferencias ilustrativas, sin cantidades, física ni contabilidad; los recorridos no controlan la navegación de los actores. Las curvas son polilíneas y el movimiento se calcula en coordenadas proyectadas, no en unidades físicas. Los proyectos anteriores conservan sus siete herramientas originales.

## v0.40.0 — Data Core

En **Propiedades → Escena → Datos y visualizaciones**, crea un conjunto, importa un CSV UTF-8 o edita su contenido y confirma. Selecciona la fuente para crear tablas, barras, series, dispersión y lecturas de una celda. Las vistas comparten datos y son fijas en pantalla. Revelado opcional de filas con ejes estables. Celdas vacías son valores faltantes (`null`), no cero. Las series interrumpen el trazo en filas faltantes. Los números se infieren por columna (decimal con punto, notación científica); si hay texto, la columna es textual. El editor CSV reinfiere tipos al confirmar. No ejecuta fórmulas CSV. Cambios incompatibles con vistas existentes se rechazan; eliminar un conjunto elimina sus vistas. Los datos son locales a cada escena. Límites: 8 conjuntos, 256 filas y 12 columnas por conjunto, 16 vistas por escena, CSV de hasta 200 KB. Tablas del lienzo muestran una ventana de filas desde el índice elegido; el inspector muestra las primeras 12. Los gráficos usan datos sintéticos en `examples/data-lab.json`. La vinculación a actores, modelos calculados, edición tipo hoja de cálculo, filtrado y agregaciones quedan para versiones posteriores.

## v0.41.0 — Persistent Worlds

En Propiedades → Escena → Mundos persistentes, activa el mapa espacial y guarda una referencia (hasta 16 mundos por proyecto). Cada escena conserva una copia independiente del fondo y terreno. Publicar actualiza solo el mapa maestro; aplicar sustituye explícitamente el mapa local. Continuar desde final conserva identificadores, posiciones finales de pistas de dirección, escala, orientación, visibilidad, identidades, estados visuales y parcelas excavadas o desmontadas. No repite las pistas anteriores. La continuidad de ocupantes y objetos transportados se rechaza explícitamente. No hay sincronización histórica automática. Ejemplo: Tres épocas del valle (`examples/persistent-valley.json`).

La build HTML autónoma utiliza ahora un import map nativo con una copia de cada módulo, en lugar de anidar repetidamente URLs de datos. Requiere un navegador moderno con soporte de import maps. El grafo se ha comprobado estáticamente; la ejecución local en Chromium no se pudo verificar por restricciones del entorno.

## v0.42.0 — Multiscale Engine

Calibración espacial, unidades compatibles, regla proyectada, reloj físico e histórico independiente del vídeo. Siete escalas iniciales, conversor de unidades y cuatro demostraciones. Véase `docs/academic/multiscale-engine.md`.

## v0.43.0 — Academic Scene Builder

Ten discipline templates, independent project-local scene snapshots, structured source metadata, topic and limits, and eight documentary checks. Insert a template as a new scene from the Academic context inspector. See `docs/academic/academic-scene-builder.md`. Completes the Academic Core; next: Statistical Graphics.

## v0.44.0 — Statistical Graphics

Five new linked data views: histogram, Tukey box plot, descriptive summary, two-column comparison, empirical CDF. Sample statistics, R7 quantiles, missing-value handling and animated sample reveal. See [documentation](docs/academic/statistical-graphics.md) and `examples/statistical-graphics-lab.json`.

## v0.45.0 — Probability Engine

- Siete distribuciones: normal, uniforme continua, exponencial, binomial, Poisson, Bernoulli y dado uniforme.
- Densidades y masas teóricas, esperanza, varianza, experimentos sembrados (hasta 2048 ensayos), frecuencias relativas y árboles condicionales de dos etapas.
- Exportación de muestras simuladas a Data Core (primeras 256 observaciones), persistencia, revelado temporal y exportación MP4.
- Panel de probabilidad integrado en propiedades de escena y demostración de tres escenas.
- Documentación: [Probability Engine](docs/academic/probability-engine.md).

## v0.46.0 — Statistical Inference

- Intervalos t de la media y contraste bilateral de una muestra, con error estándar, grados de libertad, valor p y decisiones explícitas.
- Bootstrap percentil y distribución de medias de modelos teóricos reproducibles, hasta 512 réplicas.
- Vistas vinculadas a Data Core, límites científicos explícitos, ejes estables, dos escenas de demostración.
- Documentación: [Statistical Inference](docs/academic/statistical-inference.md).

## v0.47.0 — Statistical Laboratory

Cierre de Statistics Expansion: cinco nuevas modalidades de Data Core (regresión y correlación, residuos, predicción individual con intervalo t, media móvil retrospectiva y contraste bilateral de Welch). Selecciona **Propiedades → Escena → Datos y visualizaciones** o la demostración **Laboratorio estadístico integrado** (`examples/statistical-laboratory.json`). Ver supuestos, parámetros y límites en `docs/academic/statistical-laboratory.md`. Las muestras son sintéticas y el diagnóstico no certifica supuestos científicos.

## v0.48.0 — Classical Mechanics

Seis modelos analíticos de mecánica clásica, con parámetros SI, reloj físico por vista, diagramas animados, energía y exportación de 101 muestras a Data Core. Laboratorio de tres escenas. Consulta `docs/academic/classical-mechanics.md` para los supuestos y límites.

## v0.49.0 — Waves & Optics

Seis modelos idealizados: onda transversal, longitudinal, superposición, onda estacionaria, reflexión/refracción y lente delgada convergente. Reloj físico independiente para ondas, exportación de sonda temporal y resultados ópticos a Data Core, cuatro escenas de laboratorio. Consulta `docs/academic/waves-optics.md`.

## v0.52.0 — Celestial Builder

Expansión de Astronomía desde v0.49.0; v0.50 y v0.51 quedan pendientes. Ocho familias, once referencias editables, comparador de radios y exportación a Data Core. Véase [documentación](docs/academic/celestial-builder.md).

## v0.53.0 — Orbital Systems

En **Propiedades → Escena → Sistemas orbitales**, selecciona uno de los cuatro modelos o un ejemplo inicial, ajusta masas, semiejes (km), excentricidad, anomalía media inicial y orientación del periastro, y confirma. La duración en días es independiente de la duración cinematográfica. Las órbitas relativas se resuelven analíticamente mediante la ecuación de Kepler; los sectores tienen igual área y cubren P/12. Las binarias conservan el baricentro. En sistemas múltiples las elipses son independientes y no se calculan perturbaciones. El detalle de satélite de las vistas anchas tiene escala local ampliada; los marcadores no representan radios físicos. Exporta 101 muestras al Data Core. Prueba **Laboratorio de sistemas orbitales** o importa `examples/orbital-systems-lab.json`. Termodinámica (0.50) y campos (0.51) siguen pendientes.

## v0.54.0 — Astronomical Phenomena

Six idealized astronomical models: lunar phases, solar and lunar eclipses, seasons, transits and equilibrium tidal potential. Screen-space panels, deterministic time, 101-row Data Core snapshots, and three academic demo scenes. See [the model assumptions](docs/academic/astronomical-phenomena.md). These are not ephemerides or coastal tide predictions.

## v0.55.0 — Cosmic Laboratory

Six modes: schematic stellar sequences, synthetic H–R diagram with calculated luminosity, Schwarzschild radii, seeded spiral galaxy graphics, flat matter–Lambda FLRW expansion and logarithmic cosmic scales. Data Core exports, three demo scenes, and a contextual inspector panel. See [model assumptions](docs/academic/cosmic-laboratory.md). Astronomy Expansion complete; v0.50 and v0.51 remain deferred.

## v0.56.0 — Historical Atlas

Dated schematic regions, territorial ownership changes, cities, route reveal, BCE/CE chronology and event labels. Scene-local JSON editing and chronological Data Core export. The bundled demonstration is fictional; historical reconstructions require author-provided provenance. See `docs/academic/historical-atlas.md`.

## v0.57.0 — Ancient & Medieval Worlds

Nine cultural contexts (eight reused plus a new nine-asset Greek pack), three seeded composition layouts, preview and non-destructive insertion of ordinary editable actor layers, pedestrian motion, and nine illustrative demo scenes. See [scene composer](docs/academic/ancient-medieval-worlds.md) and [extended History roadmap](docs/academic/history-expansion-roadmap.md). The roadmap now has 16 History builds, 72 global stages, without renumbering the other disciplines.

## v0.57.1 — Historical Architecture

36 original historical architecture profiles, nine cultural contexts and four functional categories. Individual editable building assets, parametric finishes, optional integration with historical scene composition, and an architecture gallery of nine scenes. See [documentation](docs/academic/historical-architecture.md) and [History roadmap](docs/academic/history-expansion-roadmap.md). All archetypes are stylized illustrations, not verified archaeological reconstructions.

### v0.57.2 — Civilizations & Periods
Optional dated cultural context, 27 approximate profiles, advisory per-actor audit, eight editorial style rules and JSON report. See [documentation](docs/academic/civilizations-periods.md).

### v0.57.3 — Daily Life & Social Structures
Six illustrative daily-life activities across nine cultures and 27 optional period profiles, twelve new workstation/portable assets, occupation-aware cast selection, temporal object use and market exchange, and a seekable non-destructive scene constructor. See [documentation](docs/academic/daily-life.md) and [extended History roadmap](docs/academic/history-expansion-roadmap.md).

### v0.57.4 — Clothing, Objects & Technology
Nine illustrated material-culture kits, 36 new assets, four new garment silhouettes, portable objects and optional wardrobe/prop selection in Daily Life. See [documentation](docs/academic/material-culture.md).

### v0.57.5 — Ancient & Medieval City Builder

Generate compact or riverside synthetic towns from nine cultural contexts and 27 optional period profiles. The inspector previews and inserts three editable shots sharing one persistent terrain and initial cast. Four districts, roads, fields, optional walls with four openings, water and a bridge are ordinary terrain features; buildings and inhabitants remain editable actors. See [city builder](docs/academic/city-builder.md).

### v0.58.0 — Modern & Industrial Worlds

Three seeded industrial layouts, ten new resources, rail terrain, train and wagon motion, persistent spatial snapshots and a linked mechanical transmission illustration. See `docs/academic/industrial-worlds.md`.

### v0.58.1 — Trade & Migration

Dated directed networks, three flow categories, optional rates, accumulated totals, route sources, layer filters, Data Core snapshots and three fictional demo scenes. See `docs/academic/trade-migration.md`.

### v0.58.2 — Historical Institutions

Six institutional categories and six qualitative directed relations, dated node and link lifetimes, optional scene overlays, filters, provenance, Data Core and three fictional demonstration scenes. See `docs/academic/historical-institutions.md`.

### v0.58.3 — Historical Conflict & Consequences

Adds a retrospective event-based schematic atlas of administrative changes, agreements, civilian damage, displacement, relief and recovery. Explicit evidence metadata, unknown quantities, layer filtering, Data Core and three documentary scenes. See `docs/academic/historical-conflict.md`.

### v0.59.0 — Historical Evolution

Three fictional settlement states with shared geography, persistent building IDs, independent terrain worlds, two perspectives, industrial variants, before/after draft previews, JSON change reports and cinematic transitions. See `docs/academic/historical-evolution.md`.

### v0.59.1 — Geographic Atlas Import

GeoJSON WGS84 import, six geometry types, three projections, Natural Earth low-resolution example, source/license metadata and Data Core inventory. See docs/academic/geographic-atlas.md.

### v0.59.2 — Temporal Territory Engine

Dated WGS84 polygon versions, explicit uncertainty, stable framing, comparisons and Data Core. See `docs/academic/temporal-territory.md`.

### v0.59.3 — Historical Evidence & Documentary Sources

Claim-level provenance with source roles, locators, licenses, dates, explicit editorial uncertainty, supporting/challenging/context links, structural audits and four illustrated fictional teaching shots. Reconstructions may only be contextual links. The editor provides JSON import, claim focus and Data Core export. This is not automated fact checking. See `docs/academic/historical-evidence.md`.

### v0.59.4 — Documentary Scene Pipeline

Structured script compiler with 12 historical preset families, chapter cards, explicit shots, editable project JSON, claim-level source metadata, structural audit, SRT and optional supplied PCM. Includes a 51-second fictional teaching documentary. See `docs/academic/documentary-pipeline.md` and `examples/documentary-script.json`. History Expansion complete (16/16); academic roadmap 36/72. No automatic research, speech synthesis or publishing.

### v0.60.0 — Geographic Systems

Layered maps, thematic numeric indicators, explicit missingness and provenance, Data Core inventory and documentary templates. See `docs/academic/geographic-systems.md` and `docs/academic/geopolitics-roadmap.md`.

### v0.61.0 — Territorial Systems
Administrative hierarchy of unique leaf identities, profiles, conservative sums and weighted means, explicit missingness, overlap-aware comparisons, fixed framing, Data Core and documentary integration. See `docs/academic/territorial-systems.md`.
