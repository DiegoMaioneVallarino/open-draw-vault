const blossomPetals = (count, centerX, centerY, shape, colors) =>
  Array.from({ length: count }, (_, index) =>
    `<path d="${shape}" transform="translate(${centerX} ${centerY}) rotate(${index * 360 / count})" fill="${colors[index % colors.length]}"/>`,
  ).join('');

function lavenderSpike(x, y, angle, size) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})">
    <path d="M0 3v-64" stroke="#698474" stroke-width="2.2" fill="none"/>
    <ellipse cy="-55" rx="5.2" ry="7.5" fill="#A18CD4"/>
    <ellipse cx="-4" cy="-47" rx="5.5" ry="8.1" transform="rotate(-29 -4 -47)" fill="#8874C2"/>
    <ellipse cx="4" cy="-45" rx="5.9" ry="8.3" transform="rotate(28 4 -45)" fill="#B9A1DF"/>
    <ellipse cx="-5.4" cy="-36" rx="6" ry="8" transform="rotate(-34 -5 -36)" fill="#A58BD7"/>
    <ellipse cx="5.1" cy="-34" rx="6.4" ry="8.1" transform="rotate(30 5.1 -34)" fill="#C9ADD9"/>
    <ellipse cx="-6" cy="-25" rx="6.2" ry="8.3" transform="rotate(-38 -6 -25)" fill="#8071B6"/>
    <ellipse cx="5.7" cy="-21" rx="6.5" ry="8.2" transform="rotate(35 5.7 -21)" fill="#9F89C9"/>
    <ellipse cx="-5.2" cy="-11" rx="5.5" ry="7.7" transform="rotate(-43 -5.2 -11)" fill="#8F7EBD"/>
    <path d="M2.4-57q-2-4-4.7-3m7.7 21q1.4-4.8 2.5-5.4m-15.4 3.1q-2.1 2.8-2 4.8" stroke="#DAC5EA" stroke-width="1.25" stroke-linecap="round" fill="none"/>
  </g>`;
}

function orchidBlossom(x, y, angle, size) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})">
    <path d="M-6-1C-3-12-20-20-15-32c4-10 17-13 24-4 7 10 3 20-1 36Z" fill="#D4A2DE"/>
    <path d="M-7 5c-16 4-32 7-34 20-1 9 13 16 23 10C-8 29-6 18 0 12Zm15 0c16 4 32 7 34 20 1 9-13 16-23 10C9 29 7 18 1 12Z" fill="#A86FBF"/>
    <path d="M-3 10C-14 19-35 19-47 6c-12-14-5-32 10-32 14 0 29 13 37 28 7-15 22-28 36-28 15 0 23 18 10 32C34 19 13 19 2 10Z" fill="#E3B3DF"/>
    <path d="M-46-12c6-12 24-7 40 12-13-9-26-14-40-12Zm92 0C40-24 22-19 6 0c13-9 26-14 40-12Z" fill="#F3CEEA"/>
    <path d="M-41-5C-26-6-15-2-4 5m-38 2c18-3 30-1 38 2m46-14C27-6 16-2 5 5m37 2C24 4 12 6 4 9" fill="none" stroke="#B77EC6" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M-9 3c3 2 4 6 8 6S5 5 9 3c10 3 13 16 5 20-5 2-9-2-14-2-7 0-10 5-16 2-7-4-2-17 7-20Z" fill="#A356A1"/>
    <path d="M-9 14c6-1 7 4 9 4 4 0 6-5 10-4-1 4-3 6-10 6-6 0-9-2-9-6Z" fill="#FFCB85"/>
    <path d="M-3 2c0-3 7-3 7 0v6h-7Z" fill="#FFF0D8"/>
    <path d="M-32 1h.5m6 3h.5m6 1h.5m37 0h.5m6-1h.5m6-3h.5" stroke="#AA6EB9" stroke-width="2.1" stroke-linecap="round"/>
  </g>`;
}

export const flowers = [
  {
    id: 'flower-sunflower', name: 'Girasol', group: 'Flores', color: '#EDB741',
    svg: `
      <path d="M100 147q1-46 4-81" fill="none" stroke="#6F9858" stroke-width="6" stroke-linecap="round"/>
      <path d="M101 120C92 91 62 89 51 92c9 23 25 34 50 28Z" fill="#739F60"/>
      <path d="M102 128c11-25 32-31 50-26-8 19-28 32-50 26Z" fill="#7DAA60"/>
      <path d="M100 119Q81 109 59 97m44 30 41-19m-61 4-10-2m52 7 5-8" stroke="#557D54" stroke-width="1.6" stroke-linecap="round" fill="none"/>
      ${blossomPetals(15, 105, 58, 'M-8-10C-19-22-11-43 0-49 11-43 19-22 8-10Z', ['#F4C74F', '#E6A43F', '#F1B544'])}
      <circle cx="105" cy="58" r="27.5" fill="#8F5D3E"/>
      <circle cx="105" cy="58" r="22.5" fill="#A87545"/>
      <circle cx="105" cy="58" r="15.5" fill="#8B583C"/>
      <path d="M105 43h.1m-9 3h.1m18 1h.1m-22 6h.1m32 1h.1m-15-4h.1m-9 3h.1m7 3h.1m-14 2h.1m24 2h.1m-12 2h.1m-6 3h.1m-5 4h.1m17-2h.1m10-1h.1m-16 7h.1m-1 5h.1" stroke="#D8A052" stroke-width="2.65" stroke-linecap="round"/>
    `,
  },
  {
    id: 'flower-poppy', name: 'Amapola', group: 'Flores', color: '#E96962',
    svg: `
      <path d="M93 147c12-42 2-52 10-78m-5 59c8-17 29-28 40-50" stroke="#6F9464" stroke-width="3.7" stroke-linecap="round" fill="none"/>
      <path d="M96 132c-9-14-18-24-27-27l5 9-16-2 7 8-15 1c11 9 33 11 46 11Z" fill="#7AA165"/>
      <path d="M103 119c7-16 20-19 34-19l-7 6 10 2-12 4 3 5c-10 5-19 4-28 2Z" fill="#87AD72"/>
      <path d="M137 81c-2-12 4-19 11-20 5 8 0 16-11 20Z" fill="#AE8369"/><path d="M137 82q2-11 8-13" stroke="#6F9464" stroke-width="1.8" fill="none"/>
      <path d="M104 69C92 65 63 51 64 33c0-12 21-19 35-13 14-7 42-4 46 12 4 14-17 31-41 37Z" fill="#CF5758"/>
      <path d="M103 66c-18 4-39-2-51-15-7-8-6-20 5-26 11-5 28 4 42 20 8-12 26-26 39-24 9 2 14 9 15 16 2 17-23 32-50 29Z" fill="#EE7263"/>
      <path d="M106 71c-23 6-54-4-59-21-2-8 7-13 16-9 13 6 24 5 35 8 14 3 28-4 47-7 12-2 15 11 5 18-11 9-29 13-44 11Z" fill="#E66358"/>
      <path d="M59 54c12 8 25 9 42 8m33-10c-7 6-20 10-27 10M72 31c8 3 16 8 21 15m41-18c-10 4-16 10-20 15" stroke="#F99175" stroke-linecap="round" stroke-width="2.3" fill="none"/>
      <path d="M89 51c6-9 24-9 30 0-1 5-8 8-15 8-7 0-12-2-15-8Z" fill="#634557"/>
      <path d="M91 50h1m8-4h1m8 1h1m7 5h1m-16-2h1m7 3h1" stroke="#AE7280" stroke-width="2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'flower-daisy', name: 'Margarita', group: 'Flores', color: '#F2EAD3',
    svg: `
      <path d="M96 148q-1-55 14-85" fill="none" stroke="#759F67" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M97 130c-13-21-34-26-43-24l10 8-9 1 13 6-5 3c10 5 23 8 34 6Z" fill="#8CAA73"/>
      <path d="M97 118c9-22 27-29 44-29l-7 6 3 3-10 3 2 5c-8 6-20 11-32 12Z" fill="#71985F"/>
      <path d="M96 128 64 112m35 4 33-22" stroke="#587C56" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      ${blossomPetals(13, 109, 55, 'M-5-7C-13-16-11-39 0-42 11-40 13-16 5-7Z', ['#FAF0DA', '#E5D9D7', '#FFF6E7'])}
      <circle cx="109" cy="55" r="17.5" fill="#E3AB4C"/><circle cx="109" cy="55" r="13.1" fill="#F5C852"/>
      <path d="M107 46h.1m6 4h.1m-10 2h.1m14 5h.1m-9-2h.1m-7 4h.1m11 3h.1m-7 3h.1" stroke="#D49B3F" stroke-width="2.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'flower-tulip', name: 'Tulipán', group: 'Flores', color: '#DB789F',
    svg: `
      <path d="M96 148q2-53 7-86" stroke="#6E9B63" stroke-width="6.2" stroke-linecap="round" fill="none"/>
      <path d="M94 140c-13-35-34-35-42-57 25 8 47 23 43 45l3 12Z" fill="#719960"/>
      <path d="M97 144c16-35 20-53 47-69-5 27-18 52-47 69Z" fill="#8CB76B"/>
      <path d="M94 138c-9-19-20-31-32-43m35 47q23-28 38-53" stroke="#648B59" stroke-width="1.7" stroke-linecap="round" fill="none"/>
      <path d="M69 35c16-12 21-20 33-18 12-1 23 8 31 19l-10 23H80Z" fill="#D47CA7"/>
      <path d="M68 28c16 5 22 16 32 22 8-11 21-24 36-28 5 24 1 47-10 56-10 11-31 15-44 2-10-9-15-27-14-52Z" fill="#DA7C9F"/>
      <path d="M98 81c-20-5-28-18-30-53 16 5 27 17 33 35 2 7 1 14-3 18Z" fill="#E590AA"/>
      <path d="M95 81c4-31 18-47 41-59 3 16 1 40-6 51-7 12-25 19-35 8Z" fill="#C96190"/>
      <path d="M104 73c8-21 16-35 28-44-1 21-11 38-28 44Z" fill="#EB8CA8"/>
      <path d="M75 37c2 14 8 26 14 32" stroke="#F3ACAA" stroke-width="2.7" stroke-linecap="round" fill="none"/>
    `,
  },
  {
    id: 'flower-lavender', name: 'Lavanda', group: 'Flores', color: '#A18BCE',
    svg: `
      <path d="M100 147C86 109 84 94 72 84m28 63c-1-26 0-63 3-75m-3 75c12-28 24-50 34-60" stroke="#6F9781" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M97 142q-17-19-35-21c5 11 18 17 35 21Zm2-12q-12-19-22-22c-1 9 8 17 22 22Zm5 9q14-20 30-23c-4 12-17 19-30 23Zm5-20q14-21 24-21c0 8-11 17-24 21Z" fill="#89AD94"/>
      ${lavenderSpike(72, 87, -24, 0.84)}
      ${lavenderSpike(103, 78, 5, 1.04)}
      ${lavenderSpike(134, 90, 23, 0.79)}
      <path d="M98 145q-1-15 4-31m0 32q15-19 25-22m-30 18q-7-7-24-14" fill="none" stroke="#A4B79D" stroke-width="1.6" stroke-linecap="round"/>
    `,
  },
  {
    id: 'flower-orchid', name: 'Orquídea mariposa', group: 'Flores', color: '#D6A1D6',
    svg: `
      <path d="M100 147c-7-31-4-65 12-83 9-10 17-11 27-11m-38 40c-8-11-18-15-26-20" stroke="#618666" stroke-width="3.6" stroke-linecap="round" fill="none"/>
      <path d="M100 146c-22-30-38-39-65-35 10 17 28 31 65 35Z" fill="#668E70"/>
      <path d="M100 148c13-28 34-36 60-34-11 21-35 33-60 34Z" fill="#7AA27A"/>
      <path d="M98 143c-10-21-21-23-31-24 3 14 13 19 31 24Z" fill="#95AE79"/>
      <path d="M99 145q-18-15-53-28m57 28q28-12 48-24" fill="none" stroke="#516F5C" stroke-width="1.7" stroke-linecap="round"/>
      ${orchidBlossom(73, 75, -26, 0.63)}
      ${orchidBlossom(127, 49, 15, 0.87)}
      <path d="M106 116q1-7 6-12" fill="none" stroke="#6F9474" stroke-width="2.1" stroke-linecap="round"/>
      <ellipse cx="113" cy="103" rx="4" ry="5" fill="#BF8DC0" transform="rotate(32 113 103)"/>
    `,
  },
  {
    id: 'flower-hibiscus', name: 'Hibisco', group: 'Flores', color: '#F09A70',
    svg: `
      <path d="M92 147c6-31 7-53 17-72m-14 49q-9-14-25-20m27 27q14-12 37-13" stroke="#698F65" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M94 125c-19-25-27-31-49-30l7 6-6 4 9 4-3 6c12 11 28 13 42 10Z" fill="#7EA36C"/>
      <path d="M98 133c13-20 36-28 53-24l-3 5 7 1-8 5 5 5c-17 12-35 14-54 8Z" fill="#8CAF70"/>
      <path d="M91 124q-14-11-38-22m47 30 45-14" stroke="#60815B" stroke-width="1.7" stroke-linecap="round" fill="none"/>
      <path d="M107 61C83 49 89 20 108 14c19-6 44 3 42 21-1 12-18 24-43 26Z" fill="#E88462"/>
      <path d="M111 65C85 55 67 60 55 47 43 32 57 18 75 21c20 2 30 14 36 44Z" fill="#F7AB76"/>
      <path d="M112 61c13-22 35-28 48-15 18 15 11 34-4 39-11 4-30-6-44-24Z" fill="#EF986C"/>
      <path d="M107 62C84 46 68 56 62 69c-8 19 5 35 23 33 15-2 25-22 22-40Z" fill="#EF946A"/>
      <path d="M108 62c-13 15-15 36 0 44 18 11 38-4 38-19-1-16-22-25-38-25Z" fill="#F5A478"/>
      <path d="M105 60c-6-15-18-24-32-29m37 30c-8-19 7-30 18-38m-17 41q20-14 35-9m-41 12Q83 77 81 91m29-22q3 16 20 26" stroke="#DC785D" stroke-width="2.2" stroke-linecap="round" fill="none" opacity=".82"/>
      <path d="M100 56c8-8 22-1 21 8s-12 14-22 7c-5-3-4-11 1-15Z" fill="#B85862"/>
      <path d="M110 65q19-12 44-34" stroke="#E3AC56" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M132 48l-1-7m6 2 2-7m3 2 3-7m0 6 8-1m-7 0 1-10m4 6 9-1m-6-2 3-6" stroke="#F3CA71" stroke-width="2" stroke-linecap="round"/>
      <path d="M131 41h.1m8-5h.1m6-5h.1m2-5h.1m6 10h.1m7-5h.1m-3-8h.1" stroke="#F8DC83" stroke-width="4.4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'flower-water-lily', name: 'Nenúfar', group: 'Flores', color: '#E2A4C7',
    svg: `
      <path d="M21 127c0-14 25-24 53-24 19 0 38 5 44 15l-29 4 31 4c-3 13-24 22-52 22-28 0-47-9-47-21Z" fill="#5D907B"/>
      <path d="M27 124c13-17 52-19 77-7l-20 6 26 4c-14 12-57 19-83-3Z" fill="#7FB184"/>
      <path d="M105 130c6-13 31-21 60-20l-14 12 28-8c22 9 11 21-1 26-18 9-55 10-73-10Z" fill="#6B9C80"/>
      <path d="M41 127c18-7 36-8 45-5m-28 13q16-10 29-11m46 12q19-13 37-14" stroke="#51836F" stroke-width="1.6" stroke-linecap="round" fill="none"/>
      <path d="M114 128c-24-1-45-9-59-33 18-4 38 0 55 12-10-17-10-37 2-55 12 11 18 29 16 49 13-15 30-22 50-19-4 17-24 42-49 46Z" fill="#CF83B1"/>
      <path d="M111 127c-19-8-30-23-32-44 18 1 30 10 39 26-2-18 7-38 22-46 6 20 3 32-7 47 13-8 27-9 41-5-9 20-41 31-63 22Z" fill="#E2A1C4"/>
      <path d="M114 129c-17-4-28-17-27-35 20 7 24 18 33 25 5-10 15-22 33-27 0 22-18 38-39 37Z" fill="#F1BBD6"/>
      <path d="M117 122c-9-8-11-19-6-29 8 5 13 14 13 21 3-6 7-10 13-12 0 10-11 19-20 20Z" fill="#F4DBDE"/>
      <path d="M116 108c0-3 4-6 7-5 5 0 7 4 6 8-3 3-10 2-13-3Z" fill="#E9BA65"/>
      <path d="M70 102q14 15 35 19m46-6q-11 8-24 11" stroke="#F6C7D9" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    `,
  },
];
