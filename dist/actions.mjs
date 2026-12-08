export const actionOptions = [
  { id: 'none', name: 'Sin acción', kind: null },
  { id: 'hold', name: 'Sostener', kind: 'tool' },
  { id: 'swing', name: 'Golpear', kind: 'tool' },
  { id: 'dig', name: 'Cavar', kind: 'tool' },
  { id: 'water', name: 'Regar', kind: 'tool' },
  { id: 'ride', name: 'Conducir', kind: 'vehicle' },
  { id: 'flap', name: 'Aletear', kind: null },
  { id: 'music', name: 'Tocar instrumento', kind: 'instrument' },
];

const actionById = new Map(actionOptions.map(option => [option.id, option]));
const groupByKind = { tool: 'Herramientas', vehicle: 'Vehículos', instrument: 'Instrumentos' };

function normalizedLabel(value) {
  return value.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

function assetById(id, catalog) {
  return catalog instanceof Map ? catalog.get(id) : catalog?.find(asset => asset.id === id);
}

function compatibleAsset(id, group, catalog) {
  const exact = assetById(id, catalog);
  if (exact?.group === group) return exact;
  const key = normalizedLabel(id);
  const assets = catalog instanceof Map ? catalog.values() : catalog ?? [];
  for (const asset of assets) {
    if (asset.group !== group) continue;
    const labels = [asset.id, asset.name, ...(asset.aliases ?? [])];
    if (labels.some(label => typeof label === 'string' && normalizedLabel(label) === key)) return asset;
  }
  return undefined;
}

export function normalizeAction(value, catalog) {
  if (value == null) return undefined;
  if (typeof value !== 'object' || Array.isArray(value) || typeof value.type !== 'string') {
    throw new Error('La acción debe incluir un campo «type» con su tipo.');
  }

  const key = normalizedLabel(value.type);
  const action = actionById.get(key) ?? actionOptions.find(option => normalizedLabel(option.name) === key);
  if (!action) throw new Error(`La acción «${value.type}» no está disponible.`);
  if (!action.kind) return { type: action.id, asset: null };

  const group = groupByKind[action.kind];
  if (typeof value.asset !== 'string' || !value.asset.trim()) {
    throw new Error(`«${action.name}» requiere un recurso de la categoría ${group}.`);
  }
  const asset = compatibleAsset(value.asset, group, catalog);
  if (!asset) throw new Error(`«${value.asset}» no es un recurso de la categoría ${group}.`);
  return { type: action.id, asset: asset.id };
}

const characterGrips = {
  'person-explorer': { x: 138, y: 93 },
  'person-diver': { x: 138, y: 115 },
  'person-astronaut': { x: 148, y: 119 },
  'alien-green': { x: 153, y: 107 },
  'alien-robot': { x: 146, y: 114 },
  'alien-jelly': { x: 163, y: 109 },
  lion: { x: 167, y: 87 },
  elephant: { x: 185, y: 120 },
  giraffe: { x: 164, y: 47 },
};

const toolGrip = { x: 100, y: 111 };
const toolTip = { x: 155, y: 49 };
const floorPivot = { x: 100, y: 148 };
const swingContact = { angle: 30, lean: 8 };
const diggingContact = { angle: 67, lean: 15 };
const radiansPerDegree = Math.PI / 180;
const tau = Math.PI * 2;

function point(value, fallback) {
  if (Array.isArray(value) && Number.isFinite(value[0]) && Number.isFinite(value[1])) {
    return { x: value[0], y: value[1] };
  }
  return Number.isFinite(value?.x) && Number.isFinite(value?.y) ? value : fallback;
}

function characterGrip(actor) {
  const fallback = actor.group === 'Personas' ? { x: 137, y: 110 } : { x: 155, y: 94 };
  return point(actor.grip, characterGrips[actor.id] ?? fallback);
}

function positiveScale(value, fallback) {
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function cycle(time, seconds) {
  const progress = time / seconds;
  return progress - Math.floor(progress);
}

function ease(progress) {
  return progress * progress * (3 - 2 * progress);
}

function strokeProgress(progress, contact) {
  return progress < contact ? ease(progress / contact) : 1 - ease((progress - contact) / (1 - contact));
}

function n(value) {
  return Math.round(value * 100) / 100;
}

function rotatePoint(value, angle, origin) {
  const angleInRadians = angle * radiansPerDegree;
  const cosine = Math.cos(angleInRadians);
  const sine = Math.sin(angleInRadians);
  const x = value.x - origin.x;
  const y = value.y - origin.y;
  return { x: origin.x + x * cosine - y * sine, y: origin.y + x * sine + y * cosine };
}

function toolPose(type, time, tipAngle) {
  if (type === 'swing') {
    const progress = cycle(time, 1.18);
    const reach = strokeProgress(progress, 0.42);
    return { angle: -122 + reach * 152, lean: -5 + reach * 13, impact: swingContact, effectTime: (progress - 0.38) / 0.24 };
  }
  if (type === 'dig') {
    const progress = cycle(time, 1.46);
    const reach = strokeProgress(progress, 0.52);
    return { angle: 13 + reach * 54, lean: 2 + reach * 13, impact: diggingContact, effectTime: (progress - 0.46) / 0.37 };
  }
  if (type === 'water') {
    const tilt = 0.5 + Math.sin(time * 2.7) * 0.5;
    return { angle: 9 + tilt * 13, lean: 3 + tilt * 3, effectTime: time };
  }
  return { angle: tipAngle + Math.sin(time * 3.8) * 4, lean: 0, effectTime: 0 };
}

function strikeEffect(tip, progress) {
  if (progress < 0 || progress > 1) return '';
  const fade = (1 - progress) * Math.min(progress * 7, 1);
  const spread = 0.68 + progress * 0.54;
  return `<g transform="translate(${n(tip.x)} ${n(tip.y)}) scale(${n(spread)})" opacity="${n(fade)}">
    <path d="M4-7l11-8M9 0h12M4 7l8 9M-3 8l-3 8M-5-5l-8-6" fill="none" stroke="#FFE5A0" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="16" cy="-8" r="1.4" fill="#F8B66D"/><circle cx="15" cy="7" r="1.7" fill="#FFF2C4"/>
  </g>`;
}

function diggingEffect(tip, progress) {
  if (progress < 0 || progress > 1) return '';
  const fade = (1 - progress) * Math.min(progress * 8, 1);
  const dust = [
    { x: 31, height: 18, size: 3.6, color: '#A26645' },
    { x: 17, height: 28, size: 2.2, color: '#E4B26F' },
    { x: 8, height: 22, size: 3.5, color: '#825940' },
    { x: -18, height: 18, size: 2.5, color: '#B67D52' },
    { x: -32, height: 10, size: 3.1, color: '#CE9B61' },
  ];
  const pieces = dust.map(({ x, height, size, color }) => {
    const rise = Math.sin(progress * Math.PI) * height;
    return `<circle cx="${n(x * progress)}" cy="${n(-rise)}" r="${size}" fill="${color}"/>`;
  }).join('');
  return `<g transform="translate(${n(tip.x)} ${n(tip.y)})" opacity="${n(fade)}">
    <path d="M-22 2q23-8 43-1" fill="none" stroke="#DCAC77" stroke-width="2.8" stroke-linecap="round"/>${pieces}
  </g>`;
}

function wateringEffect(tip, time) {
  const drops = Array.from({ length: 11 }, (_, index) => {
    const life = cycle(time + index * 0.067, 0.74);
    const x = life * (27 + index % 3 * 5);
    const y = life * (8 + index % 4 * 3) + life * life * 34;
    const fade = 0.28 + (1 - life) * 0.54;
    return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="1.15" ry="${index % 3 === 0 ? 2.6 : 1.65}" transform="rotate(-24 ${n(x)} ${n(y)})" fill="${index % 2 === 0 ? '#ABEBE7' : '#62BDCE'}" opacity="${n(fade)}"/>`;
  }).join('');
  return `<g transform="translate(${n(tip.x)} ${n(tip.y)})"><path d="M1 1q12 6 17 19" stroke="#AAE7E5" stroke-width="1.5" opacity=".55" fill="none" stroke-linecap="round"/>${drops}</g>`;
}

const toolEffects = { swing: strikeEffect, dig: diggingEffect, water: wateringEffect };

function useTool(actor, sprite, asset, type, time) {
  const hand = characterGrip(actor);
  const grip = point(asset.grip, toolGrip);
  const tip = point(asset.tip, toolTip);
  const dx = tip.x - grip.x;
  const dy = tip.y - grip.y;
  const canonicalAngle = Math.atan2(dy, dx) / radiansPerDegree;
  const scale = positiveScale(asset.grip?.scale ?? asset.heldScale, 0.55);
  const pose = toolPose(type, time, canonicalAngle);
  const turn = pose.angle - canonicalAngle;
  const effectPose = pose.impact ?? pose;
  const tipOffset = rotatePoint({ x: hand.x + dx * scale, y: hand.y + dy * scale }, effectPose.angle - canonicalAngle, hand);
  const effectOrigin = rotatePoint(tipOffset, effectPose.lean, floorPivot);
  const effect = toolEffects[type]?.(effectOrigin, pose.effectTime) ?? '';
  return `<g transform="rotate(${n(pose.lean)} ${floorPivot.x} ${floorPivot.y})">
    ${sprite}<g transform="translate(${hand.x} ${hand.y}) rotate(${n(turn)}) scale(${scale}) translate(${-grip.x} ${-grip.y})">${asset.svg}</g>
  </g>${effect}`;
}

const musicNotes = [
  '<path d="M0 5V-7q6 1 7 6-3-2-6-2v8" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" fill="none"/><ellipse cx="-2" cy="5" rx="3.2" ry="2.1" transform="rotate(-18 -2 5)" fill="currentColor"/>',
  '<path d="M0 6V-6l9-2V4m-9-9 9-2" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" fill="none"/><ellipse cx="-2" cy="6" rx="3" ry="1.8" transform="rotate(-15 -2 6)" fill="currentColor"/><ellipse cx="7" cy="4" rx="3" ry="1.8" transform="rotate(-15 7 4)" fill="currentColor"/>',
];

const noteColors = ['#E2A45F', '#F1C873', '#819D8F', '#C5899D'];

function drawMusicNotes(origin, time) {
  const notes = Array.from({ length: 5 }, (_, index) => {
    const life = cycle(time + index * 0.34, 1.72);
    const x = origin.x + life * 26 + Math.sin(life * Math.PI * 1.4 + index) * 5 * life;
    const y = origin.y - 7 - life * (42 + (index % 3) * 8);
    const scale = 0.74 + life * 0.36;
    const fade = Math.sin(life * Math.PI) * 0.92;
    return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(Math.sin(life * tau + index) * 14)}) scale(${n(scale)})" color="${noteColors[index % noteColors.length]}" opacity="${n(fade)}">${musicNotes[index % musicNotes.length]}</g>`;
  }).join('');
  return `<g aria-hidden="true" pointer-events="none">${notes}</g>`;
}

function playingPoint(actor, pose) {
  if (pose !== 'wind') return characterGrip(actor);
  const fallback = actor.group === 'Personas' || actor.group === 'Extraterrestres' ? { x: 125, y: 66 } : { x: 167, y: 82 };
  return point(actor.mouth, fallback);
}

function playMusic(actor, sprite, asset, time) {
  const pose = asset.playPose;
  const beat = time * tau * 1.7;
  const lean = Math.sin(beat) * 2.2;
  const grip = point(asset.grip, { x: 94, y: 87 });
  const tip = point(asset.tip, { x: 155, y: 55 });
  const hand = playingPoint(actor, pose);
  const scale = positiveScale(asset.playedScale ?? asset.grip?.scale ?? asset.heldScale, pose === 'ground' ? 0.79 : 0.58);
  const player = `<g transform="rotate(${n(lean)} ${floorPivot.x} ${floorPivot.y})">${sprite}</g>`;

  if (pose === 'ground') {
    const origin = { x: hand.x + 4 - grip.x * scale, y: floorPivot.y * (1 - scale) };
    const instrument = `<g transform="translate(${n(origin.x)} ${n(origin.y)}) scale(${scale})">${asset.svg}</g>`;
    return `${player}${instrument}${drawMusicNotes({ x: origin.x + tip.x * scale, y: origin.y + tip.y * scale }, time)}`;
  }

  const turn = Math.sin(beat * (pose === 'shake' ? 2 : 1)) * (pose === 'shake' ? 22 : 4.2);
  const width = pose === 'keys' ? scale * (1 + Math.sin(beat) * 0.11) : scale;
  const instrument = `<g transform="translate(${hand.x} ${hand.y}) rotate(${n(turn)}) scale(${n(width)} ${scale}) translate(${-grip.x} ${-grip.y})">${asset.svg}</g>`;
  const sound = rotatePoint({ x: hand.x + (tip.x - grip.x) * width, y: hand.y + (tip.y - grip.y) * scale }, turn, hand);
  const origin = rotatePoint(sound, lean, floorPivot);
  return `<g transform="rotate(${n(lean)} ${floorPivot.x} ${floorPivot.y})">${sprite}${instrument}</g>${drawMusicNotes(origin, time)}`;
}

function cropMarkup(markup, bounds, instance, purpose) {
  if (!Array.isArray(bounds) || bounds.length !== 4 || !bounds.every(Number.isFinite)) return markup;
  const [x, y, width, height] = bounds;
  if (width <= 0 || height <= 0) return markup;
  const clipId = `fauna-ride-${instance}-${purpose}-${bounds.join('-')}`;
  return `<defs><clipPath id="${clipId}"><rect x="${x}" y="${y}" width="${width}" height="${height}"/></clipPath></defs><g clip-path="url(#${clipId})">${markup}</g>`;
}

function rideVehicle(actor, sprite, asset, time, instance) {
  const seat = point(asset.seat, { x: 108, y: 100 });
  const scale = positiveScale(asset.seat?.scale ?? asset.riderScale, 0.52);
  const seatAnchor = asset.riderWindow ? { x: 104, y: 49 } : { x: 101, y: 115 };
  const rider = point(actor.rideAnchor, seatAnchor);
  const riderMarkup = `<g transform="translate(${seat.x} ${seat.y}) scale(${scale}) translate(${-rider.x} ${-rider.y})">${sprite}</g>`;
  const frontY = asset.riderForegroundY;
  const foreground = Number.isFinite(frontY) ? cropMarkup(asset.svg, [0, frontY, 200, 160 - frontY], instance, 'foreground') : '';
  const visibleRider = cropMarkup(riderMarkup, asset.riderWindow, instance, 'rider');
  const progress = time * 3.9;
  const angle = (Math.sin(progress) - Math.sin(progress * 2) * 0.21) * 1.9;
  const lift = Math.sin(progress * 2) * 1.2;
  return `<g transform="translate(0 ${n(lift)}) rotate(${n(angle)} ${floorPivot.x} ${floorPivot.y})">
    ${asset.svg}${visibleRider}${foreground}${asset.seat?.foreground ?? ''}
  </g>`;
}

export function composeAction(actor, action, catalog, time, { flying = false, instance = 0 } = {}) {
  const t = Number.isFinite(time) ? time : 0;
  const type = action?.type ?? 'none';
  const useFlight = flying || type === 'flap';
  const articulated = useFlight && typeof actor.drawFlight === 'function';
  const sprite = articulated ? actor.drawFlight(t) : actor.svg;

  if (type === 'flap' && !articulated) {
    const beat = cycle(t, 0.43) * tau;
    return `<g transform="translate(0 ${n(Math.sin(beat) * 4 - 4)}) rotate(${n(Math.cos(beat) * 6)} 100 80)">${sprite}</g>`;
  }
  const option = actionById.get(type);
  if (!option?.kind) return sprite;
  const asset = assetById(action.asset, catalog);
  if (asset?.group !== groupByKind[option.kind]) return sprite;
  if (type === 'ride') {
    const index = Number.isSafeInteger(instance) && instance >= 0 ? instance : 0;
    return rideVehicle(actor, sprite, asset, t, index);
  }
  if (type === 'music') return playMusic(actor, sprite, asset, t);
  return useTool(actor, sprite, asset, type, t);
}
