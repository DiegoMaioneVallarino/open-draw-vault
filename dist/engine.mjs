import { environmentArt } from './environments.mjs';
import { renderBiomeLighting } from './biome-light.mjs';
import { normalizeParticles, renderParticles } from './particles.mjs';
import { composeAction, normalizeAction } from './actions.mjs';
import { normalizeWeather, renderWeather } from './weather.mjs';
import { applyVisualFilter, normalizeFilter } from './visual-filters.mjs';
import { effectiveTransitionDuration, normalizeTransition, renderTransition } from './transitions.mjs';

export const canvasWidth = 960;
export const canvasHeight = 540;
export const defaultBiomeLighting = 72;

export const backgroundOptions = [
  { id: 'ocean', name: 'Bajo el agua', color: '#59c5c4', description: 'Arrecife iluminado, corrientes y burbujas.', aliases: ['Océano', 'Arrecife'], placement: { y: 332, animation: 'swim' } },
  { id: 'abyss', name: 'Abismo marino', color: '#a792ed', description: 'Profundidades con destellos bioluminiscentes.', placement: { y: 345, animation: 'swim' } },
  { id: 'cosmos', name: 'Cosmos', color: '#cba2ff', description: 'Planetas, nebulosas y estrellas animadas.', aliases: ['Espacio'], placement: { y: 335, animation: 'float' } },
  { id: 'arctic', name: 'Polar', color: '#82d8ed', description: 'Hielo, auroras y nieve en movimiento.', aliases: ['Ártico'], placement: { y: 430, animation: 'idle' } },
  { id: 'volcanic', name: 'Volcánico', color: '#f39371', description: 'Montañas oscuras, lava y brasas.', aliases: ['Volcán'], placement: { y: 430, animation: 'idle' } },
  { id: 'savanna', name: 'Sabana', color: '#d6a45e', description: 'Acacias y llanuras doradas.', placement: { y: 430, animation: 'idle' } },
  { id: 'forest', name: 'Bosque', color: '#72b494', description: 'Colinas verdes y pinos.', placement: { y: 430, animation: 'idle' } },
  { id: 'desert', name: 'Desierto', color: '#df9169', description: 'Dunas cálidas y cactus.', placement: { y: 430, animation: 'idle' } },
  { id: 'night', name: 'Noche', color: '#9e8cce', description: 'Una llanura bajo la luna.', placement: { y: 430, animation: 'idle' } },
];

export function environmentHasEffects(background) {
  return Boolean(environmentArt[background]?.effects);
}

export const animationOptions = [
  { id: 'idle', name: 'Reposo' },
  { id: 'walk', name: 'Caminar' },
  { id: 'bounce', name: 'Saltar' },
  { id: 'fly', name: 'Volar' },
  { id: 'swim', name: 'Nadar' },
  { id: 'float', name: 'Flotar' },
  { id: 'orbit', name: 'Orbitar' },
  { id: 'roll', name: 'Rodar' },
];

export const sampleProject = {
  title: 'Fauna de la sabana',
  scenes: [
    {
      name: 'El rey de la sabana',
      duration: 4,
      background: 'savanna',
      animals: [{ id: 'lion', x: 467, y: 424, scale: 1.48, animation: 'idle', flip: false }],
    },
    {
      name: 'Gigantes en marcha',
      duration: 4,
      background: 'savanna',
      animals: [
        { id: 'elephant', x: 365, y: 405, scale: 1.51, animation: 'walk', flip: false },
        { id: 'elephant', x: 568, y: 436, scale: 0.91, animation: 'walk', flip: false },
      ],
    },
    {
      name: 'Encuentro en la llanura',
      duration: 4,
      background: 'savanna',
      animals: [
        { id: 'giraffe', x: 395, y: 420, scale: 1.8, animation: 'idle', flip: false },
        { id: 'zebra', x: 590, y: 448, scale: 1.35, animation: 'walk', flip: true },
      ],
    },
  ],
};

function normalizeName(value) {
  return String(value).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function selectOption(value, options, fallback, label) {
  if (value === undefined) return fallback;
  const normalized = normalizeName(value);
  const option = options.find(({ id, name, aliases = [] }) =>
    normalized === id || [name, ...aliases].some(label => normalized === normalizeName(label)),
  );
  if (!option) throw new Error(`${label} debe ser ${options.map(({ id }) => id).join(', ')}.`);
  return option.id;
}

function numberInRange(value, fallback, min, max, label) {
  const number = value === undefined ? fallback : value;
  if (!Number.isFinite(number) || number < min || number > max) {
    throw new Error(`${label} debe ser un número entre ${min} y ${max}.`);
  }
  return number;
}

export function validateProject(value, animalCatalog) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('El guion debe ser un objeto JSON.');
  if (!Array.isArray(value.scenes) || value.scenes.length < 1 || value.scenes.length > 48) {
    throw new Error('El guion debe contener entre 1 y 48 escenas en la propiedad scenes.');
  }

  const animalsById = new Map();
  const animalsByName = new Map();
  for (const animal of animalCatalog ?? []) {
    const id = typeof animal === 'string' ? animal : animal.id;
    animalsById.set(normalizeName(id), id);
    if (typeof animal !== 'string') {
      const name = normalizeName(animal.name);
      if (!animalsByName.has(name)) animalsByName.set(name, id);
    }
  }
  for (const animal of animalCatalog ?? []) {
    if (typeof animal === 'string') continue;
    for (const alias of animal.aliases ?? []) {
      const name = normalizeName(alias);
      if (!animalsByName.has(name)) animalsByName.set(name, animal.id);
    }
  }

  const scenes = value.scenes.map((scene, index) => {
    const label = `Escena ${index + 1}`;
    if (!scene || typeof scene !== 'object' || Array.isArray(scene)) throw new Error(`${label} debe ser un objeto.`);
    const name = typeof scene.name === 'string' && scene.name.trim() ? scene.name.trim().slice(0, 100) : label;
    const duration = numberInRange(scene.duration, 4, 0.5, 60, `La duración de la escena ${index + 1}`);
    const background = selectOption(scene.background, backgroundOptions, 'savanna', `El fondo de la escena ${index + 1}`);
    if (scene.atmosphere !== undefined && typeof scene.atmosphere !== 'boolean') {
      throw new Error(`La propiedad atmosphere de la escena ${index + 1} debe ser true o false.`);
    }
    const entries = scene.animals ?? [];
    if (!Array.isArray(entries) || entries.length > 48) throw new Error(`${label} debe tener una lista de hasta 48 elementos.`);

    const animals = entries.map((animal, animalIndex) => {
      const location = `elemento ${animalIndex + 1} de la escena ${index + 1}`;
      if (!animal || typeof animal !== 'object' || Array.isArray(animal) || typeof animal.id !== 'string') {
        throw new Error(`El ${location} debe incluir el identificador id.`);
      }
      const normalizedId = normalizeName(animal.id);
      const id = animalCatalog ? (animalsById.get(normalizedId) ?? animalsByName.get(normalizedId)) : normalizedId;
      if (!id) throw new Error(`El identificador «${animal.id}» del ${location} no está en la biblioteca.`);
      if (animal.flip !== undefined && typeof animal.flip !== 'boolean') {
        throw new Error(`La propiedad flip del ${location} debe ser true o false.`);
      }

      const element = {
        id,
        x: numberInRange(animal.x, 480, 0, canvasWidth, `La coordenada x del ${location}`),
        y: numberInRange(animal.y, 425, 0, canvasHeight, `La coordenada y del ${location}`),
        scale: numberInRange(animal.scale, 1.25, 0.15, 3, `La escala del ${location}`),
        animation: selectOption(animal.animation, animationOptions, 'idle', `El movimiento del ${location}`),
        flip: animal.flip ?? false,
      };
      if (animal.action !== undefined) {
        try {
          const action = normalizeAction(animal.action, animalCatalog);
          if (action) element.action = action;
        } catch (error) {
          throw new Error(`Acción del ${location}. ${error.message}`);
        }
      }
      return element;
    });

    const scenery = { name, duration, background, animals };
    if (scene.atmosphere !== undefined) scenery.atmosphere = scene.atmosphere;
    if (scene.lighting !== undefined) {
      if (!Number.isInteger(scene.lighting) || scene.lighting < 0 || scene.lighting > 100) {
        throw new Error(`${label}. La luz del bioma debe ser un número entero de 0 a 100.`);
      }
      scenery.lighting = scene.lighting;
    }
    if (scene.particles !== undefined) {
      try {
        scenery.particles = normalizeParticles(scene.particles);
      } catch (error) {
        throw new Error(`${label}. ${error.message}`);
      }
    }
    if (scene.weather !== undefined) {
      try {
        scenery.weather = normalizeWeather(scene.weather);
      } catch (error) {
        throw new Error(`${label}. ${error.message}`);
      }
    }
    try {
      if (scene.filter !== undefined) scenery.filter = normalizeFilter(scene.filter);
      if (scene.transition !== undefined) scenery.transition = normalizeTransition(scene.transition);
    } catch (error) {
      throw new Error(`${label}. ${error.message}`);
    }
    return scenery;
  });

  const title = typeof value.title === 'string' && value.title.trim() ? value.title.trim().slice(0, 100) : 'Proyecto sin título';
  return { title, scenes };
}

export function durationOf(project) {
  return project.scenes.reduce((seconds, scene) => seconds + scene.duration, 0);
}

export function sceneAt(project, time) {
  let remaining = Math.max(0, time);
  const index = project.scenes.findIndex(scene => {
    if (remaining < scene.duration) return true;
    remaining -= scene.duration;
    return false;
  });
  if (index >= 0) return { scene: project.scenes[index], index, time: remaining };
  const lastIndex = project.scenes.length - 1;
  const scene = project.scenes[lastIndex];
  return { scene, index: lastIndex, time: scene?.duration ?? 0 };
}

export function transitionAt(project, time) {
  const { scene, index, time: local } = sceneAt(project, time);
  const next = project.scenes[index + 1];
  const duration = effectiveTransitionDuration(scene);
  if (!next || !duration) return null;
  const start = scene.duration - duration;
  if (local <= start) return null;
  return { scene, next, local, progress: (local - start) / duration };
}

function grass(x, y, scale, color) {
  return `<path d="M0 0Q-3-12-12-19Q-5-18 2-7Q4-24 14-29Q10-20 7-7Q14-18 23-17Q17-13 13 0Z" transform="translate(${x} ${y}) scale(${scale})" fill="${color}"/>`;
}

function acacia(x, y, scale, trunk, crown, highlight) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M-52 2Q-16-10 39-4Q62-1 75 4Q21 11-37 7Z" fill="${trunk}" opacity=".18"/>
    <path d="M-14 2Q-3-23-5-53L-10-87L-53-117L-47-122L-5-102L-7-130L2-131L10-92L42-120L49-116L16-80L13-49Q12-20 23 2Z" fill="${trunk}"/>
    <path d="M-3-94L-23-137L-16-140L3-107L28-144L34-140L9-90Z" fill="${trunk}"/>
    <path d="M-111-112Q-105-132-82-133Q-69-144-43-137Q-27-155 1-146Q17-160 42-149Q63-157 82-140Q107-141 117-124Q131-123 135-111Q113-105 84-106Q66-97 40-103Q7-100-16-105Q-42-101-58-107Q-88-103-111-112Z" fill="${crown}"/>
    <path d="M-95-125Q-82-138-62-133Q-51-145-33-140Q-28-142-23-142Q-45-131-44-124Q-65-126-74-119Z M-12-132Q6-149 23-144Q43-153 66-141Q43-142 36-135Q18-138 6-129Z M51-119Q74-134 93-130Q106-127 113-120Q84-123 72-115Z" fill="${highlight}" opacity=".72"/>
  </g>`;
}

function savanna() {
  const tufts = [
    [22, 465, 1.25], [128, 449, 0.7], [212, 477, 1], [295, 414, 0.67], [688, 455, 0.85],
    [910, 465, 1.3], [862, 516, 1.45], [50, 530, 1.7], [302, 528, 0.9], [661, 526, 0.95],
    [568, 480, 0.51], [793, 461, 0.54],
  ];
  return `
    <defs><linearGradient id="fauna-savanna-sky" x2="0" y2="1"><stop stop-color="#f4c36b"/><stop offset="1" stop-color="#ffe2a1"/></linearGradient><linearGradient id="fauna-savanna-ground" x2="0" y2="1"><stop stop-color="#df9a4a"/><stop offset="1" stop-color="#efb761"/></linearGradient></defs>
    <path fill="url(#fauna-savanna-sky)" d="M0 0H960V540H0Z"/>
    <circle cx="652" cy="115" r="76" fill="#fadc8d" opacity=".45"/>
    <circle cx="652" cy="115" r="57" fill="#ffe9a2"/>
    <path d="M98 102H180M114 109H144M766 64H846M788 73H816M213 145H248" stroke="#ffe7a8" stroke-width="3" opacity=".65" stroke-linecap="round"/>
    <path d="M0 318L111 229L143 234L215 190L293 251L318 242L418 313L509 296L638 226L674 232L752 182L831 240L859 231L960 285V402H0Z" fill="#e7ad61"/>
    <path d="M215 190L198 233L223 246L210 272L269 266L293 251Z M752 182L727 234L745 248L724 287L802 258L831 240Z" fill="#e1a15a"/>
    <path d="M0 343L92 284L126 292L205 255L245 279L279 276L336 314L402 296L468 331L524 313L583 333L651 295L697 308L756 281L832 306L871 289L960 323V428H0Z" fill="#d5914d"/>
    <path d="M0 344Q64 332 126 346Q198 358 252 340Q326 319 423 349Q504 372 596 349Q712 322 831 353Q906 365 960 347V454H0Z" fill="#d99c52"/>
    <path d="M0 375Q112 348 225 376Q279 389 359 376Q469 349 545 372Q657 398 744 380Q871 352 960 383V540H0Z" fill="url(#fauna-savanna-ground)"/>
    <path d="M0 423Q108 395 217 412Q267 420 334 413Q443 401 508 424Q633 450 726 419Q850 387 960 424V540H0Z" fill="#e9aa55"/>
    <path d="M0 489Q144 451 293 484Q367 498 444 486Q607 462 740 492Q881 518 960 485V540H0Z" fill="#edb360"/>
    ${acacia(166, 379, 0.43, '#9c5a37', '#9d7842', '#b68c4a')}
    ${acacia(801, 389, 1.05, '#74462e', '#7d6936', '#9b8040')}
    <path d="M84 398H137M108 403H127M579 413H617M576 406H597M837 413H891M890 419H914M342 474H393M321 481H356M67 497H101M739 498H790" stroke="#c78a47" stroke-width="2.3" stroke-linecap="round" opacity=".58"/>
    ${tufts.map(([x, y, size], index) => grass(x, y, size, index % 3 === 0 ? '#9e7239' : '#b68440')).join('')}
    <path d="M181 507Q187 499 198 501L207 508ZM734 449Q740 442 752 444L759 449ZM937 525Q944 515 954 518L960 525ZM79 436Q85 429 95 431L102 437Z" fill="#cf8a42" opacity=".77"/>
  `;
}

function pine(x, y, scale, color) {
  return `<path transform="translate(${x} ${y}) scale(${scale})" fill="${color}" d="M0-132L32-80H19L44-46H27L56-10H7V0H-7V-10H-56L-27-46H-44L-19-80H-32Z"/>`;
}

function forest() {
  return `
    <path fill="#a0cc99" d="M0 0H960V540H0Z"/>
    <circle cx="657" cy="119" r="62" fill="#e1edb5"/>
    <path d="M0 316L172 134L303 278L401 192L552 318L729 179L960 297V480H0Z" fill="#74b58a"/>
    <path d="M0 335L151 224L264 300L385 273L476 329L650 223L681 240L757 213L960 349V460H0Z" fill="#629e79"/>
    ${[[48, 333, 1.37], [134, 339, 1.02], [229, 354, 0.87], [304, 343, 0.68], [699, 348, 0.71], [768, 336, 0.93], [878, 336, 1.37], [945, 350, 1.13]].map(([x, y, s]) => pine(x, y, s, '#3e8466')).join('')}
    <path d="M0 365Q139 326 272 361Q400 392 524 366Q702 331 960 365V540H0Z" fill="#79a668"/>
    <path d="M0 457Q160 396 313 436Q447 475 603 424Q783 378 960 432V540H0Z" fill="#93b874"/>
    <path d="M0 505Q129 460 246 495Q351 523 476 503Q771 451 960 500V540H0Z" fill="#a4c181"/>
    ${[[22, 387, 1.9], [125, 368, 1.45], [883, 394, 1.9], [967, 377, 2.14]].map(([x, y, s]) => pine(x, y, s, '#26654d')).join('')}
    ${[[47, 479, 1.3], [176, 483, 0.9], [258, 430, 0.8], [698, 448, 1], [802, 504, 1.2], [925, 471, 1.87], [336, 525, 0.75]].map(([x, y, s]) => grass(x, y, s, '#5e8c5a')).join('')}
    <path d="M94 513Q104 503 120 507L132 514ZM222 457Q231 451 245 455L249 459ZM738 484Q751 472 766 479L774 486Z" fill="#78926a"/>
  `;
}

function cactus(x, y, scale, color) {
  return `<path transform="translate(${x} ${y}) scale(${scale})" d="M0 0V-111a10 10 0 0 1 20 0v53h10a7 7 0 0 0 7-7v-17a6 6 0 0 1 12 0v19a19 19 0 0 1-19 19H20V0ZM-3-70H-13q-17 0-17-17v-15a6 6 0 0 1 12 0v13a7 7 0 0 0 7 7h8Z" fill="${color}"/>`;
}

function desert() {
  return `
    <path fill="#f5bb83" d="M0 0H960V540H0Z"/>
    <circle cx="734" cy="121" r="72" fill="#ffe4ac" opacity=".43"/><circle cx="734" cy="121" r="56" fill="#ffdfa0"/>
    <path d="M0 322L98 254H132L161 216H262L288 241H334L421 316L522 307L602 256H670L712 224H786L842 266H883L960 301V440H0Z" fill="#d38c61"/>
    <path d="M0 398Q128 277 333 343Q478 391 599 355Q776 282 960 389V540H0Z" fill="#d99458"/>
    <path d="M0 456Q125 361 312 396Q487 449 648 406Q792 355 960 411V540H0Z" fill="#edaa66"/>
    <path d="M0 469Q145 420 322 455Q473 493 636 457Q780 415 960 457V540H0Z" fill="#f2bb75"/>
    <path d="M0 530Q131 482 315 507Q487 536 679 498Q808 471 960 500V540H0Z" fill="#f6c682"/>
    ${cactus(103, 425, 0.83, '#758153')}${cactus(809, 437, 1.15, '#61744a')}${cactus(907, 456, 0.68, '#87905b')}${cactus(199, 398, 0.42, '#8d8e59')}
    ${[[5, 504, 1.2], [261, 454, 0.8], [105, 517, 1.27], [797, 505, 0.82], [924, 519, 0.85]].map(([x, y, s]) => grass(x, y, s, '#b68c51')).join('')}
    <path d="M380 491h76m-57 9h26m286-55h48m-691 17h58m-24 8h55" stroke="#d39b59" stroke-width="2.5" stroke-linecap="round" opacity=".72"/>
  `;
}

function night() {
  const stars = [[38, 75], [122, 41], [137, 108], [232, 84], [267, 41], [304, 119], [367, 63], [464, 108], [534, 62], [579, 146], [756, 52], [813, 114], [847, 48], [919, 78], [905, 172], [461, 188], [179, 181]];
  return `
    <path fill="#293553" d="M0 0H960V540H0Z"/>
    <path d="M0 146Q183 119 333 160Q458 192 623 163Q815 126 960 164V411H0Z" fill="#323e61" opacity=".65"/>
    ${stars.map(([x, y], index) => `<circle cx="${x}" cy="${y}" r="${index % 4 === 0 ? 2.4 : 1.45}" fill="#e9dcb7" opacity="${index % 3 === 0 ? 0.8 : 0.5}"/>`).join('')}
    <path d="M683 63A57 57 0 1 0 724 152A58 58 0 0 1 683 63Z" fill="#e9d6a2"/>
    <path d="M0 348L122 283L170 292L217 244L267 269L293 258L427 346L544 319L659 260L705 275L790 226L867 285L895 276L960 315V431H0Z" fill="#434765"/>
    <path d="M0 379Q122 331 244 370Q333 390 443 360Q558 328 665 361Q784 392 960 352V540H0Z" fill="#4b4a6a"/>
    <path d="M0 439Q133 381 298 423Q415 452 545 420Q765 369 960 424V540H0Z" fill="#55506e"/>
    <path d="M0 501Q97 469 243 498Q408 525 574 484Q766 448 960 491V540H0Z" fill="#605771"/>
    ${acacia(817, 402, 1.01, '#303249', '#3d405b', '#51516b')}${acacia(137, 386, 0.58, '#35374d', '#40425b', '#50516a')}
    ${[[32, 484, 1.3], [177, 473, 0.79], [277, 514, 0.8], [775, 489, 1.18], [913, 463, 1.26], [908, 525, 0.9]].map(([x, y, s]) => grass(x, y, s, '#70617b')).join('')}
  `;
}

const landscapes = {
  savanna: savanna(),
  forest: forest(),
  desert: desert(),
  night: night(),
  ...Object.fromEntries(Object.entries(environmentArt).map(([id, art]) => [id, art.background])),
};

const airborneMotions = new Set(['fly', 'swim', 'float', 'orbit']);
const weightlessEnvironments = new Set(['ocean', 'abyss', 'cosmos']);

function pose(animation, time) {
  switch (animation) {
    case 'walk':
      return { x: Math.sin(time * 1.35) * 86, y: -Math.abs(Math.sin(time * 11)) * 5, angle: Math.sin(time * 11) * 1.5, stretch: 1 };
    case 'bounce':
      return { x: 0, y: -Math.abs(Math.sin(time * 4.8)) * 41, angle: Math.sin(time * 4.8) * 5, stretch: 1 };
    case 'fly':
      return { x: Math.sin(time * 1.2) * 105, y: -Math.sin(time * 2.7) * 26, angle: Math.sin(time * 2.7) * 7, stretch: 1 };
    case 'swim':
      return { x: Math.sin(time * 1.05) * 107, y: Math.sin(time * 2.2) * 16, angle: Math.sin(time * 2.2) * 6, stretch: 1 };
    case 'float':
      return { x: Math.sin(time * 0.85) * 28, y: -Math.sin(time * 1.6) * 19, angle: Math.sin(time * 1.2) * 9, stretch: 1 };
    case 'orbit':
      return { x: Math.sin(time * 1.1) * 104, y: (Math.cos(time * 1.1) - 1) * 31, angle: Math.sin(time * 1.1) * 12, stretch: 1 };
    case 'roll':
      return { x: Math.sin(time * 0.85) * 126, y: Math.sin(time * 11) * 1.5, angle: Math.sin(time * 6) * 1.2, stretch: 1 };
    default:
      return { x: 0, y: 0, angle: 0, stretch: 1 + Math.sin(time * 2.75) * 0.016 };
  }
}

const grid = `
  <defs><pattern id="fauna-scene-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="1"/></pattern></defs>
  <path d="M0 0H960V540H0Z" fill="url(#fauna-scene-grid)" pointer-events="none"/>
`;

export function renderSceneLayers(scene, time, animals, selectedIndex = -1, showGrid = false) {
  const background = landscapes[scene?.background] ?? landscapes.savanna;
  if (!scene) return { background, grid: '', figures: '', effects: '' };
  const light = renderBiomeLighting(scene.background, scene.lighting ?? defaultBiomeLighting);
  const catalog = new Map(animals.map(animal => [animal.id, animal]));
  const figures = scene.animals.map((entry, index) => {
    const animal = catalog.get(entry.id);
    if (!animal) return '';
    const facing = entry.animation === 'roll' && Math.cos(time * 0.85) < 0 ? !entry.flip : entry.flip;
    const motion = pose(entry.animation, time);
    const x = entry.x + (entry.flip ? -motion.x : motion.x);
    const y = entry.y + motion.y;
    const horizontalScale = facing ? -entry.scale : entry.scale;
    const verticalScale = entry.scale * motion.stretch;
    const shadow = airborneMotions.has(entry.animation) || weightlessEnvironments.has(scene.background) ? ''
      : `<ellipse cx="${x}" cy="${entry.y + 2}" rx="${62 * entry.scale}" ry="${6.5 * entry.scale}" fill="#75482d" opacity=".18" pointer-events="none"/>`;
    const selection = index === selectedIndex ? `<rect x="4" y="4" width="192" height="146" rx="5" fill="none" stroke="#fff7d6" stroke-width="1.5" stroke-dasharray="5 4" pointer-events="none"/>` : '';
    const composed = composeAction(animal, entry.action, catalog, time, { flying: entry.animation === 'fly', instance: index });
    const sprite = light ? `<g filter="url(#fauna-biome-light)">${composed}</g>` : composed;
    return `${shadow}<g data-animal-index="${index}" transform="translate(${x} ${y}) rotate(${motion.angle}) scale(${horizontalScale} ${verticalScale}) translate(-100 -148)">${sprite}${selection}</g>`;
  }).join('');
  const atmosphere = scene.atmosphere !== false ? environmentArt[scene.background]?.effects?.(time) ?? '' : '';
  const effects = atmosphere + renderWeather(scene.weather, time, scene.duration) + renderParticles(scene.particles ?? [], time);
  return { background: background + light, grid: showGrid ? grid : '', figures, effects };
}

export function renderScene(scene, time, animals, selectedIndex = -1, showGrid = false) {
  const layers = renderSceneLayers(scene, time, animals, selectedIndex, showGrid);
  return applyVisualFilter(`${layers.background}${layers.grid}${layers.figures}${layers.effects}`, scene?.filter);
}

export function renderProjectFrame(project, time, assets, transition = transitionAt(project, time)) {
  if (!transition) {
    const frame = sceneAt(project, time);
    return renderScene(frame.scene, frame.time, assets);
  }
  const { scene, next, local, progress } = transition;
  return renderTransition(
    scene.transition.type, renderScene(scene, local, assets), renderScene(next, 0, assets),
    progress, canvasWidth, canvasHeight,
  );
}
