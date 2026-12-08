import { assetKind, catalog as builtInAssets, searchAssets } from './catalog.mjs';
import { biomeLighting } from './biome-light.mjs';
import { actionOptions } from './actions.mjs';
import { filterOptions, normalizeFilter, renderFilterDefinition } from './visual-filters.mjs';
import { effectiveTransitionDuration, namespaceSvg, normalizeTransition, transitionOptions } from './transitions.mjs';
import { normalizeWeather, weatherOptions } from './weather.mjs';
import { parseCustomAnimal } from './custom-animals.mjs';
import { maxParticleLayers, particleOptions } from './particles.mjs';
import { projectPresets } from './presets.mjs';
import {
  sampleProject, validateProject, sceneAt, durationOf, renderScene, renderSceneLayers, renderProjectFrame, transitionAt,
  backgroundOptions, defaultBiomeLighting, environmentHasEffects, animationOptions, canvasWidth, canvasHeight,
} from './engine.mjs';
import { downloadJSON, downloadProjectSVG, downloadVideo } from './export.mjs';

const icons = {
  folder: '<path d="M3 7V5h6l2 2h10v12H3z"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  'chevron-right': '<path d="m9 6 6 6-6 6"/>',
  code: '<path d="m7 6-6 6 6 6m10-12 6 6-6 6m-3-15-4 18"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  upload: '<path d="M12 16V4m-5 5 5-5 5 5M4 16v5h16v-5"/>',
  library: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  paw: '<path d="M7.7 14.5c-2.6 1.7-2.7 5.9.7 5.9 1.4 0 2.2-.9 3.6-.9s2.2.9 3.6.9c3.4 0 3.3-4.2.7-5.9-1.2-.8-1.9-3.2-4.3-3.2s-3.1 2.4-4.3 3.2Z"/><ellipse cx="4.3" cy="10" rx="1.5" ry="2.3" transform="rotate(-25 4.3 10)"/><ellipse cx="9" cy="6.3" rx="1.5" ry="2.3"/><ellipse cx="15" cy="6.3" rx="1.5" ry="2.3"/><ellipse cx="19.7" cy="10" rx="1.5" ry="2.3" transform="rotate(25 19.7 10)"/>',
  flower: '<path d="M12 7c-3.4-5.8-7.8-.9-4.2 2.7-6.3-.5-6.6 5.5-.5 5-3.6 4.2 1.4 7.8 4.7 2.3 3.3 5.5 8.3 1.9 4.7-2.3 6.1.5 5.8-5.5-.5-5C19.8 6.1 15.4 1.2 12 7Z"/><circle cx="12" cy="12.2" r="2.35"/>',
  person: '<circle cx="12" cy="6" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2M8 21h8"/>',
  tree: '<path d="M12 14v7m-3 0h6M6 14a3 3 0 0 1-.7-5.9 6.7 6.7 0 0 1 13.4 0 3 3 0 0 1-.7 5.9z"/>',
  type: '<path d="M3 7V4h18v3m-9-3v16m-4 0h8"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  weather: '<path d="M6 15a3.5 3.5 0 0 1-.5-7 5.4 5.4 0 0 1 10.2 1.3h1.8a3 3 0 0 1 0 6H6Zm2 3-1 2m5-2-1 2m5-2-1 2"/>',
  tool: '<path d="m5 19 8-8m-9 7-1 2 1 1 2-1m7-9 2 2 6-6-4-4-3 3-2-1-4 4 3 3Z"/>',
  particles: '<path d="M9 3v7m-3.5-3.5h7M17 12v8m-4-4h8"/><circle cx="16.5" cy="5.1" r="1"/><circle cx="6" cy="16.8" r="1.5"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  sparkles: '<path d="M10 2c0 6 2 8 8 8-6 0-8 2-8 8 0-6-2-8-8-8 6 0 8-2 8-8Zm9 12c0 3 1 4 4 4-3 0-4 1-4 4 0-3-1-4-4-4 3 0 4-1 4-4ZM19 2v5m-2.5-2.5h5"/>',
  canvas: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 16 5-5 4 4 3-3 6 5"/><circle cx="16" cy="8" r="1"/>',
  environments: '<circle cx="12" cy="12" r="7.5"/><path d="M9 19.2a4 4 0 0 0 4.6-1.8l3.4-5.4 2.4-.8M5.3 8.5l5.7 1 1.8-2.3V4.6M7.1 16l4.5-1.9-.8-3.3"/>',
  undo: '<path d="m8 4-5 5 5 5M3 9h12a5 5 0 0 1 0 10h-4"/>',
  redo: '<path d="m16 4 5 5-5 5m5-5H9a5 5 0 0 0 0 10h4"/>',
  grid: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
  expand: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  sliders: '<path d="M5 3v4m0 4v10M12 3v11m0 4v3M19 3v6m0 4v8M2 7h6m1 11h6m1-9h6"/>',
  move: '<path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/>',
  flip: '<path d="M12 3v18M3 5v14l6-3V8zm18 0v14l-6-3V8z"/>',
  timeline: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5m4 0v11m4-16v5"/>',
  previous: '<path d="M5 5v14m13-13-10 6 10 6z" fill="currentColor"/>',
  next: '<path d="M19 5v14M6 6l10 6-10 6z" fill="currentColor"/>',
  play: '<path d="m7 3 15 9-15 9z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8 5v14m8-14v14" stroke-width="3.5"/>',
  repeat: '<path d="m17 2 4 4-4 4m4-4H8a4 4 0 0 0-4 4m3 12-4-4 4-4m-4 4h13a4 4 0 0 0 4-4"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v16m8-16v16M3 9h5m-5 6h5m8-6h5m-5 6h5"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 4H6a2 2 0 0 0-2 2v10"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13m-8 4v5m4-5v5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
};

const $ = id => document.getElementById(id);
function iconMarkup(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[name] ?? '') + '</svg>';
}
function mountIcons(scope = document) {
  scope.querySelectorAll('[data-icon]').forEach(node => { node.innerHTML = iconMarkup(node.dataset.icon); });
}

const storageKey = 'fauna-studio-project-v1';
const assets = [...builtInAssets];
const assetMap = new Map(assets.map(asset => [asset.id, asset]));
const customCatalog = new Map();
const maxCustomAnimals = 24;
const libraryModes = {
  animals: {
    singular: 'animal', plural: 'animales', kinds: ['animal'],
    filters: [
      { name: 'Todos', groups: [] },
      { name: 'Mamíferos', groups: ['Mamíferos'] },
      { name: 'Aves', groups: ['Aves'] },
      { name: 'Insectos', groups: ['Insectos'] },
      ...['Reptiles', 'Anfibios', 'Peces'].map(name => ({ name, groups: [name] })),
      { name: 'Otros', groups: ['Invertebrados'] },
    ],
  },
  flowers: { singular: 'flor', plural: 'flores', kinds: ['flower'], filters: [] },
  characters: {
    singular: 'personaje', plural: 'personajes', kinds: ['person', 'alien'],
    filters: [{ name: 'Todos', groups: [] }, { name: 'Personas', groups: ['Personas'] }, { name: 'Aliens', groups: ['Extraterrestres'] }],
  },
  world: {
    singular: 'elemento', plural: 'elementos', kinds: ['tree', 'rock', 'prop', 'tool', 'vehicle', 'instrument'],
    filters: [{ name: 'Todos', groups: [] }, ...['Árboles', 'Rocas', 'Objetos', 'Herramientas', 'Vehículos', 'Instrumentos'].map(name => ({ name, groups: [name] }))],
  },
};
const stationaryKinds = new Set(['flower', 'tree', 'rock', 'prop', 'tool', 'instrument']);
const movableProps = new Set(['prop-ufo', 'prop-submarine', 'prop-sailboat']);
const propPlacement = { 'prop-ufo': { y: 298, animation: 'fly' } };
const aircraft = new Set(['vehicle-helicopter', 'vehicle-balloon']);
const nameSuggestions = ['tool-hammer', 'vehicle-tractor', 'bird-swallow'];
const actionsByType = new Map(actionOptions.map(option => [option.id, option]));
const preferredActionAssets = {
  hold: 'tool-telescope', swing: 'tool-hammer', dig: 'tool-shovel',
  water: 'tool-watering-can', ride: 'vehicle-bicycle', music: 'instrument-guitar',
};
const defaultFilter = normalizeFilter();
const defaultTransition = normalizeTransition();
const filtersById = new Map(filterOptions.map(option => [option.id, option]));
const transitionsById = new Map(transitionOptions.map(option => [option.id, option]));
const defaultWeather = normalizeWeather();
const weatherById = new Map(weatherOptions.map(option => [option.id, option]));
const environments = new Map(backgroundOptions.map(option => [option.id, option]));
const effectsByType = new Map(particleOptions.map(option => [option.id, option]));
const environmentParticles = {
  ocean: 'bubbles', abyss: 'bubbles', cosmos: 'stardust', arctic: 'snow',
  volcanic: 'embers', night: 'fireflies', forest: 'petals', savanna: 'pollen', desert: 'pollen',
};
const landThumbnails = new Map(backgroundOptions.map(({ id }) => [id, renderScene({ background: id, animals: [] }, 0, assets)]));
const history = [];
const future = [];

function loadProject() {
  try {
    const cached = localStorage.getItem(storageKey);
    if (cached) return readProject(JSON.parse(cached));
  } catch { /* Restore the sample when saved data is unavailable or invalid. */ }
  return structuredClone(sampleProject);
}

function registerAnimal(animal) {
  if (customCatalog.has(animal.id)) return;
  customCatalog.set(animal.id, animal);
  assetMap.set(animal.id, animal);
  assets.push(animal);
}

function readProject(value) {
  const entries = value?.customAnimals ?? [];
  if (!Array.isArray(entries) || entries.length > maxCustomAnimals) {
    throw new Error('El guion puede incluir hasta 24 ilustraciones SVG personalizadas.');
  }
  const additions = [...new Map(entries.map(entry => {
    const animal = parseCustomAnimal(entry ?? {});
    return [animal.id, animal];
  })).values()].filter(animal => !customCatalog.has(animal.id));
  if (customCatalog.size + additions.length > maxCustomAnimals) {
    throw new Error('La biblioteca admite hasta 24 ilustraciones SVG personalizadas.');
  }
  const validated = validateProject(value, [...assets, ...additions]);
  additions.forEach(registerAnimal);
  return validated;
}

function projectDocument() {
  if (!customCatalog.size) return project;
  return {
    ...project,
    customAnimals: [...customCatalog.values()].map(({ name, group, source }) => ({ name, group, source })),
  };
}

let project = loadProject();
let activeScene = 0;
let activeAnimal = project.scenes[0].animals.length ? 0 : -1;
let activeFilter = 0;
let activeLibrary = 'animals';
let quickMatches = [];
let elapsed = 0;
let grid = false;
let loop = false;
let playing = false;
let animationFrame;
let playbackStart;
let drag;
let toastTimeout;
let generation;
let recording;
let apiConfigured = false;
let stageBackgroundMarkup;
let stageGridMarkup;
let stageFilterMarkup;
let previewTransitions = false;
let stageShowsTransition = false;

const currentScene = () => project.scenes[activeScene];
const currentAnimal = () => currentScene().animals[activeAnimal];
const sceneStart = index => project.scenes.slice(0, index).reduce((sum, scene) => sum + scene.duration, 0);
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const snapshot = () => ({ project: structuredClone(project), elapsed, activeScene, activeAnimal });

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(projectDocument())); }
  catch { announce('El navegador no pudo guardar el proyecto localmente.'); }
}

function remember(before = snapshot()) {
  history.push(before);
  if (history.length > 50) history.shift();
  future.length = 0;
}

function edit(change) {
  pause();
  previewTransitions = false;
  remember();
  change();
  save();
  render();
}

function restore(from, to) {
  if (!from.length) return;
  pause();
  previewTransitions = false;
  to.push(snapshot());
  ({ project, elapsed, activeScene, activeAnimal } = from.pop());
  save();
  render();
}

function announce(text) {
  $('toast-text').textContent = text;
  $('toast').hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { $('toast').hidden = true; }, 3400);
}

function setMessage(id, text, error = false) {
  $(id).textContent = text;
  $(id).classList.toggle('error', error);
}

function spriteMarkup(animal) {
  return '<svg viewBox="0 0 200 160" aria-hidden="true">' + animal.svg + '</svg>';
}

function previewMarkup(markup) {
  return '<svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    namespaceSvg(markup, 'fauna-thumb-' + thumbnailSequence++) + '</svg>';
}

function landscapeMarkup(background) {
  return previewMarkup(landThumbnails.get(background));
}
let thumbnailSequence = 0;

function makeEnvironmentCard({ id, name, description, image, meta, preset = false }) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'environment-card';
  button.dataset[preset ? 'preset' : 'background'] = id;
  button.innerHTML = '<span class="environment-art">' + image + '</span>' +
    '<span class="environment-caption"><span class="environment-title"><strong></strong><span class="environment-meta"></span></span><span class="environment-description"></span></span>';
  button.querySelector('strong').textContent = name;
  button.querySelector('.environment-description').textContent = description;
  const metaLabel = button.querySelector('.environment-meta');
  metaLabel.textContent = meta;
  metaLabel.hidden = !meta;
  if (preset) button.setAttribute('aria-label', 'Abrir demostración ' + name);
  else button.setAttribute('aria-pressed', currentScene().background === id);
  return button;
}

function showEnvironmentTab(showPresets) {
  $('show-backgrounds').setAttribute('aria-pressed', !showPresets);
  $('show-presets').setAttribute('aria-pressed', showPresets);
  $('background-gallery').hidden = showPresets;
  $('preset-gallery').hidden = !showPresets;
  const gallery = $(showPresets ? 'preset-gallery' : 'background-gallery');
  const cards = showPresets
    ? projectPresets.map(({ id, name, description, project: demo }) => makeEnvironmentCard({
      id, name, description, preset: true, meta: demo.scenes.length + ' escenas',
      image: previewMarkup(renderScene(demo.scenes[0], 0, assets)),
    }))
    : backgroundOptions.map(({ id, name, description }) => makeEnvironmentCard({
      id, name, description, meta: environmentHasEffects(id) ? 'Animado' : '',
      image: landscapeMarkup(id),
    }));
  gallery.replaceChildren(...cards);
}

function renderLibrary() {
  const mode = libraryModes[activeLibrary];
  const search = $('animal-search');
  const searchLabel = 'Buscar ' + mode.plural;
  search.placeholder = searchLabel + '…';
  search.setAttribute('aria-label', searchLabel);
  const groups = mode.filters[activeFilter]?.groups ?? [];
  const filtered = assets.filter(asset =>
    mode.kinds.includes(assetKind(asset)) && (!groups.length || groups.includes(asset.group)),
  );
  const visible = searchAssets(filtered, search.value);
  $('animal-count').textContent = visible.length + ' ' + (visible.length === 1 ? mode.singular : mode.plural);
  for (const tab of Object.keys(libraryModes)) $('show-' + tab).setAttribute('aria-pressed', activeLibrary === tab);
  $('animal-filters').querySelectorAll('button').forEach((button, index) => button.setAttribute('aria-pressed', index === activeFilter));
  const list = $('animal-list');
  list.replaceChildren();
  if (!visible.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No se encontraron coincidencias.';
    list.append(empty);
    return;
  }
  for (const animal of visible) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'animal-card';
    card.dataset.species = animal.id;
    card.setAttribute('aria-label', 'Añadir ' + animal.name);
    card.title = 'Añadir ' + animal.name;
    card.style.setProperty('--animal-color', animal.color);
    card.innerHTML = '<span class="animal-illustration">' + spriteMarkup(animal) +
      '</span><span class="animal-card-caption"><span></span><span aria-hidden="true">' + iconMarkup('plus') + '</span></span>';
    card.querySelector('.animal-card-caption span').textContent = animal.name;
    list.append(card);
  }
}

function switchLibrary(mode, query = '') {
  activeLibrary = mode;
  activeFilter = 0;
  $('animal-search').value = query;
  const filterList = $('animal-filters');
  const filters = libraryModes[mode].filters;
  filterList.hidden = !filters.length;
  filterList.replaceChildren(...filters.map(({ name }, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter';
    button.textContent = name;
    button.addEventListener('click', () => {
      activeFilter = index;
      renderLibrary();
    });
    return button;
  }));
  renderLibrary();
}

function renderQuickAdd() {
  const query = $('quick-add-input').value.trim();
  quickMatches = query ? searchAssets(assets, query).slice(0, 7) : nameSuggestions.map(id => assetMap.get(id));
  const results = $('quick-add-results');
  results.replaceChildren();
  $('quick-add-submit').disabled = !query || !quickMatches.length;
  if (!quickMatches.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No hay coincidencias en la biblioteca.';
    results.append(empty);
    return;
  }
  for (const [index, asset] of quickMatches.entries()) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'quick-result';
    card.dataset.quickAsset = asset.id;
    card.innerHTML = '<span class="mini-sprite">' + spriteMarkup(asset) +
      '</span><span class="quick-result-label"><strong></strong><small></small></span><span class="quick-result-icon">' + iconMarkup('plus') + '</span>';
    card.querySelector('strong').textContent = asset.name;
    card.querySelector('small').textContent = asset.group;
    if (index === 0 && query) card.classList.add('best-match');
    results.append(card);
  }
}

function openQuickAdd() {
  pause();
  $('quick-add-input').value = '';
  renderQuickAdd();
  $('quick-add-dialog').showModal();
  $('quick-add-input').focus();
}

function renderStage(overrides) {
  const transition = !overrides && (playing || previewTransitions) ? transitionAt(project, elapsed) : null;
  if (Boolean(transition) !== stageShowsTransition) {
    stageShowsTransition = Boolean(transition);
    $('stage-composition').style.display = transition ? 'none' : '';
    $('stage-grid').style.display = transition ? 'none' : '';
    if (!transition) $('stage-transition').innerHTML = '';
  }
  if (transition) {
    $('stage-transition').innerHTML = renderProjectFrame(project, elapsed, assets, transition);
    return;
  }
  const scene = overrides ? { ...currentScene(), ...overrides } : currentScene();
  const localTime = clamp(elapsed - sceneStart(activeScene), 0, scene.duration);
  const layers = renderSceneLayers(scene, localTime, assets, playing ? -1 : activeAnimal, grid);
  const filter = renderFilterDefinition(scene.filter ?? defaultFilter);
  if (filter !== stageFilterMarkup) {
    stageFilterMarkup = filter;
    $('stage-filter-definition').innerHTML = filter;
    if (filter) $('stage-composition').setAttribute('filter', 'url(#fauna-scene-filter)');
    else $('stage-composition').removeAttribute('filter');
  }
  if (layers.background !== stageBackgroundMarkup) {
    $('stage-background').innerHTML = layers.background;
    stageBackgroundMarkup = layers.background;
  }
  if (layers.grid !== stageGridMarkup) {
    $('stage-grid').innerHTML = layers.grid;
    stageGridMarkup = layers.grid;
  }
  $('stage-figures').innerHTML = layers.figures;
  $('stage-effects').innerHTML = layers.effects;
}

function renderParticlePanel(scene) {
  const effects = scene.particles ?? [];
  $('particle-count').textContent = effects.length;
  $('add-particle').disabled = effects.length >= maxParticleLayers;
  const list = $('particle-list');
  list.replaceChildren();
  for (const [index, effect] of effects.entries()) {
    const option = effectsByType.get(effect.type);
    const row = document.createElement('div');
    row.className = 'particle-effect';
    row.dataset.particleIndex = index;
    row.style.setProperty('--particle-color', option.color);
    row.innerHTML =
      '<div class="particle-effect-heading"><span class="particle-swatch"></span><select data-particle-type></select>' +
      '<button type="button" class="icon-button" data-remove-particle>' + iconMarkup('trash') + '</button></div>' +
      '<label class="particle-density"><span>Densidad</span><input data-particle-density type="range" min="1" max="100"><output></output></label>';
    const type = row.querySelector('select');
    type.replaceChildren(...particleOptions.map(item => new Option(item.name, item.id)));
    type.value = effect.type;
    type.title = option.description;
    type.setAttribute('aria-label', 'Tipo de partícula ' + (index + 1));
    row.querySelector('button').setAttribute('aria-label', 'Quitar ' + option.name);
    row.querySelector('input').value = effect.density;
    row.querySelector('output').textContent = effect.density + ' %';
    list.append(row);
  }
}

function renderInspector() {
  const scene = currentScene();
  const animal = currentAnimal();
  const environment = environments.get(scene.background);
  $('current-scene').textContent = scene.name;
  $('current-environment').textContent = environment.name;
  $('current-environment').style.setProperty('--environment-color', environment.color);
  $('scene-name').value = scene.name;
  $('scene-duration').value = scene.duration;
  $('scene-background').value = scene.background;
  $('background-swatch').style.background = environment.color;
  $('atmosphere-control').hidden = !environmentHasEffects(scene.background);
  $('scene-atmosphere').checked = scene.atmosphere !== false;
  const strength = scene.lighting ?? defaultBiomeLighting;
  $('scene-lighting').value = strength;
  updateLightingControl(scene.background, strength);
  renderWeatherPanel(scene.weather ?? defaultWeather);
  renderSceneStyle(scene);
  renderParticlePanel(scene);
  $('layer-count').textContent = scene.animals.length + 1;
  const layers = $('layers');
  layers.replaceChildren();

  [...scene.animals].reverse().forEach((item, reverseIndex) => {
    const index = scene.animals.length - 1 - reverseIndex;
    const species = assetMap.get(item.id);
    const row = document.createElement('div');
    row.className = 'layer-row' + (index === activeAnimal ? ' active' : '');
    row.innerHTML = '<button class="text-button select-layer" type="button" data-index="' + index +
      '"><span class="mini-sprite">' + spriteMarkup(species) + '</span><span class="layer-name"></span></button>' +
      '<button type="button" class="icon-button delete-layer" data-index="' + index +
      '" aria-label="Eliminar capa" title="Eliminar capa">' + iconMarkup('trash') + '</button>';
    row.querySelector('.layer-name').textContent = species.name;
    row.querySelector('.select-layer').setAttribute('aria-pressed', index === activeAnimal);
    row.querySelector('.delete-layer').setAttribute('aria-label', 'Eliminar capa de ' + species.name);
    layers.append(row);
  });
  const background = document.createElement('div');
  background.className = 'layer-row';
  background.innerHTML = '<button type="button" class="text-button select-layer" data-index="-1"><span class="mini-landscape">' +
    landscapeMarkup(scene.background) + '</span><span class="layer-name"></span></button>';
  background.querySelector('.layer-name').textContent = 'Fondo · ' + environment.name;
  layers.append(background);

  $('animal-properties').hidden = !animal;
  if (animal) {
    $('animal-animation').value = animal.animation;
    $('animal-x').value = animal.x;
    $('animal-y').value = animal.y;
    $('animal-scale').value = animal.scale;
    $('animal-flip').setAttribute('aria-pressed', animal.flip);
    renderActionControls(animal);
  }
}

function renderWeatherPanel(weather) {
  const startsClear = weather.start === 'clear';
  const changes = weather.start !== weather.end;
  const starting = weatherById.get(weather.start);
  const summary = $('weather-summary');
  summary.textContent = changes ? 'Variable' : starting.name;
  summary.style.setProperty('--weather-color', starting.color);
  summary.title = changes ? starting.name + ' a ' + weatherById.get(weather.end).name : starting.description;
  $('weather-start').value = weather.start;
  $('weather-end').value = weather.end;
  $('weather-intensity').value = weather.intensity;
  $('weather-transition').value = weather.transition;
  $('weather-intensity').disabled = startsClear && !changes;
  $('weather-transition').disabled = !changes;
  $('weather-intensity-value').textContent = weather.intensity + ' %';
  $('weather-transition-value').textContent = weather.transition + ' %';
}

function actionChoices(kind) {
  return assets.filter(asset => assetKind(asset) === kind);
}

function renderSceneStyle(scene) {
  const filter = scene.filter ?? defaultFilter;
  const transition = scene.transition ?? defaultTransition;
  const last = activeScene === project.scenes.length - 1;
  $('filter-summary').textContent = filtersById.get(filter.type).name;
  $('scene-filter').value = filter.type;
  $('filter-strength').value = filter.strength;
  $('filter-strength').disabled = filter.type === 'none';
  $('filter-strength-value').textContent = filter.strength + ' %';
  $('transition-summary').textContent = last ? 'Última escena' : transitionsById.get(transition.type).name;
  $('scene-transition').value = transition.type;
  $('scene-transition').disabled = last;
  $('transition-duration').value = transition.duration;
  $('transition-duration').disabled = last || transition.type === 'cut';
  $('preview-transition').disabled = last || transition.type === 'cut';
}

function updateSceneStyle(field, defaults, patch) {
  const scene = currentScene();
  const previous = scene[field] ?? defaults;
  if (Object.entries(patch).every(([key, value]) => previous[key] === value)) return;
  edit(() => { scene[field] = { ...previous, ...patch }; });
}

function showFilters() {
  pause();
  const scene = currentScene();
  const local = clamp(elapsed - sceneStart(activeScene), 0, scene.duration);
  const active = scene.filter ?? defaultFilter;
  $('filters-gallery').replaceChildren(...filterOptions.map(option => {
    const filter = { type: option.id, strength: active.strength || defaultFilter.strength };
    const card = makeEnvironmentCard({
      ...option,
      image: previewMarkup(renderScene({ ...scene, filter }, local, assets)),
      meta: option.id === active.type ? 'Actual' : '',
    });
    card.setAttribute('aria-pressed', option.id === active.type);
    return card;
  }));
  $('filters-dialog').showModal();
}

function renderActionControls(actor) {
  const type = actor.action?.type ?? 'none';
  const kind = actionsByType.get(type).kind;
  $('animal-action').value = type;
  $('action-asset-field').hidden = !kind;
  if (kind) {
    $('action-asset-label').textContent = { vehicle: 'Vehículo', instrument: 'Instrumento', tool: 'Herramienta' }[kind];
    populateOptions('action-asset', actionChoices(kind));
    $('action-asset').value = actor.action?.asset ?? '';
  }
}

function setAction(actor, type, asset) {
  edit(() => {
    if (type === 'none') delete actor.action;
    else actor.action = { type, asset };
    if (type === 'flap') actor.animation = 'fly';
    if (type === 'ride' && ['idle', 'roll', 'fly'].includes(actor.animation)) {
      actor.animation = aircraft.has(asset) ? 'fly' : 'roll';
    }
  });
}

function changeWeather(key, value) {
  const scene = currentScene();
  const before = scene.weather ?? defaultWeather;
  if (before[key] === value) return;
  const next = { ...before, [key]: value };
  if (key === 'start' && before.start === before.end) next.end = value;
  edit(() => { scene.weather = normalizeWeather(next); });
}

function updateLightingControl(background, strength) {
  const profile = biomeLighting[background];
  $('scene-lighting').style.setProperty('--biome-color', profile.color);
  $('lighting-value').textContent = strength + ' %';
  $('lighting-name').textContent = strength ? profile.name : 'Colores originales';
}

function timeStamp(time) {
  const tenths = Math.floor(time * 10 + 1e-6);
  const minutes = String(Math.floor(tenths / 600)).padStart(2, '0');
  const seconds = String(Math.floor(tenths / 10) % 60).padStart(2, '0');
  return minutes + ':' + seconds + '.' + (tenths % 10);
}

function updateTransport() {
  syncTime();
  $('play').innerHTML = iconMarkup(playing ? 'pause' : 'play');
  $('play').setAttribute('aria-label', playing ? 'Pausar' : 'Reproducir');
  $('play').title = (playing ? 'Pausar' : 'Reproducir') + ' (Espacio)';
  $('loop').setAttribute('aria-pressed', loop);
}

function renderTimeline() {
  const total = durationOf(project);
  $('seek').max = total;
  const ruler = $('ruler');
  ruler.replaceChildren();
  const ticks = Math.max(2, Math.min(6, Math.round(total / 2)));
  for (let index = 0; index <= ticks; index += 1) {
    const tick = document.createElement('span');
    const label = Math.round(total * index / ticks * 10) / 10;
    tick.style.left = (100 * index / ticks) + '%';
    tick.textContent = label + 's';
    if (index === ticks) tick.className = 'end-tick';
    ruler.append(tick);
  }
  const clips = $('clips');
  clips.replaceChildren();
  project.scenes.forEach((scene, index) => {
    const clip = document.createElement('button');
    clip.type = 'button';
    clip.className = 'clip' + (index === activeScene ? ' active' : '');
    clip.dataset.scene = index;
    clip.setAttribute('aria-pressed', index === activeScene);
    clip.title = scene.name + ' · ' + scene.duration + ' s';
    clip.style.flexGrow = scene.duration;
    clip.style.flexBasis = '0';
    clip.style.setProperty('--clip-color', environments.get(scene.background).color);
    clip.innerHTML = '<span class="mini-landscape">' + landscapeMarkup(scene.background) + '</span><span></span>';
    clip.lastElementChild.textContent = scene.name;
    const transitionDuration = index < project.scenes.length - 1 && effectiveTransitionDuration(scene);
    if (transitionDuration) {
      const mark = document.createElement('span');
      mark.className = 'clip-transition';
      mark.setAttribute('aria-hidden', 'true');
      mark.innerHTML = iconMarkup('film');
      clip.title += ' · ' + transitionsById.get(scene.transition.type).name + ' (' + transitionDuration + ' s)';
      clip.append(mark);
    }
    clips.append(clip);
  });
  $('previous').disabled = activeScene === 0;
  $('next').disabled = activeScene >= project.scenes.length - 1;
  $('delete-scene').disabled = project.scenes.length === 1;
  $('add-scene').disabled = project.scenes.length >= 48;
  $('copy-scene').disabled = project.scenes.length >= 48;
  updateTransport();
}

function render() {
  $('project-title').textContent = project.title;
  $('undo').disabled = !history.length;
  $('redo').disabled = !future.length;
  renderStage();
  renderInspector();
  renderTimeline();
}

function selectScene(index) {
  if (index < 0 || index >= project.scenes.length) return;
  pause();
  previewTransitions = false;
  activeScene = index;
  activeAnimal = -1;
  elapsed = sceneStart(index);
  render();
}

function seek(time, keepPlaying = false) {
  previewTransitions = true;
  elapsed = clamp(time, 0, durationOf(project));
  const { index } = sceneAt(project, elapsed);
  if (index !== activeScene) {
    activeScene = index;
    activeAnimal = -1;
    render();
  } else {
    renderStage();
    syncTime();
  }
  if (!keepPlaying && playing) playbackStart = performance.now() - elapsed * 1000;
}

function syncTime() {
  const total = durationOf(project);
  $('seek').value = elapsed;
  $('timecode').innerHTML = timeStamp(elapsed) + ' <span>/ ' + timeStamp(total) + '</span>';
  $('playhead').style.left = (100 * elapsed / total) + '%';
}

function frame(timestamp) {
  let time = (timestamp - playbackStart) / 1000;
  const total = durationOf(project);
  if (time >= total) {
    if (!loop) {
      pause();
      seek(total);
      return;
    }
    time %= total;
    playbackStart = timestamp - time * 1000;
  }
  seek(time, true);
  animationFrame = requestAnimationFrame(frame);
}

function pause() {
  if (!playing) return;
  playing = false;
  cancelAnimationFrame(animationFrame);
  renderStage();
  updateTransport();
}

function togglePlayback() {
  if (playing) { pause(); return; }
  if (elapsed >= durationOf(project)) seek(0);
  playing = true;
  playbackStart = performance.now() - elapsed * 1000;
  updateTransport();
  animationFrame = requestAnimationFrame(frame);
}

function addAsset(id) {
  const scene = currentScene();
  if (scene.animals.length >= 48) { announce('Esta escena ya contiene 48 elementos.'); return false; }
  const asset = assetMap.get(id);
  if (!asset) return false;
  const offset = (scene.animals.length % 5) * 88;
  const kind = assetKind(asset);
  const grounded = stationaryKinds.has(kind) && !movableProps.has(id);
  let placement = propPlacement[id] ?? environments.get(scene.background).placement;
  if (grounded) placement = { y: 470, animation: 'idle' };
  if (asset.drawFlight || aircraft.has(id)) placement = { y: 310, animation: 'fly' };
  else if (kind === 'vehicle') placement = { y: 458, animation: 'roll' };
  edit(() => {
    scene.animals.push({
      id, x: canvasWidth / 2 + (scene.animals.length % 2 ? offset : -offset),
      ...placement, scale: kind === 'flower' ? 1.1 : 1.25, flip: false,
    });
    activeAnimal = scene.animals.length - 1;
  });
  announce('En la escena · ' + asset.name);
  return true;
}

function setBackground(id) {
  if (environments.has(id) && id !== currentScene().background) {
    edit(() => { currentScene().background = id; });
  }
}

function removeAnimal(index) {
  if (!currentScene().animals[index]) return;
  edit(() => {
    currentScene().animals.splice(index, 1);
    if (activeAnimal === index) activeAnimal = -1;
    else if (activeAnimal > index) activeAnimal--;
  });
}

function replaceProject(value) {
  const imported = readProject(value);
  edit(() => {
    project = imported;
    elapsed = 0;
    activeScene = 0;
    activeAnimal = imported.scenes[0].animals.length ? 0 : -1;
  });
  renderLibrary();
}

function populateOptions(id, options) {
  $(id).replaceChildren(...options.map(({ id: value, name }) => new Option(name, value)));
}
populateOptions('scene-background', backgroundOptions);
populateOptions('animal-animation', animationOptions);
populateOptions('animal-action', actionOptions);
populateOptions('weather-start', weatherOptions);
populateOptions('weather-end', weatherOptions);
populateOptions('scene-filter', filterOptions);
populateOptions('scene-transition', transitionOptions);
mountIcons();

$('animal-search').addEventListener('input', renderLibrary);
for (const mode of Object.keys(libraryModes)) {
  $('show-' + mode).addEventListener('click', () => {
    if (mode !== activeLibrary) switchLibrary(mode);
  });
}
$('animal-list').addEventListener('click', event => {
  const id = event.target.closest('[data-species]')?.dataset.species;
  if (id) addAsset(id);
});
$('open-quick-add').addEventListener('click', openQuickAdd);
$('quick-add-input').addEventListener('input', renderQuickAdd);
$('quick-add-results').addEventListener('click', event => {
  const id = event.target.closest('[data-quick-asset]')?.dataset.quickAsset;
  if (id && addAsset(id)) $('quick-add-dialog').close();
});
$('quick-add-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!$('quick-add-submit').disabled && quickMatches[0] && addAsset(quickMatches[0].id)) {
    $('quick-add-dialog').close();
  }
});
$('open-animal').addEventListener('click', () => {
  pause();
  $('animal-form').reset();
  const group = libraryModes[activeLibrary].filters[activeFilter]?.groups[0] ??
    { animals: 'Mamíferos', flowers: 'Flores', characters: 'Personas', world: 'Árboles' }[activeLibrary];
  $('custom-group').value = group;
  setMessage('custom-error', '');
  $('animal-dialog').showModal();
});
$('animal-form').addEventListener('submit', async event => {
  event.preventDefault();
  const submit = event.submitter;
  if (!submit || submit.disabled) return;
  submit.disabled = true;
  try {
    const file = $('custom-file').files?.[0];
    if (!file) throw new Error('Selecciona un archivo SVG.');
    if (file.size > 80_000) throw new Error('El archivo SVG supera 80 KB.');
    const name = $('custom-name').value;
    const group = $('custom-group').value;
    const animal = parseCustomAnimal({ name, group, source: await file.text() });
    if (!$('animal-dialog').open) return;
    if (customCatalog.size >= maxCustomAnimals && !customCatalog.has(animal.id)) {
      throw new Error('La biblioteca admite hasta 24 ilustraciones SVG personalizadas.');
    }
    registerAnimal(animal);
    const kind = assetKind(animal);
    const mode = Object.keys(libraryModes).find(key => libraryModes[key].kinds.includes(kind));
    switchLibrary(mode, animal.name);
    save();
    $('animal-dialog').close();
    announce(animal.name + ' está en tu biblioteca.');
  } catch (error) {
    setMessage('custom-error', error.message, true);
  } finally {
    submit.disabled = false;
  }
});

$('undo').addEventListener('click', () => restore(history, future));
$('redo').addEventListener('click', () => restore(future, history));
$('open-environments').addEventListener('click', () => {
  pause();
  showEnvironmentTab(false);
  $('environments-dialog').showModal();
});
$('show-backgrounds').addEventListener('click', () => showEnvironmentTab(false));
$('show-presets').addEventListener('click', () => showEnvironmentTab(true));
$('background-gallery').addEventListener('click', event => {
  const id = event.target.closest('[data-background]')?.dataset.background;
  if (!id) return;
  setBackground(id);
  $('environments-dialog').close();
});
$('preset-gallery').addEventListener('click', event => {
  const id = event.target.closest('[data-preset]')?.dataset.preset;
  const demo = projectPresets.find(item => item.id === id);
  if (!demo) return;
  replaceProject(demo.project);
  if (demo.project.scenes[0].particles?.length) $('particle-panel').open = true;
  $('environments-dialog').close();
  announce('Demostración abierta.');
});
$('toggle-grid').addEventListener('click', () => {
  grid = !grid;
  $('toggle-grid').setAttribute('aria-pressed', grid);
  renderStage();
});
$('zoom').addEventListener('change', event => {
  $('frame').style.setProperty('--zoom', event.target.value);
  $('stage').classList.toggle('zoomed', Number(event.target.value) > 1);
});
$('fullscreen').addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await $('stage').requestFullscreen();
  } catch { announce('Este navegador no pudo abrir la vista a pantalla completa.'); }
});
$('previous').addEventListener('click', () => selectScene(activeScene - 1));
$('next').addEventListener('click', () => selectScene(activeScene + 1));
$('play').addEventListener('click', togglePlayback);
$('loop').addEventListener('click', () => {
  loop = !loop;
  $('loop').setAttribute('aria-pressed', loop);
});
$('seek').addEventListener('input', event => {
  pause();
  seek(Number(event.target.value));
});
$('clips').addEventListener('click', event => {
  const clip = event.target.closest('[data-scene]');
  if (clip) selectScene(Number(clip.dataset.scene));
});

$('add-scene').addEventListener('click', () => {
  if (project.scenes.length >= 48) return;
  edit(() => {
    const newScene = { name: 'Escena ' + (project.scenes.length + 1), duration: 4, background: currentScene().background, animals: [] };
    project.scenes.push(newScene);
    activeScene = project.scenes.length - 1;
    elapsed = sceneStart(activeScene);
    activeAnimal = -1;
  });
});
$('copy-scene').addEventListener('click', () => {
  if (project.scenes.length >= 48) return;
  edit(() => {
    const copied = structuredClone(currentScene());
    copied.name = copied.name.slice(0, 92) + ' (copia)';
    project.scenes.splice(activeScene + 1, 0, copied);
    activeScene += 1;
    elapsed = sceneStart(activeScene);
  });
});
$('delete-scene').addEventListener('click', () => {
  if (project.scenes.length < 2) return;
  edit(() => {
    project.scenes.splice(activeScene, 1);
    activeScene = Math.min(activeScene, project.scenes.length - 1);
    activeAnimal = -1;
    elapsed = sceneStart(activeScene);
  });
});

$('scene-name').addEventListener('change', event => {
  const value = event.target.value.trim().slice(0, 100);
  if (!value || value === currentScene().name) { event.target.value = currentScene().name; return; }
  edit(() => { currentScene().name = value; });
});
$('scene-background').addEventListener('change', event => {
  setBackground(event.target.value);
});
$('scene-atmosphere').addEventListener('change', event => {
  const enabled = event.target.checked;
  edit(() => { currentScene().atmosphere = enabled; });
});
$('scene-lighting').addEventListener('input', event => {
  const strength = event.target.valueAsNumber;
  pause();
  updateLightingControl(currentScene().background, strength);
  renderStage({ lighting: strength });
});
$('scene-filter').addEventListener('change', event => {
  const type = event.target.value;
  const current = currentScene().filter ?? defaultFilter;
  const strength = type !== 'none' && current.strength === 0 ? defaultFilter.strength : current.strength;
  updateSceneStyle('filter', defaultFilter, { type, strength });
});
$('filter-strength').addEventListener('input', event => {
  const strength = event.target.valueAsNumber;
  pause();
  $('filter-strength-value').textContent = strength + ' %';
  renderStage({ filter: { type: $('scene-filter').value, strength } });
});
$('filter-strength').addEventListener('change', event => updateSceneStyle('filter', defaultFilter, { strength: event.target.valueAsNumber }));
$('open-filters').addEventListener('click', showFilters);
$('filters-gallery').addEventListener('click', event => {
  const type = event.target.closest('[data-background]')?.dataset.background;
  if (!filtersById.has(type)) return;
  const strength = currentScene().filter?.strength || defaultFilter.strength;
  updateSceneStyle('filter', defaultFilter, { type, strength });
  $('filters-dialog').close();
});
$('scene-transition').addEventListener('change', event => updateSceneStyle('transition', defaultTransition, { type: event.target.value }));
$('transition-duration').addEventListener('change', event => {
  const value = event.target.valueAsNumber;
  if (!Number.isFinite(value)) { event.target.value = (currentScene().transition ?? defaultTransition).duration; return; }
  const duration = clamp(value, .25, 3);
  event.target.value = duration;
  updateSceneStyle('transition', defaultTransition, { duration });
});
$('preview-transition').addEventListener('click', () => {
  const duration = effectiveTransitionDuration(currentScene());
  if (!duration || activeScene >= project.scenes.length - 1) return;
  pause();
  seek(sceneStart(activeScene) + Math.max(0, currentScene().duration - duration - .12));
  togglePlayback();
});
$('scene-lighting').addEventListener('change', event => {
  const strength = event.target.valueAsNumber;
  if (strength !== (currentScene().lighting ?? defaultBiomeLighting)) {
    edit(() => { currentScene().lighting = strength; });
  }
});
for (const property of ['start', 'end']) {
  $('weather-' + property).addEventListener('change', event => changeWeather(property, event.target.value));
}
for (const property of ['intensity', 'transition']) {
  const input = $('weather-' + property);
  input.addEventListener('input', event => {
    $('weather-' + property + '-value').textContent = event.target.value + ' %';
  });
  input.addEventListener('change', event => changeWeather(property, event.target.valueAsNumber));
}
$('add-particle').addEventListener('click', () => {
  const scene = currentScene();
  const layers = scene.particles ?? [];
  if (layers.length >= maxParticleLayers) return;
  const recommended = environmentParticles[scene.background];
  const type = layers.some(layer => layer.type === recommended)
    ? particleOptions.find(option => layers.every(layer => layer.type !== option.id)).id
    : recommended;
  edit(() => { scene.particles = [...layers, { type, density: 42 }]; });
});
$('particle-list').addEventListener('input', event => {
  if (!event.target.matches('[data-particle-density]')) return;
  event.target.closest('.particle-effect').querySelector('output').textContent = event.target.value + ' %';
});
$('particle-list').addEventListener('change', event => {
  const row = event.target.closest('[data-particle-index]');
  const index = Number(row?.dataset.particleIndex);
  const effect = currentScene().particles?.[index];
  if (!effect) return;
  const changesType = event.target.matches('[data-particle-type]');
  const property = changesType ? 'type' : 'density';
  const value = changesType ? event.target.value : event.target.valueAsNumber;
  if (changesType ? !effectsByType.has(value) : !Number.isInteger(value) || value < 1 || value > 100) return;
  if (value !== effect[property]) {
    edit(() => { effect[property] = value; });
    $('particle-list').children[index]?.querySelector(changesType ? 'select' : 'input')?.focus();
  }
});
$('particle-list').addEventListener('click', event => {
  const button = event.target.closest('[data-remove-particle]');
  if (!button) return;
  const index = Number(button.closest('[data-particle-index]').dataset.particleIndex);
  edit(() => { currentScene().particles.splice(index, 1); });
  $('add-particle').focus();
});

function numericInput(id, currentValue, update) {
  $(id).addEventListener('change', event => {
    const input = event.target;
    const oldValue = currentValue();
    if (oldValue === undefined) return;
    const number = input.valueAsNumber;
    if (!Number.isFinite(number)) { input.value = oldValue; return; }
    const value = clamp(number, Number(input.min), Number(input.max));
    input.value = value;
    if (value !== oldValue) edit(() => update(value));
  });
}
numericInput('scene-duration', () => currentScene().duration, value => {
  currentScene().duration = value;
  elapsed = Math.min(elapsed, sceneStart(activeScene) + value - .001);
});
['x', 'y', 'scale'].forEach(property => numericInput('animal-' + property, () => currentAnimal()?.[property], value => {
  currentAnimal()[property] = value;
}));
$('layers').addEventListener('click', event => {
  const button = event.target.closest('[data-index]');
  if (!button) return;
  const index = Number(button.dataset.index);
  if (button.classList.contains('delete-layer')) { removeAnimal(index); return; }
  pause();
  activeAnimal = index;
  renderStage();
  renderInspector();
  $('layers').querySelector('.select-layer[data-index="' + index + '"]')?.focus();
});
$('animal-animation').addEventListener('change', event => {
  if (currentAnimal() && event.target.value !== currentAnimal().animation) {
    const value = event.target.value;
    edit(() => { currentAnimal().animation = value; });
  }
});
$('animal-action').addEventListener('change', event => {
  const actor = currentAnimal();
  const type = event.target.value;
  const option = actionsByType.get(type);
  if (!actor || !option) return;
  const asset = option.kind ? (preferredActionAssets[type] ?? actionChoices(option.kind)[0]?.id) : null;
  if (!option.kind || asset) setAction(actor, type, asset);
});
$('action-asset').addEventListener('change', event => {
  const actor = currentAnimal();
  if (actor?.action && actor.action.asset !== event.target.value) {
    setAction(actor, actor.action.type, event.target.value);
  }
});
$('animal-flip').addEventListener('click', () => {
  if (currentAnimal()) edit(() => { currentAnimal().flip = !currentAnimal().flip; });
});

const stageSvg = $('stage-svg');
function canvasPoint(event) {
  const bounds = stageSvg.getBoundingClientRect();
  return {
    x: (event.clientX - bounds.left) * canvasWidth / bounds.width,
    y: (event.clientY - bounds.top) * canvasHeight / bounds.height,
  };
}
stageSvg.addEventListener('pointerdown', event => {
  if (event.button !== 0 || drag) return;
  if (stageShowsTransition) {
    pause();
    previewTransitions = false;
    renderStage();
    return;
  }
  const sprite = event.target.closest('[data-animal-index]');
  const index = sprite ? Number(sprite.dataset.animalIndex) : -1;
  const animal = currentScene().animals[index];
  pause();
  activeAnimal = animal ? index : -1;
  if (animal) {
    drag = { pointerId: event.pointerId, origin: canvasPoint(event), x: animal.x, y: animal.y, before: snapshot(), changed: false };
    stageSvg.setPointerCapture(event.pointerId);
    stageSvg.classList.add('dragging');
    event.preventDefault();
  }
  renderStage();
  renderInspector();
});
stageSvg.addEventListener('pointermove', event => {
  if (!drag || drag.pointerId !== event.pointerId) return;
  const point = canvasPoint(event);
  const animal = currentAnimal();
  const x = Math.round(clamp(drag.x + point.x - drag.origin.x, 0, canvasWidth));
  const y = Math.round(clamp(drag.y + point.y - drag.origin.y, 0, canvasHeight));
  if (animal.x === x && animal.y === y) return;
  drag.changed = true;
  animal.x = x;
  animal.y = y;
  $('animal-x').value = x;
  $('animal-y').value = y;
  renderStage();
});
function finishDrag(event) {
  if (!drag || drag.pointerId !== event.pointerId) return;
  const { before, x, y, changed } = drag;
  drag = null;
  stageSvg.classList.remove('dragging');
  if (event.type === 'pointercancel') {
    Object.assign(currentAnimal(), { x, y });
  } else if (changed && (x !== currentAnimal().x || y !== currentAnimal().y)) {
    remember(before);
    save();
  }
  render();
}
stageSvg.addEventListener('pointerup', finishDrag);
stageSvg.addEventListener('pointercancel', finishDrag);

$('rename-project').addEventListener('click', () => {
  pause();
  $('name-input').value = project.title;
  $('rename-dialog').showModal();
  $('name-input').select();
});
$('rename-form').addEventListener('submit', event => {
  event.preventDefault();
  const title = $('name-input').value.trim().slice(0, 100);
  if (!title) { $('name-input').focus(); return; }
  if (project.title !== title) edit(() => { project.title = title; });
  $('rename-dialog').close();
});

$('open-json').addEventListener('click', () => {
  pause();
  $('json-input').value = JSON.stringify(projectDocument(), null, 2);
  setMessage('json-error', '');
  $('json-dialog').showModal();
});
$('json-file').addEventListener('change', async event => {
  const file = event.target.files?.[0];
  event.target.value = '';
  if (!file) return;
  try {
    if (file.size > 4_000_000) throw new Error('El archivo JSON supera 4 MB.');
    $('json-input').value = await file.text();
    setMessage('json-error', '');
  } catch (error) { setMessage('json-error', error.message, true); }
});
$('apply-json').addEventListener('click', () => {
  try {
    replaceProject(JSON.parse($('json-input').value));
    $('json-dialog').close();
    announce('Guion aplicado al proyecto.');
  } catch (error) {
    setMessage('json-error', error instanceof SyntaxError ? 'Revisa la sintaxis del guion JSON.' : error.message, true);
  }
});

$('open-generate').addEventListener('click', async () => {
  pause();
  setMessage('generate-error', '');
  $('generate-dialog').showModal();
  if (location.protocol === 'file:') {
    $('generate-form').hidden = true;
    $('generate-offline-help').hidden = false;
    return;
  }
  $('generate-input').focus();
  try {
    const response = await fetch('/api/status', { cache: 'no-store' });
    if (!response.ok) return;
    apiConfigured = (await response.json()).configured === true;
    $('api-key-settings').hidden = apiConfigured;
  } catch { /* The generation endpoint reports any connection errors. */ }
});
$('generate-form').addEventListener('submit', async event => {
  event.preventDefault();
  if (generation) return;
  const script = $('generate-input').value.trim();
  const apiKey = $('api-key').value.trim();
  if (!script) { setMessage('generate-error', 'Escribe una idea o pega un guion.', true); return; }
  if (!apiKey && !apiConfigured) { setMessage('generate-error', 'Introduce tu clave API de OpenAI.', true); return; }
  const request = new AbortController();
  generation = request;
  $('generate-submit').disabled = true;
  $('api-key').value = '';
  setMessage('generate-error', 'Generando escenas…');
  const customAnimals = [...customCatalog.values()].map(asset => ({
    id: asset.id, name: asset.name, kind: assetKind(asset),
  }));
  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ script, apiKey, customAnimals }),
      signal: request.signal,
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || !result) throw new Error(result?.error ?? 'El servicio de generación no está disponible.');
    if (request.signal.aborted) return;
    replaceProject(result.project);
    generation = null;
    $('generate-dialog').close();
    announce('Animación generada. Puedes editar sus escenas.');
  } catch (error) {
    if (!request.signal.aborted) setMessage('generate-error', error.message, true);
  } finally {
    if (generation === request || generation === null) {
      generation = null;
      $('generate-submit').disabled = false;
    }
  }
});
$('generate-dialog').addEventListener('close', () => {
  generation?.abort();
  generation = null;
  $('api-key').value = '';
  $('generate-submit').disabled = false;
});

$('open-export').addEventListener('click', () => {
  pause();
  setMessage('export-status', '');
  $('export-dialog').showModal();
});
$('export-dialog').addEventListener('close', () => {
  recording?.abort();
});
$('export-dialog').addEventListener('click', async event => {
  const type = event.target.closest('[data-export]')?.dataset.export;
  if (!type || recording) return;
  try {
    if (type === 'json') {
      downloadJSON(projectDocument());
    } else if (type === 'svg') {
      downloadProjectSVG(project, elapsed, assets);
    } else {
      recording = new AbortController();
      $('export-dialog').querySelectorAll('[data-export]').forEach(button => { button.disabled = true; });
      await downloadVideo(project, assets, {
        signal: recording.signal,
        onProgress: ratio => setMessage('export-status', 'Exportando vídeo… ' + Math.round(100 * ratio) + ' %'),
      });
    }
    setMessage('export-status', 'Descarga lista.');
  } catch (error) {
    if (error.name !== 'AbortError') setMessage('export-status', error.message, true);
  } finally {
    recording = null;
    $('export-dialog').querySelectorAll('[data-export]').forEach(button => { button.disabled = false; });
  }
});

document.addEventListener('keydown', event => {
  if (event.defaultPrevented || document.querySelector('dialog[open]') ||
    event.target.closest?.('input, select, textarea, [contenteditable]')) return;
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
    event.preventDefault();
    if (event.shiftKey) restore(future, history);
    else restore(history, future);
    return;
  }
  if (event.key.toLowerCase() === 'n' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    openQuickAdd();
    return;
  }
  if (event.code === 'Space' && !event.target.closest?.('button')) {
    event.preventDefault();
    togglePlayback();
  }
  if (event.key === 'Delete' && activeAnimal !== -1) {
    event.preventDefault();
    removeAnimal(activeAnimal);
  }
  if (event.key === 'Escape' && activeAnimal !== -1) {
    activeAnimal = -1;
    render();
  }
});

switchLibrary('animals');
render();
