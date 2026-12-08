const tau = Math.PI * 2;
const rounded = value => Number(value.toFixed(2));
const wrap = (value, span) => (value % span + span) % span;

function randomFrom(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

function dots(seed, count, width, height, color, maxRadius, opacity) {
  const random = randomFrom(seed);
  return Array.from({ length: count }, () =>
    `<circle cx="${rounded(random() * width)}" cy="${rounded(random() * height)}" r="${rounded(.6 + random() * maxRadius)}" fill="${color}" opacity="${rounded(.1 + random() * opacity)}"/>`,
  ).join('');
}

function streaks(entries, stroke, width) {
  return `<path d="${entries.map(([x, y, length]) => `M${x} ${y}h${length}`).join(' ')}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"/>`;
}

function fronds(x, y, scale, dark, light) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M-12 0Q-48-52-27-99Q-23-106-19-99Q-10-88-22-63Q-29-43-10-27Q-22-65-4-110Q0-126 9-128Q20-125 14-109Q1-78 8-54Q10-84 29-106Q37-111 38-102Q38-89 26-67Q12-46 16-23Q24-45 53-60Q62-66 67-60Q69-50 55-42Q30-27 28 0Z" fill="${dark}"/>
    <path d="M1-4Q-9-46 6-107M17-5Q18-32 51-50M-11-11Q-29-37-25-61" fill="none" stroke="${light}" stroke-width="2.8" stroke-linecap="round" opacity=".58"/>
  </g>`;
}

function branches(x, y, scale, base, glow) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M0-2Q-5-26-1-49T-9-98M-3-26Q-37-44-36-61M-2-44Q28-52 29-80M-2-63Q-21-69-24-87M15-54Q32-51 48-68M-27-45Q-45-40-57-57M-1-50Q6-67 10-81" stroke="${base}" stroke-width="11"/>
    <path d="M-9-98l-2-8M29-80l1-9M-24-87l-2-7M48-68l4-5M-57-57l-4-5M10-81l2-8M-36-61l-1-8" stroke="${glow}" stroke-width="9"/>
  </g>`;
}

function fish(x, y, size, color) {
  return `<path transform="translate(${x} ${y}) scale(${size})" d="M-22-10-8-4C3-14 19-11 27 0 19 11 4 14-8 4L-22 10l4-10Z" fill="${color}"/>`;
}

const coralReef = `
  <defs>
    <linearGradient id="fauna-reef-water" x2=".12" y2="1">
      <stop stop-color="#2cb7bd"/><stop offset=".32" stop-color="#177f9e"/><stop offset=".8" stop-color="#155172"/><stop offset="1" stop-color="#163d58"/>
    </linearGradient>
    <linearGradient id="fauna-reef-light" x2="0" y2="1">
      <stop stop-color="#cbffe1" stop-opacity=".58"/><stop offset="1" stop-color="#70e2c8" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="fauna-reef-sand" x2="0" y2="1">
      <stop stop-color="#57989a"/><stop offset="1" stop-color="#254f6d"/>
    </linearGradient>
  </defs>
  <path d="M0 0H960V540H0Z" fill="url(#fauna-reef-water)"/>
  <path d="M42 0H167L440 441H359ZM198 0h54l311 377-34 26ZM492 0h106l91 400-87 17ZM766 0h58l-25 295-24 39Z" fill="url(#fauna-reef-light)" opacity=".45"/>
  <path d="M0 12Q100 1 214 26T433 18 660 16 960 16M0 35Q110 26 238 43T463 36 709 29 960 28" fill="none" stroke="#a1eedb" stroke-width="3" opacity=".42"/>
  <path d="M0 63Q76 54 154 61T312 60M688 56q94-24 173-6l72 7" fill="none" stroke="#b1f8e0" stroke-linecap="round" stroke-width="2" opacity=".38"/>
  ${dots(107, 34, 960, 375, '#b8ffe5', 1.8, .24)}
  <path d="M0 352Q63 354 111 370t105 8q30-23 71-12t76 14q91-29 177-2t188 5q32-17 70-21t65-18q58-18 97 7V540H0Z" fill="#20617a"/>
  <path d="M0 403Q102 367 174 411t169 26q140-60 266-30t173 13q114-46 178-20V540H0Z" fill="#36798a"/>
  <path d="M0 461Q111 423 255 459t299-5q126-35 233-7t173 3V540H0Z" fill="url(#fauna-reef-sand)"/>
  <path d="M0 508Q157 455 268 495t305 4q172-57 387 1V540H0Z" fill="#32637c" opacity=".72"/>
  <path d="M0 432 40 408 98 431 133 457 103 491H0ZM960 425 915 400 869 431 837 462 875 488H960Z" fill="#275871"/>
  <path d="M0 446 46 417 98 432 127 458 67 451 36 464 0 465ZM960 435l-48-23-35 23-22 24 48-12 41 8h16Z" fill="#396d83"/>
  <path d="M98 485 158 472 185 480 204 497 114 503ZM767 491l34-23 55 11 25 20-82 6ZM295 518l22-14 35 6 12 12Z" fill="#4c8994"/>
  ${fish(194, 134, .52, '#83c9ce')}
  ${fish(153, 156, .42, '#83c9ce')}
  ${fish(219, 160, .28, '#6eb3c2')}
  ${fish(824, 221, -.58, '#77c3c7')}
  ${fish(857, 206, -.39, '#77c3c7')}
  ${fish(876, 231, -.34, '#76b0be')}
  ${fronds(81, 463, .69, '#238586', '#69cfac')}
  ${fronds(133, 452, .52, '#3b9b91', '#85d4a1')}
  ${branches(24, 500, 1.22, '#ef756f', '#ffc385')}
  ${branches(165, 500, .67, '#e68ba1', '#fac0ab')}
  ${branches(894, 475, 1.13, '#e47e94', '#ffbd9e')}
  ${fronds(952, 501, 1.03, '#2b9e83', '#9fddb0')}
  ${fronds(815, 484, .56, '#418e82', '#70b8a4')}
  <path d="M0 512Q61 488 124 509t116 23l38 8H0ZM960 502q-67-11-122 16l-60 22h182Z" fill="#183e5e"/>
  ${streaks([[81,519,18],[123,526,31],[223,481,22],[236,489,13],[420,504,34],[602,474,25],[653,463,14],[763,525,21],[862,516,33]], '#87c4be', 1.6)}
`;

function risingBubbles(time, dark) {
  const columns = [
    [30, 45, 9], [108, 79, 6], [174, 51, 8], [214, 71, 4],
    [748, 50, 5], [845, 65, 8], [898, 78, 4], [930, 54, 12],
  ];
  return `<g fill="none" stroke="${dark ? '#81b8ee' : '#b7ffeb'}" stroke-width="1.6" pointer-events="none">
    ${columns.flatMap(([x, speed, size], index) => [0, 1].map(sub => {
      const phase = index * 73 + sub * 247;
      const progress = wrap(time * speed + phase, 530);
      const y = 506 - progress;
      const sway = Math.sin(time * 1.3 + index * 2 + sub) * 9;
      return `<circle cx="${rounded(x + sway)}" cy="${rounded(y)}" r="${rounded(size * (.54 + .42 * progress / 530))}" opacity="${rounded(.52 * Math.min(1, progress / 56, (530 - progress) / 75))}"/>`;
    })).join('')}
  </g>`;
}

const abyssFloor = `
  <defs>
    <linearGradient id="fauna-abyss-water" x2=".2" y2="1">
      <stop stop-color="#114868"/><stop offset=".3" stop-color="#152845"/><stop offset="1" stop-color="#0d152d"/>
    </linearGradient>
    <radialGradient id="fauna-abyss-aura">
      <stop stop-color="#3ebfd3" stop-opacity=".51"/><stop offset="1" stop-color="#3ebfd3" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fauna-abyss-floor" x2="0" y2="1">
      <stop stop-color="#223754"/><stop offset="1" stop-color="#111b32"/>
    </linearGradient>
  </defs>
  <path d="M0 0H960V540H0Z" fill="url(#fauna-abyss-water)"/>
  <ellipse cx="459" cy="194" rx="398" ry="241" fill="url(#fauna-abyss-aura)" opacity=".46"/>
  <ellipse cx="152" cy="443" rx="179" ry="151" fill="url(#fauna-abyss-aura)" opacity=".51"/>
  <ellipse cx="848" cy="390" rx="181" ry="156" fill="url(#fauna-abyss-aura)" opacity=".42"/>
  ${dots(247, 57, 960, 468, '#a2d2ea', 1.5, .3)}
  <path d="M0 0h62l10 58 38 53-22 52 20 42-25 83 37 91 107 74 21 87H0ZM960 0h-53l-15 75-40 38 26 57-24 62 35 49-57 110-83 58-43 91h254Z" fill="#192943"/>
  <path d="M0 0h33l13 77 34 46-29 70 17 76-29 77 44 87 29 43 80 64H0ZM960 0h-31l-25 74-17 49 28 35-23 65 34 53-37 111-32 39-44 44-27 70h174Z" fill="#0e1a31"/>
  <path d="M0 487 100 458l96 14 46-24 96 20 91-8 108 26 98-27 94 16 86-29 145 13v81H0Z" fill="url(#fauna-abyss-floor)"/>
  <path d="M0 510 85 495l123 23 91-21 109 21h99l110-17 91 14 144-28 108 11v42H0Z" fill="#14233b"/>
  <path d="M81 468 139 442l56 22-5 18-47 14-45-8ZM818 450l70-29 24 22 28 31-36 29-65-21ZM649 506l39-15 30 13-13 20-44-7Z" fill="#2f4b68"/>
  <path d="m139 442 56 22-47 14-50 10-17-20ZM888 421l52 53-37-4-47-10-38-10Z" fill="#426681" opacity=".77"/>
  ${fish(183, 159, .45, '#377a99')}
  ${fish(216, 174, .3, '#377a99')}
  ${fish(777, 273, -.49, '#397d98')}
  ${branches(111, 485, .91, '#397a90', '#78e9d0')}
  ${branches(163, 483, .52, '#457a9c', '#a6a8ff')}
  ${branches(890, 477, 1.14, '#537ba1', '#87d4ed')}
  ${branches(769, 500, .46, '#537ba1', '#9fb4ff')}
  <path d="M22 532q30-31 73-25l74 33H0ZM960 500q-49-11-105 20l-33 20h138Z" fill="#0c192e"/>
`;

const abyssLights = [[106, 391, 8], [153, 415, 5], [81, 415, 5], [903, 370, 9], [854, 408, 5], [773, 454, 5], [211, 488, 3]];
function abyssEffects(time) {
  const light = abyssLights.map(([x, y, radius], index) => {
    const alpha = .26 + .15 * Math.sin(time * 2 + index);
    return `<circle cx="${x}" cy="${y}" r="${radius * 2.6}" fill="#85e9ef" opacity="${rounded(alpha * .33)}"/><circle cx="${x}" cy="${y}" r="${radius}" fill="#c6fff0" opacity="${rounded(alpha)}"/>`;
  }).join('');
  return risingBubbles(time * .56, true) + `<g pointer-events="none">${light}</g>`;
}

const stars = [
  [60, 72, 5], [201, 123, 8], [247, 56, 4], [372, 68, 6], [485, 104, 5], [569, 54, 7], [673, 277, 7],
  [907, 82, 6], [887, 279, 7], [743, 341, 6], [257, 356, 6], [104, 340, 6], [51, 464, 4], [554, 443, 6],
  [444, 387, 5], [799, 479, 8], [907, 408, 4], [384, 480, 5],
];

const starShape = (x, y, radius, fill, opacity) =>
  `<path transform="translate(${x} ${y}) scale(${radius / 8})" d="M0-8Q1.3-1.3 8 0 1.3 1.3 0 8-1.3 1.3-8 0-1.3-1.3 0-8Z" fill="${fill}" opacity="${opacity}"/>`;

const cosmosSky = `
  <defs>
    <linearGradient id="fauna-cosmos-sky" x2=".44" y2="1">
      <stop stop-color="#0b1334"/><stop offset=".48" stop-color="#21194a"/><stop offset="1" stop-color="#142951"/>
    </linearGradient>
    <radialGradient id="fauna-cosmos-nebula">
      <stop stop-color="#be6be1" stop-opacity=".63"/><stop offset=".44" stop-color="#8c62c4" stop-opacity=".4"/><stop offset="1" stop-color="#68449c" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="fauna-cosmos-halo">
      <stop stop-color="#e2a4fa" stop-opacity=".64"/><stop offset="1" stop-color="#ac9cff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fauna-cosmos-planet" x2=".63" y2="1">
      <stop stop-color="#ffe0b8"/><stop offset=".4" stop-color="#d481b9"/><stop offset="1" stop-color="#713f96"/>
    </linearGradient>
    <clipPath id="fauna-cosmos-planet-clip"><circle cx="760" cy="148" r="85"/></clipPath>
    <linearGradient id="fauna-cosmos-moon" x2=".42" y2="1"><stop stop-color="#8fc8eb"/><stop offset="1" stop-color="#5c60b0"/></linearGradient>
  </defs>
  <path d="M0 0H960V540H0Z" fill="url(#fauna-cosmos-sky)"/>
  <ellipse cx="405" cy="289" rx="594" ry="139" transform="rotate(-26 405 289)" fill="url(#fauna-cosmos-nebula)" opacity=".75"/>
  <ellipse cx="191" cy="361" rx="280" ry="94" transform="rotate(-36 191 361)" fill="url(#fauna-cosmos-nebula)" opacity=".56"/>
  <path d="M-11 489Q170 418 365 304T741 156 972 59M-24 501Q236 425 408 309T760 172 981 75" fill="none" stroke="#a480db" stroke-width="2" opacity=".22"/>
  ${dots(782, 104, 960, 540, '#e4e0fc', 1.74, .7)}
  ${dots(912, 34, 960, 540, '#a6caff', .85, .52)}
  ${stars.map(([x, y, radius], index) => starShape(x, y, radius, index % 3 ? '#d6ecff' : '#f5dbfc', '.62')).join('')}
  <ellipse cx="760" cy="148" rx="134" ry="126" fill="url(#fauna-cosmos-halo)"/>
  <g transform="rotate(-24 760 148)" fill="none">
    <ellipse cx="760" cy="148" rx="131" ry="33" stroke="#a98cde" stroke-width="17" opacity=".7"/>
    <ellipse cx="760" cy="148" rx="144" ry="39" stroke="#d6bcf0" stroke-width="2" opacity=".56"/>
  </g>
  <circle cx="760" cy="148" r="85" fill="url(#fauna-cosmos-planet)"/>
  <g clip-path="url(#fauna-cosmos-planet-clip)" transform="rotate(-20 760 148)">
    <path d="M665 101q40 28 92 10t100-1v25q-53-14-102 1t-90-13ZM656 151q54 6 110-4t92 8v20q-49-15-97-3t-105-3Z" fill="#9b539a" opacity=".47"/>
    <path d="M661 80q47 23 93 5t98 4v12q-48-19-100-3t-91-7ZM656 192q70 17 118-4t77-4v15q-49-8-84 8t-111-2Z" fill="#ffcaad" opacity=".65"/>
    <path d="M710 55q-54 52-15 113t138 15l11 45H672V61Z" fill="#6a4589" opacity=".39"/>
    <ellipse cx="789" cy="140" rx="24" ry="9" fill="#e1a2be" opacity=".7"/>
  </g>
  <circle cx="760" cy="148" r="84" fill="none" stroke="#ffd8d5" stroke-opacity=".33" stroke-width="2"/>
  <g transform="rotate(-24 760 148)" stroke-linecap="round" fill="none">
    <path d="M629 148a131 33 0 0 0 262 0" stroke="#c3a3e9" stroke-width="17"/>
    <path d="M616 148a144 39 0 0 0 288 0" stroke="#f0c8ec" stroke-width="2" opacity=".7"/>
    <path d="M633 153a129 26 0 0 0 251 2" stroke="#f3caef" stroke-width="3" opacity=".68"/>
  </g>
  <path d="M18 259q84-76 172-16l79 125" fill="none" stroke="#a2acdd" stroke-width="1.5" opacity=".34"/>
  <circle cx="118" cy="242" r="38" fill="url(#fauna-cosmos-moon)"/>
  <path d="M85 223q8 43 57 48a38 38 0 0 1-57-48Z" fill="#4655a3" opacity=".68"/>
  <circle cx="131" cy="229" r="8" fill="#b1d2f0" opacity=".48"/>
  <circle cx="102" cy="253" r="5" fill="#545ca3" opacity=".48"/>
  <path d="M0 508q137-38 274 32H0ZM960 487q-110-10-227 53h227Z" fill="#263866"/>
  <path d="M0 519q120-23 231 21H0ZM960 500q-79-7-168 40h168Z" fill="#1d2b52"/>
`;

function cosmosEffects(time) {
  const twinkle = stars.filter((_, index) => index % 3 !== 0).map(([x, y, radius], index) =>
    starShape(x, y, radius * (.8 + .23 * Math.sin(time * 2.1 + index)), '#f4edff', rounded(.31 + .25 * Math.sin(time * 2.1 + index))),
  ).join('');
  const progress = wrap(time + .63, 7);
  const trailX = 84 + progress * 319;
  const trailY = 70 + progress * 62;
  const trailOpacity = progress < 2.1 ? Math.sin(progress * Math.PI / 2.1) * .66 : 0;
  return `<g pointer-events="none">${twinkle}<path d="M${rounded(trailX - 67)} ${rounded(trailY - 13)}l67 13" stroke="#d6bffc" stroke-width="2" stroke-linecap="round" opacity="${rounded(trailOpacity)}"/><circle cx="${rounded(trailX)}" cy="${rounded(trailY)}" r="2.4" fill="#f8f2ff" opacity="${rounded(trailOpacity)}"/></g>`;
}

const polarIce = `
  <defs>
    <linearGradient id="fauna-polar-sky" x2=".15" y2="1">
      <stop stop-color="#243b6b"/><stop offset=".6" stop-color="#7d98be"/><stop offset="1" stop-color="#bad5dc"/>
    </linearGradient>
    <linearGradient id="fauna-polar-aurora" x2="0" y2="1">
      <stop stop-color="#aaefed" stop-opacity="0"/><stop offset=".62" stop-color="#7ad7e2" stop-opacity=".44"/><stop offset="1" stop-color="#9cf4dc" stop-opacity=".79"/>
    </linearGradient>
    <linearGradient id="fauna-polar-snow" x2="0" y2="1">
      <stop stop-color="#d9eeee"/><stop offset=".6" stop-color="#c3dee4"/><stop offset="1" stop-color="#9abbd8"/>
    </linearGradient>
  </defs>
  <path d="M0 0H960V540H0Z" fill="url(#fauna-polar-sky)"/>
  <ellipse cx="771" cy="115" rx="85" ry="85" fill="#e6f5ee" opacity=".13"/>
  <circle cx="771" cy="115" r="55" fill="#eff8ed"/>
  <path d="M0 56q178 49 324-13t317 3 332 17v52q-162 31-324-22-186-56-325 0T0 110Z" fill="url(#fauna-polar-aurora)"/>
  <path d="M0 113q121 22 281-12t262-2 277 36q67 6 140-7v20q-145 24-271-18-173-40-322-10T0 131Z" fill="#b5c0f3" opacity=".33"/>
  ${dots(188, 36, 960, 240, '#f6fbef', 1.4, .47)}
  <path d="M0 322 125 209 173 227 255 165 314 226 333 214 462 305 520 280 601 203 633 215 723 153 798 218 846 190 960 272V454H0Z" fill="#7496bb"/>
  <path d="m125 209 48 18 82-62 59 61-14 26-38-41-27 29-12-16-36 31-26-12ZM683 180l40-27 75 65 48-28 47 34-43-15-34 22-20 32-29-46-31 3-12-35-24 36-19-15Z" fill="#d9e7ee"/>
  <path d="m255 165 7 46 38 41 47 13-14-51-19 12ZM723 153l13 67 31-3 29 46 62 21-20-45-40-21Z" fill="#9ebcda"/>
  <path d="M0 332Q102 310 245 332t217 6q92-42 242-11t256-6v219H0Z" fill="#a8c9d8"/>
  <path d="M0 405Q145 343 329 387t291-14q161-49 340 12v155H0Z" fill="url(#fauna-polar-snow)"/>
  <path d="M0 482Q194 449 292 474t322 5q168-34 346 14v47H0Z" fill="#b0ccdf"/>
  <path d="M82 463 90 420 121 380 143 411 158 402 207 453 167 481ZM774 500l20-62 63-47 29 25 15-5 33 68-48 32Z" fill="#83b1d0"/>
  <path d="m121 380 22 31 15-9 49 51-61-11-17 18-47 3 8-43ZM857 391l29 25 15-5 33 68-61-16-26 16-62-12 9-29Z" fill="#e4f5f3"/>
  <path d="m121 380 8 80-47 3 8-43ZM857 391l-10 88-62-12 9-29Z" fill="#bddee8"/>
  <path d="M0 508Q121 478 269 540H0ZM960 507q-121-22-264 33h264Z" fill="#d4e8ed" opacity=".83"/>
  ${streaks([[243,462,25],[293,451,40],[473,511,43],[514,500,24],[601,435,55],[714,477,30],[912,518,20]], '#789dbc', 1.9)}
`;

const snowflakes = (() => {
  const random = randomFrom(321);
  return Array.from({ length: 41 }, () => [random() * 960, random() * 540, 12 + random() * 18, .9 + random() * 1.75, random() * tau]);
})();
function polarEffects(time) {
  const snow = snowflakes.map(([x, y, speed, radius, phase]) =>
    `<circle cx="${rounded(wrap(x + time * (speed / 2) + Math.sin(time * .7 + phase) * 9, 960))}" cy="${rounded(wrap(y + time * speed, 540))}" r="${rounded(radius)}" opacity="${rounded(.31 + .23 * Math.sin(phase))}"/>`,
  ).join('');
  const opacity = rounded(.15 + Math.sin(time * .67) * .055);
  return `<g fill="#fbffff" pointer-events="none">${snow}<path d="M0 91Q174 123 310 77T600 72 960 98" stroke="#c4ffeb" stroke-width="5" fill="none" opacity="${opacity}"/></g>`;
}

const volcanoLand = `
  <defs>
    <linearGradient id="fauna-volcano-sky" x2=".1" y2="1">
      <stop stop-color="#472d51"/><stop offset=".54" stop-color="#a85b68"/><stop offset="1" stop-color="#eba176"/>
    </linearGradient>
    <radialGradient id="fauna-volcano-halo"><stop stop-color="#ffbe78" stop-opacity=".71"/><stop offset="1" stop-color="#ff9460" stop-opacity="0"/></radialGradient>
    <linearGradient id="fauna-volcano-lava" x2=".26" y2="1">
      <stop stop-color="#ffce86"/><stop offset=".52" stop-color="#ff935e"/><stop offset="1" stop-color="#ee615c"/>
    </linearGradient>
  </defs>
  <path d="M0 0H960V540H0Z" fill="url(#fauna-volcano-sky)"/>
  <ellipse cx="698" cy="230" rx="289" ry="184" fill="url(#fauna-volcano-halo)"/>
  <circle cx="655" cy="136" r="67" fill="#ffc68d" opacity=".22"/>
  <circle cx="655" cy="136" r="50" fill="#ffd49e"/>
  <path d="M0 114Q174 91 315 139t299 21q137-39 346-6v29q-168-22-308 13t-309-16Q150 117 0 153Z" fill="#d78583" opacity=".31"/>
  <path d="M0 199q141-31 273 3t263 9q146-25 269 4t155 4v22q-113 3-244-16t-245 16q-108 16-238-14T0 234Z" fill="#ffc391" opacity=".26"/>
  <path d="m0 339 107-79 70 17 71-46 97 68 34 1 49-13 92 29 82-44 119-28 69-31 170 77v163H0Z" fill="#86516a"/>
  <path d="M0 367 104 288 167 285 201 268 284 336l87 23 96-27 69-44 89-32 94-109 34-3 35 16 49 76 51 52 72 28v224H0Z" fill="#493852"/>
  <path d="m719 147 8 56-38 67-54 27-99-9 89-32ZM753 144l35 16 49 76 51 52-50 28-52-34-31-62 18-54Z" fill="#664057"/>
  <path d="M703 112q-23-13-14-28 7-13 29-5-12-18 3-28 12-7 25-4-1-17 21-20 29-4 38 20 25-3 33 14 9 18-18 34-39 19-77 37-16-11-40-20Z" fill="#43314e" opacity=".75"/>
  <path d="M758 89q17-19 48-35 12 3 12 12-12 16-48 36Z" fill="#82556b" opacity=".62"/>
  <path d="M717 150q23-14 39-7l32 17-34-4-17 16Z" fill="#ee7461"/>
  <path d="m743 153 8 4-5 24 16 24-10 36 16 26-8 36 35 55-19 35 42 58-19 61-81 28-11-17 42-53-20-47 16-54-18-46 14-45-19-40 15-29-15-36Z" fill="#a04454"/>
  <path d="m743 153 8 4-10 24 14 24-10 36 17 27-8 36 35 53-21 40 38 58-16 50-70 35-12-5 52-61-19-52 16-54-18-46 8-40-17-40 16-32-12-33Z" fill="url(#fauna-volcano-lava)"/>
  <path d="m743 159-12 27 12 33-15 27 14 41-10 40 25 42-14 57 18 49-42 48" fill="none" stroke="#ffe7a8" stroke-width="3.5" stroke-linecap="round" opacity=".69"/>
  <path d="M0 445q142-50 281-28l119-27 93 23 83-15 90 31 60 41-32 70H0ZM815 470l-13-29 58-14 100-63v176H796Z" fill="#392e48"/>
  <path d="M0 498 92 455l83 3 65-22 80 18 93-17 191 23 80 80H0ZM960 455l-132 33-51 52h183Z" fill="#4c3752"/>
  <path d="M0 540l77-21 76 4 71 17ZM250 540l93-22 53 5 54-10 67 27ZM960 506l-84 9-91 25h175Z" fill="#674359"/>
  <path d="M29 487 55 457l65-16 30 25-51 30ZM158 512l33-26 55 8 19 26-70 7ZM861 489l-24-20 34-31 53-15 23 35-42 35Z" fill="#725064"/>
  <path d="m55 457 65-16 30 25-46 4-75 17ZM871 438l53-15 23 35-47-11-63 22Z" fill="#8f6271"/>
  ${streaks([[99,515,18],[295,489,36],[336,500,14],[499,480,29],[545,492,48],[677,461,21],[915,504,22]], '#bd777b', 1.6)}
`;

const sparks = (() => {
  const random = randomFrom(999);
  return Array.from({ length: 27 }, () => [random() * 960, random() * 380, 17 + random() * 26, .65 + random() * 1.9, random() * tau]);
})();

function volcanoEffects(time) {
  const cinders = sparks.map(([x, y, speed, radius, phase]) => {
    const height = wrap(y + time * speed, 410);
    const alpha = .48 * Math.min(1, height / 65, (410 - height) / 75);
    return `<circle cx="${rounded(wrap(x + time * 7 + Math.sin(time * 1.5 + phase) * 14, 960))}" cy="${rounded(523 - height)}" r="${rounded(radius)}" opacity="${rounded(alpha)}"/>`;
  }).join('');
  const glow = .12 + .07 * Math.cos(time * 2.8);
  return `<g fill="#ffc581" pointer-events="none">${cinders}<circle cx="742" cy="155" r="30" opacity="${rounded(glow)}"/><circle cx="748" cy="155" r="13" opacity="${rounded(glow)}"/></g>`;
}

export const environmentArt = {
  ocean: { background: coralReef, effects: time => risingBubbles(time, false) },
  abyss: { background: abyssFloor, effects: abyssEffects },
  cosmos: { background: cosmosSky, effects: cosmosEffects },
  arctic: { background: polarIce, effects: polarEffects },
  volcanic: { background: volcanoLand, effects: volcanoEffects },
};
