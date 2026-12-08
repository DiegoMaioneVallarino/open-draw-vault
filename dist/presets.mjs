export const projectPresets = [
  {
    id: 'musical-montage',
    name: 'Una función en tres actos',
    description: 'Un concierto con instrumentos, filtros de color y cambios de escena.',
    project: {
      title: 'Una función en tres actos',
      scenes: [
        {
          name: 'Concierto en el bosque',
          duration: 5,
          background: 'forest',
          filter: { type: 'warm', strength: 65 },
          transition: { type: 'dissolve', duration: 1.1 },
          animals: [
            { id: 'person-musician', x: 359, y: 464, scale: 1.56, animation: 'idle', flip: false, action: { type: 'music', asset: 'instrument-guitar' } },
            { id: 'kangaroo', x: 633, y: 469, scale: 1.25, animation: 'idle', flip: true, action: { type: 'music', asset: 'instrument-maracas' } },
            { id: 'flower-poppy', x: 207, y: 495, scale: 0.73, animation: 'idle', flip: false },
          ],
        },
        {
          name: 'Serenata de luna',
          duration: 5,
          background: 'night',
          filter: { type: 'film', strength: 72 },
          transition: { type: 'iris', duration: 1.4 },
          particles: [{ type: 'fireflies', density: 46 }],
          animals: [
            { id: 'person-musician', x: 415, y: 463, scale: 1.49, animation: 'idle', flip: false, action: { type: 'music', asset: 'instrument-violin' } },
            { id: 'person-conductor', x: 632, y: 466, scale: 1.36, animation: 'idle', flip: true },
            { id: 'bird-owl', x: 190, y: 314, scale: 0.62, animation: 'fly', flip: true },
          ],
        },
        {
          name: 'Final bajo el agua',
          duration: 5,
          background: 'ocean',
          filter: { type: 'cool', strength: 56 },
          animals: [
            { id: 'dolphin', x: 395, y: 333, scale: 1.58, animation: 'swim', flip: false },
            { id: 'manta-ray', x: 653, y: 405, scale: 1.26, animation: 'swim', flip: true },
          ],
        },
      ],
    },
  },
  {
    id: 'motion-weather',
    name: 'Un día en movimiento',
    description: 'Un panda riega, cambia el tiempo y las aves vuelan junto a un helicóptero.',
    project: {
      title: 'Un día en movimiento',
      scenes: [
        {
          name: 'El jardín antes de la lluvia',
          background: 'forest',
          duration: 6,
          weather: { start: 'clear', end: 'rain', intensity: 77, transition: 55 },
          particles: [{ type: 'leaves', density: 20 }, { type: 'pollen', density: 20 }],
          animals: [
            { id: 'flower-daisy', x: 193, y: 489, scale: 0.81, animation: 'idle', flip: false },
            { id: 'flower-sunflower', x: 507, y: 478, scale: 1.24, animation: 'idle', flip: false },
            { id: 'panda', x: 349, y: 442, scale: 1.42, animation: 'idle', flip: false, action: { type: 'water', asset: 'tool-watering-can' } },
            { id: 'person-gardener', x: 735, y: 471, scale: 1.24, animation: 'idle', flip: true, action: { type: 'dig', asset: 'tool-shovel' } },
          ],
        },
        {
          name: 'Alas sobre el bosque',
          background: 'forest',
          duration: 6,
          weather: { start: 'storm', end: 'clear', intensity: 68, transition: 30 },
          animals: [
            { id: 'bird-swallow', x: 259, y: 255, scale: 0.73, animation: 'fly', flip: false, action: { type: 'flap', asset: null } },
            { id: 'bird-eagle', x: 415, y: 315, scale: 1.19, animation: 'fly', flip: false },
            { id: 'person-pilot', x: 765, y: 241, scale: 1.13, animation: 'fly', flip: true, action: { type: 'ride', asset: 'vehicle-helicopter' } },
          ],
        },
        {
          name: 'El tractor y el taller',
          background: 'savanna',
          duration: 5,
          weather: { start: 'wind', end: 'fog', intensity: 47, transition: 58 },
          particles: [{ type: 'dust', density: 22 }],
          animals: [
            { id: 'person-ranger', x: 301, y: 453, scale: 1.38, animation: 'roll', flip: false, action: { type: 'ride', asset: 'vehicle-tractor' } },
            { id: 'prop-crate', x: 736, y: 469, scale: 0.75, animation: 'idle', flip: false },
            { id: 'person-mechanic', x: 607, y: 459, scale: 1.16, animation: 'idle', flip: false, action: { type: 'swing', asset: 'tool-hammer' } },
          ],
        },
      ],
    },
  },
  {
    id: 'world-expedition',
    name: 'Expedición por tres mundos',
    description: 'Un buzo en el arrecife, un bosque con nuevas copas y un encuentro extraterrestre.',
    project: {
      title: 'Expedición por tres mundos',
      scenes: [
        {
          name: 'Luz bajo el agua',
          duration: 5,
          background: 'ocean',
          lighting: 90,
          particles: [{ type: 'bubbles', density: 28 }],
          animals: [
            { id: 'rock-crystal', x: 204, y: 489, scale: 0.75, animation: 'idle', flip: false },
            { id: 'prop-submarine', x: 228, y: 263, scale: 1.08, animation: 'float', flip: false },
            { id: 'person-diver', x: 492, y: 393, scale: 1.54, animation: 'swim', flip: false },
            { id: 'clownfish', x: 682, y: 304, scale: 0.84, animation: 'swim', flip: true },
          ],
        },
        {
          name: 'Entre ramas y rocas',
          duration: 5,
          background: 'forest',
          lighting: 72,
          animals: [
            { id: 'tree-round', x: 244, y: 491, scale: 1.94, animation: 'idle', flip: false },
            { id: 'tree-dry', x: 723, y: 485, scale: 1.8, animation: 'idle', flip: false },
            { id: 'rock-basalt', x: 560, y: 506, scale: 0.75, animation: 'idle', flip: false },
            { id: 'person-explorer', x: 465, y: 475, scale: 0.98, animation: 'walk', flip: false },
            { id: 'prop-lantern', x: 639, y: 507, scale: 0.56, animation: 'idle', flip: false },
          ],
        },
        {
          name: 'Encuentro en órbita',
          duration: 6,
          background: 'cosmos',
          lighting: 80,
          particles: [{ type: 'stardust', density: 30 }],
          animals: [
            { id: 'prop-ufo', x: 234, y: 267, scale: 1.32, animation: 'float', flip: false },
            { id: 'alien-green', x: 460, y: 409, scale: 1.55, animation: 'float', flip: false },
            { id: 'person-astronaut', x: 670, y: 397, scale: 1.32, animation: 'float', flip: true },
          ],
        },
      ],
    },
  },
  {
    id: 'garden',
    name: 'Jardín en flor',
    description: 'Flores, polinización y luciérnagas al caer la noche.',
    project: {
      title: 'Un día en el jardín',
      scenes: [
        {
          name: 'Entre pétalos y polen',
          duration: 6,
          background: 'forest',
          particles: [{ type: 'petals', density: 35 }, { type: 'pollen', density: 38 }],
          animals: [
            { id: 'flower-daisy', x: 263, y: 474, scale: 1.05, animation: 'idle', flip: false },
            { id: 'flower-poppy', x: 364, y: 503, scale: 1.42, animation: 'idle', flip: false },
            { id: 'flower-sunflower', x: 653, y: 477, scale: 2.0, animation: 'idle', flip: false },
            { id: 'bee', x: 464, y: 332, scale: 1.04, animation: 'fly', flip: false },
          ],
        },
        {
          name: 'Luciérnagas al anochecer',
          duration: 6,
          background: 'night',
          particles: [{ type: 'fireflies', density: 60 }],
          animals: [
            { id: 'flower-lavender', x: 273, y: 485, scale: 1.56, animation: 'idle', flip: false },
            { id: 'flower-poppy', x: 691, y: 490, scale: 1.24, animation: 'idle', flip: true },
            { id: 'firefly', x: 467, y: 368, scale: 0.94, animation: 'float', flip: true },
            { id: 'firefly', x: 555, y: 283, scale: 0.48, animation: 'fly', flip: false },
          ],
        },
      ],
    },
  },
  {
    id: 'ocean',
    name: 'Bajo el agua',
    description: 'Tortugas y peces entre corales y rayos de luz.',
    project: {
      title: 'La vida en el arrecife',
      scenes: [
        {
          name: 'Entre los corales',
          duration: 5,
          background: 'ocean',
          animals: [
            { id: 'turtle', x: 430, y: 377, scale: 1.7, animation: 'swim', flip: false },
            { id: 'clownfish', x: 675, y: 286, scale: 0.72, animation: 'swim', flip: false },
          ],
        },
        {
          name: 'La corriente',
          duration: 5,
          background: 'ocean',
          animals: [
            { id: 'jellyfish', x: 560, y: 338, scale: 1.42, animation: 'float', flip: false },
            { id: 'clownfish', x: 305, y: 388, scale: 0.88, animation: 'swim', flip: true },
          ],
        },
      ],
    },
  },
  {
    id: 'abyss',
    name: 'Abismo marino',
    description: 'Un rape abisal enciende su señuelo en la oscuridad.',
    project: {
      title: 'Una luz en el abismo',
      scenes: [
        {
          name: 'El descenso',
          duration: 4,
          background: 'abyss',
          animals: [
            { id: 'anglerfish', x: 609, y: 357, scale: 0.86, animation: 'swim', flip: true },
          ],
        },
        {
          name: 'Un destello vivo',
          duration: 5,
          background: 'abyss',
          animals: [
            { id: 'anglerfish', x: 456, y: 382, scale: 1.9, animation: 'float', flip: false },
          ],
        },
      ],
    },
  },
  {
    id: 'cosmos',
    name: 'Cosmos',
    description: 'Un viaje imaginario con animales que flotan y orbitan.',
    project: {
      title: 'Fábula en órbita',
      scenes: [
        {
          name: 'Alas entre estrellas',
          duration: 5,
          background: 'cosmos',
          animals: [
            { id: 'butterfly', x: 401, y: 337, scale: 1.55, animation: 'orbit', flip: false },
            { id: 'butterfly', x: 212, y: 378, scale: 0.58, animation: 'float', flip: true },
          ],
        },
        {
          name: 'La tortuga orbital',
          duration: 5,
          background: 'cosmos',
          animals: [
            { id: 'turtle', x: 453, y: 367, scale: 1.75, animation: 'orbit', flip: false },
          ],
        },
      ],
    },
  },
  {
    id: 'arctic',
    name: 'Polar',
    description: 'Un oso y una foca recorren el paisaje ártico.',
    project: {
      title: 'Bajo la aurora',
      scenes: [
        {
          name: 'Paseo sobre el hielo',
          duration: 5,
          background: 'arctic',
          animals: [
            { id: 'polar-bear', x: 430, y: 442, scale: 1.78, animation: 'walk', flip: false },
          ],
        },
        {
          name: 'Una foca en la banquisa',
          duration: 4,
          background: 'arctic',
          animals: [
            { id: 'harbor-seal', x: 517, y: 458, scale: 1.58, animation: 'idle', flip: true },
          ],
        },
      ],
    },
  },
  {
    id: 'volcanic',
    name: 'Volcánico',
    description: 'Lagartijas entre formaciones de lava y roca.',
    project: {
      title: 'Sobre la lava antigua',
      scenes: [
        {
          name: 'La lagartija al sol',
          duration: 4,
          background: 'volcanic',
          animals: [
            { id: 'lava-lizard', x: 465, y: 459, scale: 1.86, animation: 'idle', flip: false },
          ],
        },
        {
          name: 'El cruce de las rocas',
          duration: 5,
          background: 'volcanic',
          animals: [
            { id: 'lava-lizard', x: 327, y: 440, scale: 1.35, animation: 'walk', flip: false },
            { id: 'lava-lizard', x: 683, y: 469, scale: 1.12, animation: 'idle', flip: true },
          ],
        },
      ],
    },
  },
];
