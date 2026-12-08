export const weatherOptions = [
  { id: 'clear', name: 'Despejado', color: '#f0ce78', description: 'Visibilidad despejada durante la escena.' },
  { id: 'rain', name: 'Lluvia', color: '#92bee5', description: 'Gotas en diagonal y ondas cerca del suelo.' },
  { id: 'storm', name: 'Tormenta', color: '#a4a2dc', description: 'Cielo oscuro, aguacero y relámpagos ocasionales.' },
  { id: 'fog', name: 'Niebla', color: '#cadce1', description: 'Capas de niebla que atraviesan la escena.' },
  { id: 'wind', name: 'Viento', color: '#b2dbd3', description: 'Ráfagas de aire visibles que cruzan el ambiente.' },
  { id: 'snow', name: 'Nevada', color: '#cfe9fb', description: 'Copos que caen y un velo frío sobre la escena.' },
  { id: 'heat', name: 'Calor', color: '#facb83', description: 'Luz cálida y ondas de aire sobre el suelo.' },
  { id: 'sandstorm', name: 'Tormenta de arena', color: '#dbab74', description: 'Corrientes de arena con una neblina ocre.' },
];

const defaults = { start: 'clear', end: 'clear', intensity: 60, transition: 50 };
const types = new Set(weatherOptions.map(({ id }) => id));

export function normalizeWeather(value) {
  if (value === undefined) return { ...defaults };
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('El clima de una escena debe ser un objeto.');
  }
  const { start = defaults.start, end = defaults.end, intensity = defaults.intensity, transition = defaults.transition } = value;
  if (!types.has(start)) throw new Error('El clima inicial no es válido.');
  if (!types.has(end)) throw new Error('El clima final no es válido.');
  if (!Number.isInteger(intensity) || intensity < 1 || intensity > 100) throw new Error('La intensidad del clima debe ser un entero de 1 a 100.');
  if (!Number.isInteger(transition) || transition < 0 || transition > 100) throw new Error('La transición del clima debe ser un porcentaje entero de 0 a 100.');
  return { start, end, intensity, transition };
}

const width = 960;
const height = 540;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const wrap = (value, size) => (value % size + size) % size;
const rounded = value => Number(value.toFixed(2));

function points(seed, count) {
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  }
  return Array.from({ length: count }, () => ({
    x: random() * width,
    y: random() * height,
    depth: random(),
    phase: random() * 2 * Math.PI,
  }));
}

function tint(color, opacity) {
  return `<path d="M0 0h960v540H0Z" fill="${color}" opacity="${rounded(opacity)}"/>`;
}

const drops = points(882, 184);
const puddles = points(161, 22);
function rain(time, intensity, storm = false) {
  const count = Math.round((storm ? 50 : 28) + intensity * (storm ? 134 : 103));
  const far = [];
  const near = [];
  for (const { x, y, depth } of drops.slice(0, count)) {
    const wind = storm ? 155 : 84;
    const speed = .62 + depth * .76;
    const cx = rounded(wrap(x + time * wind * speed, width + 60) - 30);
    const cy = rounded(wrap(y + time * (storm ? 570 : 433) * speed, height + 84) - 42);
    const length = 14 + depth * (storm ? 29 : 22);
    const path = `M${cx} ${cy}l${rounded(length * .21)} ${rounded(length)}`;
    (depth > .63 ? near : far).push(path);
  }
  const strokes = `<path d="${far.join(' ')}" opacity=".36" stroke-width="1.4"/><path d="${near.join(' ')}" opacity=".68" stroke-width="2"/>`;
  const rings = puddles.slice(0, Math.round(5 + intensity * 17)).map(({ x, y, depth, phase }) => {
    const age = wrap(phase + time * (1.1 + depth), 1);
    return `<ellipse cx="${rounded(x)}" cy="${rounded(382 + y * .298)}" rx="${rounded(age * (10 + depth * 15))}" ry="${rounded(age * (1.8 + depth * 3.3))}" opacity="${rounded(Math.sin(age * Math.PI) * .37)}"/>`;
  }).join('');
  const grade = storm ? '' : tint('#3b6288', .07 + .23 * intensity);
  return grade + `<g stroke="${storm ? '#b8d9fb' : '#d2ebff'}" fill="none" stroke-linecap="round" opacity="${rounded(.43 + intensity * .46)}">${strokes}${rings}</g>`;
}

function storm(time, intensity) {
  const interval = 4.5 - intensity;
  const flashTime = time + .18;
  const phase = wrap(flashTime, interval);
  const flash = Math.max(0, 1 - phase / .34);
  const side = Math.floor(flashTime / interval) % 2;
  const lightning = flash > 0
    ? `<g opacity="${rounded(flash * (.51 + intensity * .44))}" transform="${side ? 'translate(960 0) scale(-1 1)' : 'translate(0 0)'}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M209-7L183 45l48 22-30 41 30 32-21 47m-15-91-37 6-25 35m98-70 34 8 22 29" stroke="#bbb7ff" stroke-width="13" opacity=".27"/><path d="M209-7L183 45l48 22-30 41 30 32-21 47m-15-91-37 6-25 35m98-70 34 8 22 29" stroke="#ece8ff" stroke-width="3.2"/></g>`
    : '';
  return tint('#192b50', .15 + .31 * intensity) +
    `<path d="M0 0H960V64Q899 75 833 58q-76 13-130-12Q592 80 474 60q-113 6-159-9Q228 77 130 64 56 87 0 61Z" fill="#283553" opacity="${rounded(.35 + .26 * intensity)}"/>` +
    tint('#d5d4ff', flash * intensity * .18) + lightning + rain(time, intensity, true);
}

const fogBanks = [
  { y: 336, scale: .66, speed: 19, opacity: .44 },
  { y: 404, scale: 1.02, speed: 24, opacity: .62 },
  { y: 491, scale: 1.3, speed: 38, opacity: .79 },
];
function fog(time, intensity) {
  return `<defs><linearGradient id="fauna-weather-fog" x2="0" y2="1"><stop stop-color="#d7e7eb" stop-opacity="0"/><stop offset=".55" stop-color="#d9eaf0" stop-opacity=".64"/><stop offset="1" stop-color="#dfeff5" stop-opacity="0"/></linearGradient></defs>` +
    tint('#d9e9ec', .045 + intensity * .16) +
    fogBanks.map(({ y, scale, speed, opacity }, index) => {
      const x = rounded(-188 + wrap(time * speed + index * 63, 260));
      const shift = rounded(y + 15 * Math.sin(time * .6 + index));
      return `<path transform="translate(${x} ${shift}) scale(1 ${scale})" d="M-96-39q163-55 319-9t298-1q164-61 333-13t333 9v108q-123-1-294 19t-354-6q-144-28-303 8T-96 70Z" fill="url(#fauna-weather-fog)" opacity="${rounded(opacity * (.34 + .66 * intensity))}"/>`;
    }).join('');
}

const gustPoints = points(378, 23);
function wind(time, intensity) {
  const paths = gustPoints.slice(0, Math.round(7 + intensity * 16)).map(({ x, y, depth, phase }) => {
    const sx = rounded(wrap(x + time * (139 + depth * 134), width + 250) - 142);
    const sy = rounded(35 + y * .88 + 12 * Math.sin(time * 1.1 + phase));
    const s = rounded(.52 + depth * .82);
    const alpha = rounded((.24 + depth * .43) * (.43 + intensity * .57));
    return `<path d="M0 0q48-13 94 1t68-3M17 13q46-9 87 3" transform="translate(${sx} ${sy}) scale(${s})" stroke-width="${rounded(2.2 + depth * 1.6)}" opacity="${alpha}"/>`;
  }).join('');
  return `<g fill="none" stroke="#d7f5ef" stroke-linecap="round">${paths}</g>`;
}

const flakes = points(706, 106);
function snow(time, intensity) {
  const haze = tint('#b3d4ec', .055 + .19 * intensity);
  const cover = `<path d="M0 481q146-21 292 6 80 11 198-3t259 4q102 15 211-9v61H0Z" fill="#e5f7ff" opacity="${rounded(.1 + .19 * intensity)}"/>`;
  const flakesMarkup = flakes.slice(0, Math.round(28 + intensity * 78)).map(({ x, y, depth, phase }) => {
    const cx = rounded(wrap(x + time * (8 + depth * 25) + Math.sin(time + phase) * 16, width + 38) - 19);
    const cy = rounded(wrap(y + time * (21 + depth * 35), height + 30) - 15);
    const radius = rounded(1 + depth * 3.7);
    const alpha = rounded((.49 + depth * .45) * (.49 + intensity * .51));
    return `<circle cx="${cx}" cy="${cy}" r="${radius}" opacity="${alpha}"/>`;
  }).join('');
  return haze + cover + `<g fill="#f8fbff">${flakesMarkup}</g>`;
}

const heatLines = points(308, 31);
function heat(time, intensity) {
  const shimmer = heatLines.slice(0, Math.round(9 + intensity * 22)).map(({ x, y, depth, phase }) => {
    const cx = rounded(wrap(x + time * (13 + depth * 22), width + 160) - 80);
    const cy = rounded(270 + y * .475 - wrap(time * 28 + phase * 13, 72));
    const s = rounded(.32 + depth * .74);
    const a = rounded((.23 + .17 * Math.sin(time * 2 + phase)) * intensity);
    return `<path d="M0 0q17-7 34 0t34 0 36 0" transform="translate(${cx} ${cy}) scale(${s})" opacity="${a}"/>`;
  }).join('');
  const glow = rounded(.64 + .23 * Math.sin(time * .96));
  return `<defs><linearGradient id="fauna-weather-heat" x2="0" y2="1"><stop stop-color="#ffd77f" stop-opacity="0"/><stop offset="1" stop-color="#ffd07b" stop-opacity=".48"/></linearGradient><radialGradient id="fauna-weather-heat-glow"><stop stop-color="#ffe3aa" stop-opacity=".6"/><stop offset="1" stop-color="#ffcc86" stop-opacity="0"/></radialGradient></defs>` +
    tint('#ffce8d', .075 + intensity * .16) +
    `<ellipse cx="725" cy="90" rx="390" ry="265" fill="url(#fauna-weather-heat-glow)" opacity="${rounded(glow * intensity)}"/><path d="M0 200h960v340H0Z" fill="url(#fauna-weather-heat)" opacity="${rounded(.23 + .37 * intensity)}"/><g fill="none" stroke="#ffedc1" stroke-width="2.8" stroke-linecap="round">${shimmer}</g>`;
}

const grains = points(924, 92);
function sandstorm(time, intensity) {
  const bands = [340, 433, 491].map((y, index) => {
    const cx = rounded(-212 + wrap(time * (111 + index * 44) + 70 * index, 300));
    const cy = rounded(y + 9 * Math.sin(time * 1.3 + 3 * index));
    return `<path transform="translate(${cx} ${cy})" d="M-100 12q117-40 275-11t294-2q172-27 338-4t423 0v44q-146 23-316 8t-334 9q-134 18-302-3t-378 4Z" fill="url(#fauna-weather-sand)" opacity="${rounded((.43 + .1 * index) * (.42 + .58 * intensity))}"/>`;
  }).join('');
  const motes = grains.slice(0, Math.round(28 + intensity * 64)).map(({ x, y, depth, phase }) => {
    const cx = rounded(wrap(x + time * (181 + depth * 181), width + 60) - 30);
    const cy = rounded(150 + y * .72 + 10 * Math.sin(time * 3 + phase));
    return `M${cx} ${cy}l${rounded(2.5 + depth * 9)} ${rounded(-1 - depth * 1.7)}`;
  }).join(' ');
  return `<defs><linearGradient id="fauna-weather-sand" x2="0" y2="1"><stop stop-color="#d59f64" stop-opacity="0"/><stop offset=".5" stop-color="#f5bf82" stop-opacity=".7"/><stop offset="1" stop-color="#bd7b4d" stop-opacity="0"/></linearGradient></defs>` +
    tint('#d99b66', .07 + .29 * intensity) + bands +
    `<path d="${motes}" stroke="#ffdc9f" fill="none" stroke-linecap="round" stroke-width="2.1" opacity="${rounded(.29 + intensity * .43)}"/>`;
}

const overlays = { rain, storm, fog, wind, snow, heat, sandstorm };

function weatherFrame(type, time, intensity, opacity) {
  if (type === 'clear' || !Object.hasOwn(overlays, type) || opacity <= 0) return '';
  return `<g data-weather="${type}" opacity="${rounded(opacity)}">${overlays[type](time, intensity)}</g>`;
}

export function renderWeather(weather, time, duration) {
  if (!weather || (weather.start === 'clear' && weather.end === 'clear')) return '';
  const length = Number.isFinite(duration) ? Math.max(0, duration) : 0;
  const seconds = Number.isFinite(time) ? clamp(time, 0, length || Math.max(0, time)) : 0;
  const intensity = Number.isFinite(weather.intensity) ? clamp(weather.intensity, 1, 100) / 100 : defaults.intensity / 100;
  let markup;
  if (weather.start === weather.end) {
    markup = weatherFrame(weather.start, seconds, intensity, 1);
  } else {
    const midpoint = length * weather.transition / 100;
    const halfWindow = Math.min(length * .16, .85);
    const start = Math.max(0, midpoint - halfWindow);
    const end = Math.min(length, midpoint + halfWindow);
    const progress = midpoint === 0 || start === end ? 1 : clamp((seconds - start) / (end - start), 0, 1);
    const blend = progress * progress * (3 - 2 * progress);
    markup = weatherFrame(weather.start, seconds, intensity, 1 - blend) + weatherFrame(weather.end, seconds, intensity, blend);
  }
  return markup ? `<g pointer-events="none" aria-hidden="true">${markup}</g>` : '';
}
