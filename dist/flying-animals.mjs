const group = 'Aves';

function beat(time, frequency, phase = 0) {
  const cycleTime = Number.isFinite(time) ? time % (1 / frequency) : 0;
  return Math.sin(cycleTime * frequency * Math.PI * 2 + phase);
}

function wing(markup, x, y, angle, depth = 1) {
  return `<g transform="translate(${x} ${y}) rotate(${angle.toFixed(2)}) scale(1 ${depth.toFixed(3)}) translate(${-x} ${-y})">${markup}</g>`;
}

const eagleFar = `
  <path d="M115 87c-5-15-4-40 7-56 8-11 26-17 44-19-8 6-16 14-18 23l14-4c-4 8-11 16-21 20l11-1c-3 9-12 17-20 20l6 2c-3 8-10 14-23 15Z" fill="#74594F"/>
  <path d="M119 76c4-24 16-43 34-54-12 18-15 27-19 43Z" fill="#8A6A56"/>
  <path d="M138 40l9-6m-15 17 9-4m-14 15 9-3" stroke="#9D795F" stroke-width="1.7" stroke-linecap="round"/>
`;
const eagleNear = `
  <path d="M113 86c-21-3-32-28-51-40-12-7-29-12-49-10 7 7 15 10 24 13l-16 3c8 6 16 9 29 9l-14 6c7 7 20 7 28 8l-9 7c8 5 16 5 23 4l-6 8c10 8 26 8 41-8Z" fill="#795D4E"/>
  <path d="M112 87c-23-3-29-26-49-40-8-6-23-11-34-11 20 8 33 24 45 43 10 14 25 17 38 8Z" fill="#A17D5B"/>
  <path d="M37 49l17 5m-7 8 15 3m-4 11 14 1m8 9 12 2" stroke="#B18A63" stroke-width="1.9" stroke-linecap="round"/>
`;
function drawEagle(time) {
  const motion = beat(time, 1.38);
  return `${wing(eagleFar, 117, 84, -16 * motion, .86 + .14 * motion)}
    <path d="M83 99c-15 7-23 20-28 35 16-1 35-11 47-21Z" fill="#63504B"/>
    <path d="M69 123l18-16m-4 18 11-13" stroke="#AA8460" stroke-width="2" stroke-linecap="round"/>
    <path d="M107 112c2 15-1 25-4 30m13-30c6 13 7 20 5 29m-18 1h9m9-1h8" fill="none" stroke="#C89A54" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M78 99c3-16 20-22 36-25 13-2 18-15 29-16 15-2 26 8 25 21-1 12-21 18-29 23-14 8-28 15-46 15-12 0-18-8-15-18Z" fill="#8C6D55"/>
    <path d="M119 79c11-4 16-22 30-22 12 0 22 9 20 19-2 8-9 9-17 11-12 2-16 10-26 10Z" fill="#BB925F"/>
    ${wing(eagleNear, 111, 87, 22 * motion, .89 + .11 * motion)}
    <path d="M164 70c10-2 20 4 20 15-1 4-5 7-9 7 2-5-2-9-7-9l-7-3Z" fill="#D9AA60"/>
    <path d="M172 77c6 0 9 3 10 6" stroke="#B6864C" stroke-width="1.7" fill="none" stroke-linecap="round"/>
    <circle cx="154" cy="72" r="4" fill="#F6DB99"/><circle cx="155" cy="72" r="2.3" fill="#4C4046"/>
    <path d="m148 68 11 1" stroke="#795B4E" stroke-width="2" stroke-linecap="round"/>
  `;
}

const swallowLeft = `
  <path d="M95 73C76 50 44 42 11 43c19 12 33 23 43 35l-17-7c8 15 22 24 36 22-4 4-9 7-14 8 13 3 27-1 36-11Z" fill="#526D8A"/>
  <path d="M89 78C66 56 47 52 20 45c21 9 41 23 54 38Z" fill="#7392AC"/>
  <path d="M47 62c14 6 24 14 32 22m-13-2 12 4" fill="none" stroke="#90A9BA" stroke-width="1.8" stroke-linecap="round"/>
`;
const swallowRight = `<g transform="translate(200 0) scale(-1 1)">${swallowLeft}</g>`;
function drawSwallow(time) {
  const motion = beat(time, 3.35, .13);
  const depth = .81 + .19 * Math.abs(motion);
  return `<g transform="rotate(13 100 83)">
    <path d="M90 104c-1 16-8 31-15 44l25-19 25 19c-8-14-14-28-15-44Z" fill="#4C617E"/>
    <path d="M91 121l-10 20m28-20 10 20" stroke="#7F9DAC" stroke-width="1.7" stroke-linecap="round"/>
    ${wing(swallowLeft, 93, 79, 23 * motion, depth)}
    ${wing(swallowRight, 107, 79, -23 * motion, depth)}
    <path d="M83 65c3-12 9-20 17-20 12 0 20 13 20 32-1 22-11 39-20 41-11 1-20-15-21-33 0-7 2-14 4-20Z" fill="#6D8BA6"/>
    <path d="M89 73c5-4 19-5 24 0 6 9-2 32-10 41-10-3-21-30-14-41Z" fill="#E7DBC0"/>
    <path d="M87 66c-2-9 3-18 12-20 12-3 21 8 20 17-2 6-10 9-18 9-5 0-13-1-14-6Z" fill="#527393"/>
    <path d="M92 66c8 2 14-2 20-6l8 3c-3 8-10 14-20 14-6 0-10-2-12-6Z" fill="#BF7962"/>
    <path d="m116 56 14 4-12 5Z" fill="#B98E58"/>
    <circle cx="109" cy="54" r="2.6" fill="#394751"/><circle cx="110" cy="53" r=".8" fill="#E5E7D3"/>
  </g>`;
}

const hummerFar = `
  <path d="M102 88C103 67 118 36 138 24c2 20-5 38-16 54l-10 12Z" fill="#84A9A0"/>
  <path d="M107 79c5-14 15-29 24-41" fill="none" stroke="#A7C5AA" stroke-width="2" stroke-linecap="round"/>
`;
const hummerNear = `
  <path d="M106 91c-13-10-24-22-45-28-14-4-26-16-30-28 17 1 30 3 41 10 19 12 23 27 37 38Z" fill="#4F9297"/>
  <path d="M38 38c10 9 20 14 32 19 11 5 17 12 26 22" fill="none" stroke="#80B6AA" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M49 50l11 2m2 9 11 1m3 7 8 1" fill="none" stroke="#8CBAAA" stroke-width="1.3" stroke-linecap="round"/>
`;
function drawHummingbird(time) {
  const motion = beat(time, 8.2, .15);
  const depth = .72 + .28 * Math.abs(motion);
  return `${wing(hummerFar, 109, 87, 43 * motion, depth)}
    <path d="M90 99c-21 8-40 23-44 40 13-1 29-9 40-18l-8 14c17-8 26-21 28-33Z" fill="#507F85"/>
    <path d="M70 129l22-21" stroke="#82A69D" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M88 97c1-16 16-25 29-31 3-16 16-25 27-22 12 3 17 14 15 25-2 13-13 18-21 24-15 14-38 29-47 21-4-4-4-10-3-17Z" fill="#70A99C"/>
    <path d="M91 107c8-7 22-16 36-21l14 7c-11 13-28 22-42 23-3 0-6-2-8-9Z" fill="#C1CAB0"/>
    <path d="M117 68c11 1 24 6 38 3-3 11-10 15-17 22-12 3-20-8-21-25Z" fill="#B96975"/>
    ${wing(hummerNear, 105, 87, -36 * motion, depth)}
    <path d="M154 58l42-7c2 0 3 1 1 2l-39 13Z" fill="#4D5C61"/>
    <circle cx="144" cy="57" r="4.1" fill="#4D5C61"/><circle cx="145" cy="56" r="1.2" fill="#E0E4CF"/>
    <path d="M120 101c3 4 3 9 0 13m5-15c4 4 3 8 0 12" fill="none" stroke="#6B776D" stroke-width="2" stroke-linecap="round"/>
  `;
}

const owlLeft = `
  <path d="M84 74c-23-19-46-27-68-23-6 2-6 7-3 13 10 19 32 43 58 53l14-18Z" fill="#A98465"/>
  <path d="M16 53c22-5 47 5 68 21l-2 15c-21-11-40-22-62-20-8-6-11-12-4-16Z" fill="#BD9B75"/>
  <path d="M19 70c14-1 24 3 36 11m-25 4c14-1 25 3 37 11m-24 1c11 0 21 4 29 10" fill="none" stroke="#83695A" stroke-width="2.1" stroke-linecap="round"/>
  <path d="M28 60h6m5 4h7m8 5h6m9 6h5" stroke="#E2BD86" stroke-width="2.3" stroke-linecap="round"/>
`;
const owlRight = `<g transform="translate(200 0) scale(-1 1)">${owlLeft}</g>`;
function drawOwl(time) {
  const motion = beat(time, 1.85, .22);
  const depth = .86 + .14 * Math.abs(motion);
  return `${wing(owlLeft, 82, 87, 29 * motion, depth)}${wing(owlRight, 118, 87, -29 * motion, depth)}
    <path d="M83 108c-5 14-8 27-8 34 17 5 35 5 51 0 0-11-6-25-12-34Z" fill="#9D7D5F"/>
    <path d="M85 137c-7 2-9 7-7 10m11-10-3 10m29-10c7 2 9 7 7 10m-11-10 3 10" fill="none" stroke="#AE8358" stroke-width="3" stroke-linecap="round"/>
    <path d="M75 97c0-24 11-41 26-41 17 0 28 19 28 42 0 24-12 39-29 39-16 0-25-16-25-40Z" fill="#BC936A"/>
    <path d="M83 106c2-16 7-28 17-28 11 0 17 12 19 28 3 18-6 29-19 29-12 0-20-12-17-29Z" fill="#DFBA84"/>
    <path d="m90 113 3 4 3-4m7 3 3 4 3-4m-14 7 3 4 3-4" fill="none" stroke="#A78669" stroke-width="1.9" stroke-linecap="round"/>
    <path d="M67 58c1-11-2-24-7-37 13 3 22 10 28 19 9-4 17-4 24 0 6-10 16-17 28-20-5 14-8 25-7 37 5 17-9 34-33 34-25 0-39-16-33-33Z" fill="#A8795B"/>
    <path d="M75 56c12-11 22-3 25 3 4-8 14-14 26-3 8 7 2 22-8 26-6 3-12 1-18-5-6 6-12 8-18 5-10-4-16-19-7-26Z" fill="#E8C88F"/>
    <circle cx="86" cy="65" r="7.8" fill="#DDA950"/><circle cx="114" cy="65" r="7.8" fill="#DDA950"/>
    <circle cx="86" cy="66" r="4.7" fill="#4D4147"/><circle cx="114" cy="66" r="4.7" fill="#4D4147"/>
    <circle cx="87" cy="64" r="1.4" fill="#F9DDA6"/><circle cx="115" cy="64" r="1.4" fill="#F9DDA6"/>
    <path d="M96 72c2-2 6-2 8 0l-4 10Z" fill="#9D734E"/>
  `;
}

const gullFar = `
  <path d="M122 91c5-22 17-44 33-56 10-8 22-12 36-13-18 11-26 22-29 33-4 17-14 32-28 40Z" fill="#D9DECB" stroke="#A8B4AC" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M159 33c10-6 20-9 32-11-13 8-19 13-26 24-3-2-5-8-6-13Z" fill="#626F7D"/>
  <path d="M153 54c-2 13-9 27-19 36" fill="none" stroke="#B3B9AB" stroke-width="1.6" stroke-linecap="round"/>
`;
const gullNear = `
  <path d="M122 93c-19-12-41-34-62-46-17-9-35-15-54-13 14 8 22 19 31 28l-10-3c8 10 17 16 27 20l-9 1c8 9 19 11 31 11l-7 5c9 7 18 8 30 6l-3 6c9 1 20-4 26-15Z" fill="#E4E5D4" stroke="#AFB9AE" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M6 34c16 0 30 3 42 9-6 4-9 11-11 19C27 52 20 42 6 34Z" fill="#5F6E7E"/>
  <path d="M49 56c16 6 33 19 49 34m-44-11c10 4 18 7 28 8m-6 4c8 2 15 4 20 4" fill="none" stroke="#B6BCAD" stroke-width="1.8" stroke-linecap="round"/>
`;
function drawGull(time) {
  const motion = beat(time, 1.48, -.11);
  const depth = .84 + .16 * Math.abs(motion);
  return `<g transform="translate(10 0) scale(.9 1)">${wing(gullFar, 128, 92, -14 * motion, depth)}
    <path d="M87 103c-12 5-26 15-29 25 16 2 37-7 49-15Z" fill="#B3BDB5"/>
    <path d="M96 116c5 8 4 16 2 24m14-23c3 8 3 15 2 22m-16 1h11m5-1h10" fill="none" stroke="#D5AB63" stroke-width="3.3" stroke-linecap="round"/>
    <path d="M80 105c5-18 23-25 40-28 9-2 14-12 20-17 9-8 25-6 33 4 9 11-1 21-8 26-9 7-17 15-24 21-14 13-42 17-54 10-5-3-9-9-7-16Z" fill="#EEE9D8" stroke="#BABFB1"/>
    <path d="M83 110c15 5 41 6 62-3-10 10-24 17-41 17-9 0-17-3-21-8Z" fill="#DBDCCB"/>
    ${wing(gullNear, 118, 94, 18 * motion, depth)}
    <path d="M172 68c9-2 20 0 23 5 3 5-12 8-22 9l-3-5Z" fill="#DFAD56"/>
    <path d="M187 76h4" stroke="#C87565" stroke-width="2" stroke-linecap="round"/>
    <circle cx="162" cy="70" r="3.4" fill="#58636C"/><circle cx="163" cy="69" r=".9" fill="#F6E8C8"/>
  </g>`;
}

export const flyingAnimals = [
  {
    id: 'bird-eagle', name: 'Águila real', group, color: '#AA8766',
    aliases: ['águila', 'águila dorada'], drawFlight: drawEagle,
  },
  {
    id: 'bird-swallow', name: 'Golondrina común', group, color: '#7392AC',
    aliases: ['golondrina', 'golondrina de granero'], drawFlight: drawSwallow,
  },
  {
    id: 'bird-hummingbird', name: 'Colibrí garganta rubí', group, color: '#73A993',
    aliases: ['colibrí', 'picaflor', 'pájaro mosca'], drawFlight: drawHummingbird,
  },
  {
    id: 'bird-owl', name: 'Búho real', group, color: '#BE9B73',
    aliases: ['búho', 'búho cornudo'], drawFlight: drawOwl,
  },
  {
    id: 'bird-seagull', name: 'Gaviota argéntea', group, color: '#CBD2BE',
    aliases: ['gaviota', 'gaviota plateada'], drawFlight: drawGull,
  },
].map(animal => ({ ...animal, svg: animal.drawFlight(0) }));
