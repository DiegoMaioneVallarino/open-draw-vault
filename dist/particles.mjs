export const particleOptions = [
  { id: 'petals', name: 'Pétalos', color: '#f29abc', description: 'Pétalos que caen y giran con el viento.' },
  { id: 'pollen', name: 'Polen', color: '#e5c56a', description: 'Motas doradas suspendidas en el aire.' },
  { id: 'bubbles', name: 'Burbujas', color: '#86e6f2', description: 'Burbujas translúcidas que suben.' },
  { id: 'fireflies', name: 'Luciérnagas', color: '#c9ec7f', description: 'Puntos de luz que parpadean al volar.' },
  { id: 'stardust', name: 'Polvo estelar', color: '#c6b2f7', description: 'Destellos fríos que cruzan la escena.' },
  { id: 'snow', name: 'Nieve', color: '#cdebf4', description: 'Copos que caen con una deriva suave.' },
  { id: 'embers', name: 'Brasas', color: '#ff9a69', description: 'Chispas cálidas que ascienden y se apagan.' },
  { id: 'rain', name: 'Gotas de lluvia', color: '#9fd1ff', description: 'Gotas diagonales que atraviesan la escena.' },
  { id: 'leaves', name: 'Hojas', color: '#a4c674', description: 'Hojas verdes y ocres que giran al caer.' },
  { id: 'dust', name: 'Polvo', color: '#d9b280', description: 'Puntos de tierra que se arremolinan cerca del suelo.' },
  { id: 'splash', name: 'Salpicaduras', color: '#a5e4ee', description: 'Pequeños chorros de agua que brotan del suelo.' },
  { id: 'smoke', name: 'Humo', color: '#b1adc2', description: 'Bocanadas de humo que se expanden al subir.' },
  { id: 'confetti', name: 'Confeti', color: '#fa9bd7', description: 'Tiras de papel de colores que caen y voltean.' },
  { id: 'sparkles', name: 'Destellos', color: '#fff0ac', description: 'Brillos dorados y rosados que aparecen y se desvanecen.' },
];

export const maxParticleLayers = 8;
const allowedTypes = new Set(particleOptions.map(({ id }) => id));

export function normalizeParticles(value) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > maxParticleLayers) {
    throw new Error(`Cada escena puede incluir hasta ${maxParticleLayers} capas de partículas.`);
  }
  return Array.from(value, (layer, position) => {
    const label = `La capa de partículas ${position + 1}`;
    if (!layer || typeof layer !== 'object' || Array.isArray(layer)) {
      throw new Error(`${label} debe ser un objeto con tipo y densidad.`);
    }
    if (!allowedTypes.has(layer.type)) {
      throw new Error(`${label} contiene un tipo de partículas desconocido.`);
    }
    if (!Number.isInteger(layer.density) || layer.density < 1 || layer.density > 100) {
      throw new Error(`${label} debe tener una densidad entera de 1 a 100.`);
    }
    return { type: layer.type, density: layer.density };
  });
}

const width = 960;
const height = 540;
const tau = Math.PI * 2;
const wrap = (value, span) => (value % span + span) % span;
const rounded = value => Number(value.toFixed(2));

function generator(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

function makeField(seed, count) {
  const random = generator(seed);
  return Array.from({ length: count }, () => ({
    x: random() * width,
    y: random() * height,
    depth: random(),
    phase: random() * tau,
    tone: random(),
  }));
}

function position(particle, time, horizontal, vertical, sway) {
  const { x, y, depth, phase } = particle;
  const speed = .45 + depth * .82;
  return [
    rounded(wrap(x + time * horizontal * speed + sway * Math.sin(time * (.53 + .56 * depth) + phase), width + 32) - 16),
    rounded(wrap(y + time * vertical * speed, height + 32) - 16),
  ];
}

function pick(palette, tone) {
  return palette[Math.floor(tone * palette.length)];
}

function petal(particle, time) {
  const [x, y] = position(particle, time, 17, 36, 22);
  const { depth, phase, tone } = particle;
  const scale = rounded((.51 + depth * .85) * (.73 + .27 * Math.abs(Math.cos(time * 1.7 + phase))));
  const angle = rounded(phase * 53 + time * 46 + 37 * Math.sin(time + phase));
  const fill = pick(['#ffaac4', '#e672a2', '#fbd0c1', '#fb92b0'], tone);
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})" opacity="${rounded(.55 + depth * .34)}">
    <path d="M-6 2Q-6-7 3-7Q6-6 9-9Q11-2 6 3Q-1 9-6 2Z" fill="${fill}"/>
    <path d="M-4 2Q1 2 6-4" stroke="#ffe5df" stroke-width="1.2" stroke-linecap="round" fill="none" opacity=".72"/>
  </g>`;
}

function pollen(particle, time) {
  const [x, y] = position(particle, time, 13, -11, 12);
  const { depth, phase, tone } = particle;
  const radius = rounded(.9 + depth * 2.1);
  const alpha = rounded((.35 + depth * .3) * (.78 + .22 * Math.sin(time * 3 + phase)));
  const fill = pick(['#fff3a9', '#e7d777', '#f8cc6f', '#e4ed9b'], tone);
  return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" opacity="${alpha}"/>`;
}

function bubble(particle, time) {
  const [x, y] = position(particle, time, 4.5, -44, 12);
  const { depth, tone } = particle;
  const size = rounded(.38 + depth * .92);
  const stroke = pick(['#c3f9ff', '#9ae8f2', '#a8dffb'], tone);
  return `<g transform="translate(${x} ${y}) scale(${size})" opacity="${rounded(.34 + depth * .44)}" fill="none" stroke="${stroke}" stroke-linecap="round">
    <circle r="8.5" fill="${stroke}" fill-opacity=".08" stroke-width="1.55"/>
    <path d="M-5.4-2.7Q-4.3-5.4-1.1-6" stroke="#effeff" stroke-width="1.18"/>
  </g>`;
}

function firefly(particle, time) {
  const { x, y, depth, phase, tone } = particle;
  const wander = time * (.49 + depth * .45) + phase;
  const px = rounded(wrap(x + Math.sin(wander) * 34 + Math.sin(wander * .33) * 12, width));
  const py = rounded(wrap(y + Math.cos(wander * 1.17) * 29, height));
  const radius = rounded(1.5 + depth * 2);
  const glow = rounded(.26 + .53 * (.5 + .5 * Math.sin(time * 2.8 + phase)) ** 2);
  const fill = pick(['#b2ee77', '#ecf59b', '#ccff9f'], tone);
  return `<g transform="translate(${px} ${py})" fill="${fill}" opacity="${glow}">
    <circle r="${rounded(radius * 3.5)}" opacity=".12"/><circle r="${rounded(radius * 1.9)}" opacity=".27"/><circle r="${radius}"/>
  </g>`;
}

function stardust(particle, time) {
  const [x, y] = position(particle, time, 31, -15, 5);
  const { depth, phase, tone } = particle;
  const size = rounded(.44 + depth * 1.02);
  const alpha = rounded(.38 + .43 * (.5 + .5 * Math.sin(time * 2.3 + phase)));
  const fill = pick(['#d6c8ff', '#e4f1ff', '#a4d5ff', '#fee3ff'], tone);
  if (depth < .55) return `<circle cx="${x}" cy="${y}" r="${rounded(size * 1.75)}" fill="${fill}" opacity="${alpha}"/>`;
  return `<path transform="translate(${x} ${y}) scale(${size})" d="M0-5Q1-1 5 0 1 1 0 5-1 1-5 0-1-1 0-5Z" fill="${fill}" opacity="${alpha}"/>`;
}

function snow(particle, time) {
  const [x, y] = position(particle, time, 13, 38, 11);
  const { depth, phase } = particle;
  const radius = rounded(1 + depth * 2.35);
  const alpha = rounded(.32 + depth * .53);
  if (depth < .78) return `<circle cx="${x}" cy="${y}" r="${radius}" fill="#effaff" opacity="${alpha}"/>`;
  const angle = rounded(phase * 60 + time * 14);
  return `<path transform="translate(${x} ${y}) rotate(${angle}) scale(${radius / 4})" d="M0-5V5M-4.4-2.5l8.8 5m0-5-8.8 5" stroke="#f4fbff" stroke-width="1.35" stroke-linecap="round" fill="none" opacity="${alpha}"/>`;
}

function ember(particle, time) {
  const [x, y] = position(particle, time, 12, -52, 19);
  const { depth, phase, tone } = particle;
  const radius = rounded(1 + depth * 1.97);
  const flicker = .6 + .4 * Math.cos(time * (3.9 + depth) + phase);
  const alpha = rounded((.4 + depth * .5) * flicker * Math.min(1, Math.max(0, y + 4) / 150));
  const fill = pick(['#ff9c5a', '#ffbc70', '#f97857', '#ffe69a'], tone);
  return `<ellipse cx="${x}" cy="${y}" rx="${radius}" ry="${rounded(radius * 1.45)}" transform="rotate(18 ${x} ${y})" fill="${fill}" opacity="${alpha}"/>`;
}

function rainDrop(particle, time) {
  const [x, y] = position(particle, time, 78, 368, 0);
  const { depth, tone } = particle;
  const length = 10 + depth * 19;
  const color = pick(['#cae8ff', '#add8fb', '#84b9e4'], tone);
  return `<path d="M${x} ${y}l${rounded(length * .22)} ${rounded(length)}" stroke="${color}" stroke-width="${rounded(.75 + depth * 1.2)}" stroke-linecap="round" fill="none" opacity="${rounded(.32 + depth * .43)}"/>`;
}

function leaf(particle, time) {
  const [x, y] = position(particle, time, 43, 27, 28);
  const { depth, phase, tone } = particle;
  const size = rounded(.55 + depth * .65);
  const angle = rounded(phase * 52 + time * 35 + 38 * Math.sin(time * 1.3 + phase));
  const color = pick(['#9eaf56', '#bd863d', '#759c58', '#d3b658'], tone);
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})" opacity="${rounded(.66 + depth * .3)}">
    <path d="M-9-1Q-5-8 9-7Q7 4-1 6Q-6 7-9-1Z" fill="${color}"/>
    <path d="M-11 6Q-4 0 6-5" stroke="#f1d894" stroke-width="1.2" stroke-linecap="round" fill="none"/>
  </g>`;
}

function dustMote(particle, time) {
  const { x, y, depth, phase, tone } = particle;
  const cx = rounded(wrap(x + time * (72 + 78 * depth), width + 24) - 12);
  const cy = rounded(540 - (y % 224) + Math.sin(time * 1.7 + phase) * 12);
  const radius = rounded(1 + depth * 2.6);
  const color = pick(['#f8cb91', '#e4b580', '#ffe3ad'], tone);
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rounded(radius * 1.45)}" ry="${radius}" fill="${color}" opacity="${rounded(.3 + .42 * depth)}"/>`;
}

function waterSplash(particle, time) {
  const { x, y, depth, phase } = particle;
  const age = wrap(time * (.42 + depth * .28) + phase, 1);
  if (age > .53) return '';
  const progress = age / .53;
  const origin = rounded(354 + y / height * 187);
  const rise = Math.sin(progress * Math.PI) * (12 + depth * 24);
  const spread = rounded(4 + progress * 22 * (.6 + depth));
  const lift = rounded(rise);
  const alpha = rounded(Math.sin(progress * Math.PI) * (.47 + depth * .43));
  return `<g transform="translate(${rounded(x)} ${origin})" fill="#c4f7ff" stroke="#c4f7ff" opacity="${alpha}">
    <path d="M${-spread} ${rounded(-lift * .63)}l-3 4m${rounded(spread * 2 + 3)} -4 3 4" stroke-width="2" stroke-linecap="round" fill="none"/>
    <circle cy="${-lift}" r="${rounded(1.5 + depth * 1.6)}" stroke="none"/>
    <ellipse rx="${spread}" ry="${rounded(1 + 3 * progress)}" stroke-width="1" fill="none" opacity=".64"/>
  </g>`;
}

function smokePuff(particle, time) {
  const { x, y, depth, phase, tone } = particle;
  const age = wrap(time * (.09 + depth * .1) + phase, 1);
  const cx = rounded(wrap(x + age * 86 + Math.sin(time * .8 + phase) * 22, width + 90) - 45);
  const cy = rounded(530 - y % 120 - age * 285);
  const size = rounded(.65 + depth * .55 + age * .76);
  const color = pick(['#c5bfcd', '#a3a2b3', '#dfc1bd'], tone);
  const alpha = rounded(Math.sin(Math.PI * age) * (.1 + depth * .14));
  return `<path transform="translate(${cx} ${cy}) scale(${size})" d="M-26 2Q-28-10-15-14Q-13-26 2-25Q12-27 18-16Q31-14 30-1Q27 9 14 10H-12Q-25 9-26 2Z" fill="${color}" opacity="${alpha}"/>`;
}

function confettiStrip(particle, time) {
  const [x, y] = position(particle, time, 18, 46, 21);
  const { depth, phase, tone } = particle;
  const length = rounded(6 + depth * 7);
  const thin = rounded((2 + depth * 3) * (.24 + .76 * Math.abs(Math.cos(time * 4 + phase))));
  const angle = rounded(phase * 56 + time * (55 + depth * 90));
  const color = pick(['#f588b9', '#fcd785', '#89d9ca', '#b998f5', '#f5a078'], tone);
  return `<rect transform="translate(${x} ${y}) rotate(${angle})" x="${-thin / 2}" y="${-length / 2}" width="${thin}" height="${length}" rx=".85" fill="${color}" opacity="${rounded(.71 + depth * .26)}"/>`;
}

function sparkle(particle, time) {
  const { x, y, depth, phase, tone } = particle;
  const pulse = Math.pow(.5 + .5 * Math.cos(time * (1.6 + depth) + phase), 5);
  const size = rounded((.5 + depth * 1.25) * (.3 + .7 * pulse));
  const angle = rounded(44 * depth + time * 20);
  const color = pick(['#fff3b3', '#ffe7e1', '#fff9e8'], tone);
  return `<path transform="translate(${rounded(x)} ${rounded(y)}) rotate(${angle}) scale(${size})" d="M0-8 1.6-1.6 8 0 1.6 1.6 0 8-1.6 1.6-8 0-1.6-1.6Z" fill="${color}" opacity="${rounded(.1 + .9 * pulse)}"/>`;
}

const presets = {
  petals: { draw: petal, count: 36 },
  pollen: { draw: pollen, count: 70 },
  bubbles: { draw: bubble, count: 33 },
  fireflies: { draw: firefly, count: 39 },
  stardust: { draw: stardust, count: 62 },
  snow: { draw: snow, count: 75 },
  embers: { draw: ember, count: 49 },
  rain: { draw: rainDrop, count: 73 },
  leaves: { draw: leaf, count: 40 },
  dust: { draw: dustMote, count: 67 },
  splash: { draw: waterSplash, count: 39 },
  smoke: { draw: smokePuff, count: 32 },
  confetti: { draw: confettiStrip, count: 62 },
  sparkles: { draw: sparkle, count: 46 },
};

const fields = Object.fromEntries(Object.entries(presets).map(([type, preset], index) => [
  type,
  Array.from({ length: maxParticleLayers }, (_, layer) => makeField(109 + 359 * index + 541 * layer, preset.count)),
]));

export function renderParticles(layers, time) {
  if (!layers?.length) return '';
  const seconds = Number.isFinite(time) ? Math.max(0, time) : 0;
  const visible = layers.slice(0, maxParticleLayers).filter(layer => allowedTypes.has(layer.type));
  const counts = visible.map(({ type, density }) => Math.ceil(density * presets[type].count / 100));
  const budgetScale = Math.min(1, 400 / counts.reduce((sum, count) => sum + count, 0));
  const markup = visible.map(({ type }, index) => {
    const preset = presets[type];
    const amount = Math.max(1, Math.floor(counts[index] * budgetScale));
    return fields[type][index].slice(0, amount).map(particle => preset.draw(particle, seconds)).join('');
  }).join('');
  return `<g pointer-events="none" aria-hidden="true">${markup}</g>`;
}
