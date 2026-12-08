const mammals = 'Mamíferos';
const birds = 'Aves';
const reptiles = 'Reptiles';
const amphibians = 'Anfibios';
const fish = 'Peces';
const invertebrates = 'Invertebrados';

export const animals = [
  {
    id: 'lion', name: 'León', group: mammals, color: '#D97439',
    svg: `
      <path d="M58 90C29 91 27 79 29 65c2-11-3-17-10-18" fill="none" stroke="#BF6736" stroke-width="6" stroke-linecap="round"/>
      <path d="M5 48c3-8 12-13 21-10 5 2 6 9 1 13-6 5-15 4-22-3Z" fill="#83402D"/>
      <path d="M66 115h15v29h-7c-5 0-8-3-8-8Zm49-4h16v33h-8c-5 0-8-3-8-8Z" fill="#CD7337"/>
      <path d="M52 76c12-10 33-12 51-7l30 8 1 37c-18 13-52 17-75 6-13-6-16-18-14-27 1-7 3-12 7-17Z" fill="#E88F3E"/>
      <path d="M49 104c21 14 51 17 82 5l2 10c-25 13-67 15-84-6Z" fill="#DB7834"/>
      <path d="M58 102h18v40c0 4-2 6-6 6H57c-5 0-7-5-3-9l4-4Zm51 1h19v39c0 4-2 6-6 6h-15c-5 0-7-5-3-9l5-4Z" fill="#EC9643"/>
      <path d="M60 143h13m39 0h13" stroke="#CB7035" stroke-width="2" stroke-linecap="round"/>
      <path d="M114 34c11-13 34-15 48-3 17 5 27 17 27 31 6 16 1 33-10 44-6 15-20 24-37 24-19 1-35-9-42-24-12-10-15-27-10-39-1-15 10-28 24-33Z" fill="#A84D31"/>
      <path d="M93 64c9-13 18-14 29-18l-1 67c-15-6-28-16-31-27-2-8-1-15 3-22Z" fill="#C65C32"/>
      <path d="M119 47c-5-9 0-18 9-18 8 0 13 8 11 14m22 1c0-8 7-13 13-10 7 3 7 13 1 18" fill="#F0A34F"/>
      <path d="M125 43a5 5 0 1 1 9-3m34 4a4 4 0 1 1 6 4" stroke="#BD623B" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M117 65c0-15 11-25 28-25 18 0 32 11 33 27l1 12c0 18-13 30-31 30-18 0-32-12-32-28Z" fill="#F5AE55"/>
      <path d="M145 43c18 0 32 10 33 25l1 10c0 17-10 28-27 30 9-6 14-17 14-29 0-15-6-27-21-36Z" fill="#F9C773"/>
      <path d="M130 83c7-6 13-6 19-2 6-4 15-4 20 2 7 10-6 19-20 18-15 0-26-8-19-18Z" fill="#FFE1A0"/>
      <circle cx="135" cy="69" r="3" fill="#39262D"/><circle cx="164" cy="69" r="3" fill="#39262D"/>
      <path d="M143 78h12c2 0 3 2 1 4l-5 4h-4l-5-4c-1-2-1-4 1-4Z" fill="#472A32"/>
      <path d="M149 85v5m-7 1c2 4 6 3 7-1 2 4 6 5 8 1" stroke="#7B4037" stroke-width="1.6" stroke-linecap="round" fill="none"/>
      <path d="m128 86-6-2m6 7-6 1m47-6 6-2m-6 7 6 1" stroke="#9D5234" stroke-width="1.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'elephant', name: 'Elefante', group: mammals, color: '#9281C4',
    svg: `
      <path d="M35 82c-13 3-18 13-17 22" fill="none" stroke="#6E609E" stroke-width="4" stroke-linecap="round"/>
      <path d="M17 101c-5 3-6 8-5 12 5-1 9-4 9-10Z" fill="#564979"/>
      <path d="M47 114h20v32H47Zm64-1h19v33h-19Z" fill="#7564A7"/>
      <path d="M41 62c15-16 48-20 77-8 19 8 27 29 20 49-9 22-37 27-67 25-32-2-48-16-48-35 0-12 6-23 18-31Z" fill="#9584CC"/>
      <path d="M35 104h25v38c0 3-2 6-6 6H39c-3 0-6-3-6-6Zm64 1h26v37c0 3-3 6-6 6h-15c-3 0-6-3-6-6Z" fill="#A08ED3"/>
      <path d="M39 146v-4m6 4v-4m59 4v-4m6 4v-4" stroke="#C4B6EA" stroke-width="2" stroke-linecap="round"/>
      <path d="M113 55c12-14 38-17 53 0 13 15 10 39 7 53-1 8 2 14 8 14 4 0 6-4 6-9 0-5 8-7 10-2 3 13-5 24-18 24-17 0-24-15-23-30-16 9-39 5-48-9-8-14-6-29 5-41Z" fill="#A89AD9"/>
      <path d="M175 74c3 11 1 25-1 34-1 6 0 11 3 13-10-1-11-14-8-25l2-17Z" fill="#BFACE7"/>
      <path d="M154 98c9-1 14-6 17-13 0 11-4 19-15 22Z" fill="#FFF2CD"/>
      <path d="M109 53c-14-8-27 2-27 20 0 19 14 39 29 40 13 1 21-10 21-27 0-15-9-28-23-33Z" fill="#7C6CB1"/>
      <path d="M107 64c-10-5-17 1-16 12 1 12 9 27 20 30 8 1 14-7 14-17 0-11-7-22-18-25Z" fill="#B19DDA"/>
      <path d="M133 52c3-8 9-13 19-14" stroke="#7664A9" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="152" cy="75" r="3.5" fill="#322848"/><circle cx="153.1" cy="73.9" r="1" fill="#FFF7EE"/>
      <path d="M161 106l8 2m-8 5 8 2" stroke="#8A77BC" stroke-width="2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'giraffe', name: 'Jirafa', group: mammals, color: '#E1A645',
    svg: `
      <path d="M56 86c-17 2-25 14-29 25" stroke="#C07C36" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M29 106c-7 1-10 7-8 14 7-2 11-7 8-14Z" fill="#7A4632"/>
      <path d="M59 112h10l-3 38h-9Zm46-3h10l3 41h-9Z" fill="#C88A38"/>
      <path d="M69 109h10l-2 42H66Zm47-1h11l-1 43h-11Z" fill="#F1B74F"/>
      <path d="M57 145h10v6H57Zm9 0h11v6H66Zm43 0h9v6h-9Zm6 0h11v6h-11Z" fill="#694333"/>
      <path d="M119 84c-4-19-2-40 5-58l12 4-8 62Z" fill="#875234"/>
      <path d="M49 103c0-12 10-20 28-20l25 2c9 0 11-4 14-15l9-39 17 5-7 59c-2 19-15 29-39 29H75c-16 0-26-6-26-21Z" fill="#F0B953"/>
      <path d="m52 94 10-7 10 1 4 9-7 8-18-1Zm25 16 9-9 13 3 3 11-5 8H83Zm25-24 10-3 7 9-4 10-12-2-5-7Zm19 20 12-4-3 10-9 8-8-1-1-7Zm-4-38 4-13 10 3 4 10-7 10-12-2Zm9-20 1-10 12 1 1 10-8 6Z" fill="#AA6433"/>
      <path d="M128 29l-1-15m13 14 3-15" stroke="#965D38" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="127" cy="12" rx="5" ry="3.6" fill="#704332"/><ellipse cx="143" cy="12" rx="5" ry="3.6" fill="#704332"/>
      <path d="M131 32c-9-12-19-12-24-7 3 8 11 13 21 13" fill="#DDA24B"/>
      <path d="M118 29l10 6" stroke="#BE7040" stroke-width="2" stroke-linecap="round"/>
      <path d="M126 30c6-8 21-8 28-1l9 10c4 5 2 11-4 14-11 5-29 1-35-6-5-6-4-12 2-17Z" fill="#FFD273"/>
      <path d="M151 40c6-3 13-3 16 2 3 5-3 10-9 12-5 1-9-1-10-4-1-4 0-7 3-10Z" fill="#E9A44C"/>
      <circle cx="141" cy="36" r="2.7" fill="#462D31"/><path d="M162 44h1" stroke="#754634" stroke-width="2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'zebra', name: 'Cebra', group: mammals, color: '#56536B',
    svg: `
      <path d="M48 77c-15 4-22 13-26 24" fill="none" stroke="#51495E" stroke-width="4" stroke-linecap="round"/>
      <path d="M22 97c-6 0-10 6-10 12 8-1 12-5 10-12Z" fill="#333044"/>
      <path d="M49 106h13l-2 41H48Zm53-1h13l4 42h-12Z" fill="#BBB7C5"/>
      <path d="M58 109h13l-2 38H56Zm57-2h14l-3 40h-12Z" fill="#FAF0DE"/>
      <path d="M48 141h12v7H48Zm8 0h13v7H56Zm51 0h12v7h-12Zm7 0h12v7h-12Z" fill="#40394E"/>
      <path d="M56 126h14v6H57Zm58-2h13v6h-13Z" fill="#494458"/>
      <path d="M105 77c4-28 17-48 39-52l3 19-17 39Z" fill="#3E374D"/>
      <path d="M42 77c14-16 47-19 66-9l22-27 15 13-8 41c-3 17-16 27-36 27H68c-21 0-34-11-34-26 0-8 3-14 8-19Z" fill="#FFF5E6"/>
      <path d="M43 77c-5 11-1 22 12 29l4 14c-8-2-16-6-20-12-6-8-6-22 4-31Zm11-8 10-2c-4 12 2 22 9 29l5 25h-9l-5-19c-11-11-16-20-10-33Zm18-5 9-1c-4 14 1 23 11 31l4 28h-9l-4-23C72 90 68 79 72 64Zm18 0 10 1c-3 10 3 20 12 26l3 29-9 2-2-25c-10-8-18-18-14-33Zm21 1 6-7c1 11 9 18 23 23l-2 9c-15-7-24-13-27-25Zm13-16 7-9 13 13-2 12Z" fill="#3E394F"/>
      <path d="M134 42c-8-5-12-14-10-23 8 2 14 10 14 19m7 2c-2-8 2-19 9-21 4 8 0 15-4 22" fill="#F7EDDA" stroke="#4D455A" stroke-width="3" stroke-linejoin="round"/>
      <path d="M132 38c9-8 22-6 29 0l23 22-4 12-15 3-24-10c-10-4-16-15-9-27Z" fill="#FFF5E6"/>
      <path d="M135 35l9-3c3 4 6 11 8 17l-5 17-7-3 4-14Zm16-3 9 5 5 15-6 4-4-13Zm-5 35 6-8 11 3-4 10Z" fill="#3E394F"/>
      <path d="M172 51l13 10c5 5 1 12-5 14l-15 1-5-8 4-9Z" fill="#645771"/>
      <path d="M175 63h3" stroke="#2E263B" stroke-width="2" stroke-linecap="round"/><circle cx="154" cy="49" r="2.6" fill="#2D2637"/>
    `,
  },
  {
    id: 'flamingo', name: 'Flamenco', group: birds, color: '#EB7F92',
    svg: `
      <path d="M83 102l-2 20 21 18m-2-1 11-2" fill="none" stroke="#C9657D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M104 101l-1 24-9 23m0 0h16" fill="none" stroke="#EA9AA2" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M115 97c23-3 26-16 15-29l-8-9c-9-9-9-19-3-28 6-7 17-9 26-3" fill="none" stroke="#EC8295" stroke-width="15" stroke-linecap="round"/>
      <path d="M119 30c8-8 19-8 28-2" stroke="#FAA4AE" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M122 89c-11-13-28-11-44-11l-36-7c2 8 11 15 20 18l-18 2c9 7 18 8 27 9 8 12 31 15 48 9 11-3 12-13 3-20Z" fill="#F395A3"/>
      <path d="M58 82c15 4 26-1 42 2 11 2 15 8 13 14-3 9-19 7-29 1L70 90 56 87Z" fill="#DF667F"/>
      <path d="M68 87c9 3 17 4 26 2m-19 4c9 3 15 5 23 3" fill="none" stroke="#F7A1AD" stroke-width="2" stroke-linecap="round"/>
      <path d="M137 25c10-8 24-3 27 6 3 9-2 16-10 17-9 1-17-5-18-12-1-4-1-8 1-11Z" fill="#F89DA9"/>
      <path d="M158 29c10-2 18 5 20 14 2 5 0 10-4 13l-8-10c-8-2-10-8-8-17Z" fill="#F5BCAB"/>
      <path d="M173 38c7 4 9 12 4 18-4 5-8 6-11 5l3-10 1-6Z" fill="#473547"/>
      <circle cx="153" cy="32" r="2.7" fill="#472D3D"/><circle cx="153.8" cy="31.3" r=".7" fill="white"/>
    `,
  },
  {
    id: 'rhino', name: 'Rinoceronte', group: mammals, color: '#8A9D8E',
    svg: `
      <path d="M40 79c-11 1-17 10-15 23" stroke="#6B806F" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M23 100c-5 4-4 8-2 12 5-3 7-8 5-12Z" fill="#5D7068"/>
      <path d="M58 107h19v33H56Zm45 0h20l1 33h-20Z" fill="#72897B"/>
      <path d="M45 65c17-15 46-21 74-13 23 7 31 22 25 40-6 21-28 29-58 31-29 1-52-7-55-24-3-13 2-24 14-34Z" fill="#91A594"/>
      <path d="M32 94c24 26 74 28 102 4-6 16-25 26-52 26-25 0-49-7-50-30Z" fill="#809785"/>
      <path d="M44 101h23v36c0 4-3 7-7 7H47c-4 0-7-3-7-7Zm70 0h23v36c0 4-3 7-7 7h-12c-4 0-7-3-7-7Z" fill="#9CB09D"/>
      <path d="M47 143v-4m6 4v-4m65 4v-4m6 4v-4" stroke="#667B6C" stroke-width="2" stroke-linecap="round"/>
      <path d="M115 72c-8-9-14-17-9-23 6-6 17 3 16 17m7-2c-1-10 5-16 12-15 5 6 0 13-6 18" fill="#849984"/>
      <path d="M114 71c9-11 24-13 34-7l14 10 21 3c9 4 10 16 4 22-7 7-18 12-30 12-18 0-35-6-43-16-6-8-5-17 0-24Z" fill="#A0B29E"/>
      <path d="M158 76c7-8 11-17 13-26 6 8 9 18 7 26l-6 6Z" fill="#F6DB9F"/>
      <path d="M146 73l4-13 8 13Z" fill="#E5C793"/>
      <path d="M168 91c5-4 14-6 20-5 4 6 2 10-2 14-7 6-15 9-23 10-2-9 0-15 5-19Z" fill="#B1C1A7"/>
      <circle cx="144" cy="82" r="3" fill="#34423D"/><path d="M181 91h2" stroke="#5D7464" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M105 66c-7 7-8 23-4 31" fill="none" stroke="#7E9480" stroke-width="2.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'panda', name: 'Panda gigante', group: mammals, color: '#555263',
    svg: `
      <ellipse cx="87" cy="103" rx="54" ry="36" fill="#E7DCD1"/>
      <path d="M37 90c11-19 25-24 41-24 0 13-7 24-14 32-4 7-5 14-3 34H47c-8 0-14-5-14-13V99Zm65-14c20 0 34 11 38 28l2 30h-24c-7 0-12-4-12-11l2-17Z" fill="#3B394A"/>
      <circle cx="113" cy="52" r="17" fill="#3B394A"/><circle cx="159" cy="48" r="16" fill="#3B394A"/>
      <ellipse cx="139" cy="75" rx="40" ry="33" fill="#FFF6E6"/>
      <path d="M109 74c4-9 12-13 19-10 7 4 3 13-4 18-7 5-17 0-15-8Zm40-7c6-5 15-4 20 4 4 8-1 14-8 13-8-1-18-11-12-17Z" fill="#51495C"/>
      <path d="M132 81c3-3 11-3 14 0 1 3-3 7-7 7-4 0-8-4-7-7Z" fill="#3A3143"/>
      <circle cx="122" cy="71" r="2.3" fill="#FFF6E6"/><circle cx="157" cy="71" r="2.3" fill="#FFF6E6"/>
      <path d="M139 88v4m-6 0c2 3 4 4 6 0 2 4 5 4 7 0" fill="none" stroke="#6F5765" stroke-width="1.8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'fox', name: 'Zorro rojo', group: mammals, color: '#E07640',
    svg: `
      <path d="M79 107C46 117 25 109 14 75c18 14 39 5 52 11 9 5 14 13 13 21Z" fill="#DF703C"/>
      <path d="M38 85c-9 0-17-3-24-10 4 14 11 23 20 30 2-6 6-10 11-13Z" fill="#FFE8CA"/>
      <path d="M71 112h12l-3 31H67Zm49 0h11v31h-12Z" fill="#75433A"/>
      <path d="M58 96c9-13 29-19 50-16l30-9c20 5 20 29 8 41-13 14-50 14-73 8-13-3-20-16-15-24Z" fill="#E98442"/>
      <path d="M77 109h13l-2 34H73Zm54-1h14l-2 35h-13Z" fill="#FA9B50"/>
      <path d="M73 134h16l-1 9H72Zm57 0h13v9h-14Z" fill="#674037"/>
      <path d="M117 73c-1-15 0-31 7-43 11 7 19 18 21 32m1-4c7-12 15-19 25-23 5 14 3 28-2 38" fill="#E78340"/>
      <path d="M124 60c-1-7 0-16 2-21 8 7 12 14 13 22m15 1c3-6 8-13 14-17 2 8 1 15-1 21" fill="#A94738"/>
      <path d="M122 62c11-7 32-8 45 2l24 17-11 13-20 9c-22 1-38-7-44-22-3-8-1-14 6-19Z" fill="#F39952"/>
      <path d="M118 80c13 1 25 11 36 13 9-9 24-13 36-12l-9 13-21 11c-16 1-35-7-42-25Z" fill="#FFE7CC"/>
      <path d="M186 78l7 4-5 5-6-2Z" fill="#57343A"/><path d="M157 76c2-2 5-2 7 0" fill="none" stroke="#53313A" stroke-width="2.7" stroke-linecap="round"/>
    `,
  },
  {
    id: 'penguin', name: 'Pingüino emperador', group: birds, color: '#55546F',
    svg: `
      <path d="M60 95c-9 8-14 34-5 36l16-13Z" fill="#3F435C"/>
      <path d="M83 133h13l-1 13H74c-3-6 2-11 9-13Zm29 0h12l-1 13H102c-4-5 3-12 10-13Z" fill="#E19D47"/>
      <path d="M90 47c10-12 33-11 44 3 7 8 7 19 4 29-3 11 2 23-1 39-3 15-18 22-37 22-24 0-43-12-43-30 0-19 18-25 22-41 3-11 6-17 11-22Z" fill="#3F445F"/>
      <path d="M92 82c9-7 31-10 39-1 6 9 9 24 6 38-4 13-15 19-29 20-19 1-30-9-31-21-1-14 6-28 15-36Z" fill="#FFF0D8"/>
      <path d="M115 49c15 4 19 14 17 25-6 5-13 7-18 6-13-4-16-18 1-31Z" fill="#F3C263"/>
      <path d="M130 59l28 10c-8 5-18 7-29 5Z" fill="#EDAA54"/>
      <path d="M131 55a2.7 2.7 0 1 0 1 5 2.7 2.7 0 0 0-1-5Z" fill="#252639"/>
      <path d="M88 85c-14 3-26 15-27 27-1 9 7 11 13 7 9-7 16-21 14-34Z" fill="#555A76"/>
    `,
  },
  {
    id: 'macaw', name: 'Guacamayo rojo', group: birds, color: '#EA7259',
    svg: `
      <path d="M92 104c-7 13-15 32-42 48 9-17 18-37 26-53Zm9 4c-5 22-8 31-25 46 1-18 8-37 16-50Z" fill="#4B76A7"/>
      <path d="M98 112l-1 13h13m10-14 1 12h11" fill="none" stroke="#755651" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M73 99c-1-14 9-30 19-41 8-10 11-23 19-30 10-9 26-10 37-3 14 11 16 26 9 38-6 10-23 13-26 21-7 20-20 31-40 31-10 0-17-5-18-16Z" fill="#E66654"/>
      <path d="M88 78c11-14 29-18 36-9 8 11-7 34-23 42-14 7-28 3-28-7 0-9 7-18 15-26Z" fill="#EAB75A"/>
      <path d="M91 91c8-4 20-12 27-8-2 10-17 24-31 28-9 2-14-1-13-6 3-7 12-12 17-14Z" fill="#5D8EB8"/>
      <ellipse cx="139" cy="43" rx="13" ry="14" fill="#FFECDA"/>
      <path d="M149 37c22-3 34 11 27 26-5-3-10-6-18-6-6 0-11-7-9-20Z" fill="#F3CD9D"/>
      <path d="M157 55c6 0 10 1 15 4-2 6-7 9-13 8-6-1-9-7-7-12Z" fill="#493348"/>
      <circle cx="140" cy="42" r="3.5" fill="#403043"/><path d="M126 47l8 2m-8 2 8 2" stroke="#CD8078" stroke-width="1.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'turtle', name: 'Tortuga verde', group: reptiles, color: '#6C9F83',
    svg: `
      <path d="M57 101c-12 18-23 20-32 18 4-9 11-16 22-22Zm60 9c14 6 25 20 22 29-12 0-25-11-36-23Z" fill="#557D6C"/>
      <path d="M122 83c13-16 31-24 43-19 11 5 16 12 12 20-4 9-16 13-37 11Z" fill="#90B68A"/>
      <path d="M31 99c5-25 25-44 54-46 26-3 48 12 60 36-6 16-27 25-55 26-28 2-50-3-59-16Z" fill="#548274"/>
      <path d="M36 93c6-21 27-37 50-38 23-2 46 10 56 33-9 10-29 16-55 17-24 1-44-3-51-12Z" fill="#7AA482"/>
      <path d="M53 70l12-8 12 12-9 15-17-1-6-6m37-24 15 0 10 13-10 15-21-2 3-11m26 14 10-13 10 3 10 13-12 8-17-2M52 91l14 2 5 11m11-15 16 1 4 13" fill="none" stroke="#436D62" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M102 104c10 6 9 11 0 23-10 13-25 19-36 17-3-9 13-32 26-40 4-2 7-2 10 0Z" fill="#8BB18A"/>
      <circle cx="162" cy="74" r="3" fill="#344B49"/><path d="M170 82h6" stroke="#547C69" stroke-width="1.8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'crocodile', name: 'Cocodrilo del Nilo', group: reptiles, color: '#668D67',
    svg: `
      <path d="M38 92l6-18 13 11 10-14 13 10 12-13 14 13 11-12 13 14" fill="#496F59"/>
      <path d="M63 105c-24 1-42-4-55-18 2 20 19 33 46 34l17-9Z" fill="#60866A"/>
      <path d="M65 115l-7 15h20l6-14m36-5 4 19h20l-1-16" fill="#476F5B"/>
      <path d="M44 95c23-13 55-16 84-12 10-18 24-22 36-11l10 9 15 1c10 0 12 13 3 17l-30 3 1 10c-10 9-35 10-57 10H66c-20 0-28-13-22-27Z" fill="#7FA170"/>
      <path d="M61 109c25 3 45 2 64-4 17-5 25-12 67-14 5 0 4 5 0 8l-28 4c-5 11-28 17-54 17H69Z" fill="#C4CA80"/>
      <path d="M72 108c7-7 22-4 25 1 3 7-9 18-9 18h10v7H77c-7 0-10-4-7-10l5-10m44-7c7-6 20-4 23 3 3 7 0 16 0 16h9v8h-18c-5 0-9-4-9-8l1-11" fill="#6D956B"/>
      <circle cx="154" cy="80" r="4" fill="#D7D78D"/><ellipse cx="155" cy="80" rx="1.6" ry="2.8" fill="#304D40"/>
      <path d="M179 88h2m8-1h2" stroke="#456A51" stroke-width="2" stroke-linecap="round"/>
      <path d="M156 96c12 2 25 1 37-2" stroke="#466B54" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="m165 98 3 4 4-4m9-1 3 4 3-5" fill="#FFF2CF"/>
      <path d="M67 93h1m9-2h1m13 0h1m8 3h1m16-3h1" stroke="#547C61" stroke-width="3.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'frog', name: 'Rana arbórea', group: amphibians, color: '#7CB563',
    svg: `
      <path d="M97 108c-10 12-21 25-37 28H32c-5 0-5-6 1-7l21-2 10-19Z" fill="#5D9461"/>
      <path d="M138 105c1 12 9 25 22 27h16m-14 0 11-7m-11 7 11 6" fill="none" stroke="#5B9360" stroke-width="5" stroke-linecap="round"/>
      <path d="M47 104c1-24 22-40 49-40 15 0 25 4 33 13 12 11 10 32-7 42-18 11-50 8-67 0-6-3-9-8-8-15Z" fill="#8DBA65"/>
      <ellipse cx="72" cy="106" rx="29" ry="20" transform="rotate(-21 72 106)" fill="#70A05D"/>
      <path d="M115 65c0-9 7-16 15-16 9 0 14 6 15 14 12-7 25-1 25 9 0 4-2 7-3 9 10 19-8 32-30 32-22 0-39-10-39-24 0-11 8-20 17-24Z" fill="#9FCC70"/>
      <path d="M102 91c15 7 40 11 65-4 3 15-13 26-30 26-16 0-30-8-35-22Z" fill="#E1D991"/>
      <circle cx="132" cy="63" r="8" fill="#E9AC55"/><circle cx="158" cy="70" r="6.3" fill="#E9AC55"/>
      <path d="M129 61h6m20 8h6" stroke="#3A4838" stroke-width="3" stroke-linecap="round"/>
      <path d="M118 102c1 16 11 29 23 34m0 0h13m-13 0 9-7m-9 7 9 5" fill="none" stroke="#82AA63" stroke-width="5" stroke-linecap="round"/>
      <path d="M151 89c7 1 12 0 17-3" fill="none" stroke="#648A56" stroke-width="1.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'clownfish', name: 'Pez payaso', group: fish, color: '#E77B51',
    svg: `
      <path d="M50 80c-12-16-27-23-41-23l9 28-9 29c15-1 29-9 40-24Z" fill="#DA6749"/>
      <path d="M16 61c5 8 9 16 9 25s-4 17-10 25l-6 3 9-29-9-28Z" fill="#6A444B"/>
      <path d="M70 68c4-18 17-30 37-34 11 7 16 17 12 28m-32 46c5 14 22 18 37 20 3-10-3-17-9-23" fill="#C66148"/>
      <path d="M42 76c12-12 27-19 56-20 39-2 76 13 84 29 8 15-26 33-66 35-28 2-58-3-74-20-8-8-8-17 0-24Z" fill="#F29854"/>
      <path d="M52 68c-10 14-11 27-2 40-7-5-12-11-13-16-3-6-1-14 5-18Zm28-9c-13 15-16 35-1 57l-13-3c-13-21-14-35-2-50Zm51-1c-13 18-19 38-7 61l-19 1c-12-24-9-44 4-64Z" fill="#5D4650"/>
      <path d="M75 61c-10 18-12 35 1 55l-9-2c-11-18-13-33-3-50Zm49-3c-10 17-16 38-6 62l-13 1c-11-24-7-45 4-65Z" fill="#FFF3DA"/>
      <path d="M117 87c-11-8-24-4-26 3 0 7 13 12 25 8 7-2 7-7 1-11Z" fill="#DC744A"/>
      <circle cx="153" cy="79" r="5.8" fill="#FFF0D6"/><circle cx="154" cy="79" r="3.7" fill="#503A47"/>
      <path d="M171 94c6 0 9-1 11-3" stroke="#9C5849" stroke-width="2" stroke-linecap="round" fill="none"/>
    `,
  },
  {
    id: 'shark', name: 'Tiburón azul', group: fish, color: '#688CA6',
    svg: `
      <path d="M60 83C46 70 33 54 21 35c-3 21 2 42 16 55-12 12-15 24-12 38 13-10 24-19 34-28l17-5Z" fill="#547D99"/>
      <path d="M91 77c7-25 29-45 48-52-5 13-11 29-7 48Z" fill="#517690"/>
      <path d="M51 86c24-13 51-18 78-17 28 1 54 7 66 20-13 14-38 24-68 26-36 3-64-8-76-18Z" fill="#72A2B8"/>
      <path d="M54 95c32 5 60 10 84 6 28-4 42-12 58-12-11 15-37 24-70 26-33 1-61-8-72-20Z" fill="#BFD1CF"/>
      <path d="M120 98c-2 18-16 32-33 42 6-14 6-31 8-42 1-8 20-9 25 0Z" fill="#5F8DA5"/>
      <path d="M125 83c-2 4-2 9 0 13m7-14c-2 4-2 9 0 13m7-13c-2 4-2 9 0 12" fill="none" stroke="#507A93" stroke-width="2" stroke-linecap="round"/>
      <circle cx="166" cy="83" r="3.3" fill="#334352"/><path d="M166 98c8 1 14-1 19-3" stroke="#5C7C89" fill="none" stroke-width="2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'octopus', name: 'Pulpo común', group: invertebrates, color: '#AD75BE',
    svg: `
      <path d="M80 93c-20 6-25 39-47 38-9 0-15-7-13-13m68-19c-11 10-11 37-26 43-7 3-13-1-14-5m50-38c-5 13 3 35-12 50m28-52c2 12 9 37 23 44 9 4 16 0 20-5m-34-42c10 13 19 25 35 25 12 0 22-9 19-16" fill="none" stroke="#865E9F" stroke-width="9" stroke-linecap="round"/>
      <path d="M76 91c-14 15-28 28-47 25-8-1-12-7-11-13m84-6c-6 15-4 36 7 44 7 5 12 0 13-5m4-47c10 11 25 17 42 13 10-2 14-9 12-15" fill="none" stroke="#B279BE" stroke-width="11" stroke-linecap="round"/>
      <path d="M66 70c0-28 16-43 38-43 25 0 41 18 41 44 0 23-17 38-42 38-23 0-37-16-37-39Z" fill="#BA83CB"/>
      <path d="M105 27c26 0 41 18 41 44 0 22-15 37-36 38 13-7 20-18 20-39 0-20-9-35-25-43Z" fill="#C795D0"/>
      <circle cx="97" cy="76" r="4" fill="#4A3859"/><circle cx="125" cy="76" r="4" fill="#4A3859"/>
      <circle cx="85" cy="84" r="4" fill="#E2A1D0"/><circle cx="135" cy="84" r="4" fill="#E2A1D0"/>
      <path d="M107 86c2 3 5 3 7 0" fill="none" stroke="#684D78" stroke-width="2" stroke-linecap="round"/>
      <path d="M35 117h1m8-1h1m73 29h1m-7-1h1m48-44h1m8-1h1" stroke="#E5B4DE" stroke-width="2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'butterfly', name: 'Mariposa monarca', group: invertebrates, color: '#E68A53',
    svg: `
      <path d="M98 79C82 61 71 29 30 20 10 16 9 39 26 65c11 18 30 28 48 27-15 4-43 17-40 33 4 22 31 19 44 6 13-12 20-35 20-52Zm5 0c16-18 27-50 68-59 20-4 21 19 4 45-11 18-30 28-48 27 15 4 43 17 40 33-4 22-31 19-44 6-13-12-20-35-20-52Z" fill="#584351"/>
      <path d="M91 79C72 57 61 34 30 28c-11-2-9 16 4 35 15 21 37 24 57 16Zm-4 12c-16 3-46 17-44 31 1 12 21 13 31 3 10-10 14-23 13-34Zm22-12c19-22 30-45 61-51 11-2 9 16-4 35-15 21-37 24-57 16Zm4 12c16 3 46 17 44 31-1 12-21 13-31 3-10-10-14-23-13-34Z" fill="#F2A05D"/>
      <path d="M30 38c16 10 29 21 54 41m-43-9c9-9 13-15 13-29m-2 72c12-2 22-8 34-20m-14 33c-2-9-2-15 0-22m98-66c-16 10-29 21-54 41m43-9c-9-9-13-15-13-29m2 72c-12-2-22-8-34-20m14 33c2-9 2-15 0-22" stroke="#A96451" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M98 79c-1-10-7-18-13-21m18 21c1-10 7-18 13-21" fill="none" stroke="#584351" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="100" cy="98" rx="6" ry="23" fill="#584351"/>
      <path d="M20 27h1m0 11h1m4 12h1m11 17h1m5 54h1m5 9h1m10 3h1M179 27h1m-2 11h1m-6 12h1m-13 17h1m-7 54h1m-7 9h1m-12 3h1" stroke="#FECE8B" stroke-width="2.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'jellyfish', name: 'Medusa luna', group: invertebrates, color: '#CE93DA',
    svg: `
      <path d="M44 71c-4 32 21 36 14 66m5-61c4 19 22 25 15 61m12-58c-5 34 20 35 10 70m13-71c-6 20 15 33 9 65m13-70c-6 26 15 35 10 57m12-58c2 13 12 24 9 42" fill="none" stroke="#AA8EE1" stroke-width="2.4" stroke-linecap="round" opacity=".78"/>
      <path d="M75 73c-3 20 19 23 14 43-3 10 1 19 9 25m3-69c-7 24 14 33 10 48-2 10 4 22 10 27m3-77c-5 22 16 27 12 44-2 7 0 15 5 20" fill="none" stroke="#ECC3E6" stroke-width="4.4" stroke-linecap="round" opacity=".78"/>
      <path d="M27 65C30 34 58 18 99 18c45 0 70 17 74 47 0 12-33 25-73 25S27 77 27 65Z" fill="#AC8BDB" opacity=".85"/>
      <path d="M28 66c6-25 36-38 71-38 37 0 67 13 73 38-5 10-33 18-72 18-37 0-66-8-72-18Z" fill="#CDA5EA" opacity=".8"/>
      <path d="M38 56c12-20 35-29 63-29 23 0 40 5 52 16-17-6-34-8-55-8-23 0-44 6-60 21Z" fill="#FBE4F3" opacity=".78"/>
      <path d="M76 62c-6-4-5-13 2-15 5-1 9 2 9 6m16-3c5-6 13-2 14 3 2 4 0 8-4 10m-15-2c2 7-5 10-9 7-3-2-3-5-2-7m31 6c5 5 13 2 13-4 0-3-2-6-5-6" fill="none" stroke="#B762B5" stroke-width="3.5" stroke-linecap="round" opacity=".86"/>
      <path d="M35 70c16 10 44 13 65 13 23 0 52-4 65-13" fill="none" stroke="#F8D7F2" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M47 71h1m10 3h1m13 3h1m55 0h1m13-2h1m9-3h1" stroke="#FEEDF6" stroke-width="2.6" stroke-linecap="round"/>
    `,
  },
  {
    id: 'anglerfish', name: 'Rape abisal', group: fish, color: '#9D97D2',
    svg: `
      <path d="M61 90C49 77 39 61 16 59c3 15 10 29 23 36-14 10-20 25-18 36 17-4 32-19 44-30Z" fill="#515981"/>
      <path d="M70 76c7-20 16-31 33-36-3 9-2 19 3 29Z" fill="#656C96"/>
      <path d="M129 62c3-20 17-40 34-44 10-2 22 5 22 18" fill="none" stroke="#938BCD" stroke-width="4" stroke-linecap="round"/>
      <circle cx="184" cy="38" r="18" fill="#7FE1D0" opacity=".16"/><circle cx="184" cy="38" r="11" fill="#9EEDDE" opacity=".35"/><circle cx="184" cy="38" r="6" fill="#D6FFF1"/>
      <path d="M46 91c10-21 26-33 55-35 31-2 55 7 68 23 16-1 26 4 26 11l-15 7 14 12c-7 21-28 31-59 32-37 0-71-16-89-35-5-5-5-10 0-15Z" fill="#756FA4"/>
      <path d="M54 90c16-16 32-22 52-23 29-1 52 7 66 17-32-10-47-7-62 5-13 11-35 9-56 1Z" fill="#9590C7"/>
      <path d="M141 137c15-5 20-16 18-25 9 5 18 2 27-5l8 2c-7 18-25 29-53 28Z" fill="#9B8FBA"/>
      <path d="M144 95c15 4 31 4 46-7l-10 9 11 12c-15 8-31 4-47-14Z" fill="#302C4C"/>
      <path d="m157 98 4 7 3-6m4 0 4 5 3-7m4 10-5-3-1 6m11-4-2-3-4 5" fill="#E8CFD3"/>
      <path d="M109 93c-10-3-19 2-17 8 3 8 15 15 26 14-2-10-1-18-9-22Z" fill="#595982"/>
      <ellipse cx="151" cy="82" rx="7.8" ry="7.1" fill="#CCB9E6"/><circle cx="152" cy="82" r="4" fill="#332D51"/><circle cx="153.5" cy="80.3" r="1.1" fill="#F5ECFD"/>
      <path d="M80 85h1m-8 6h1m-10 1h1m19-13h1m10-1h1m-22 25h1m8 8h1" stroke="#C5B3DF" stroke-width="2.3" stroke-linecap="round" opacity=".72"/>
    `,
  },
  {
    id: 'polar-bear', name: 'Oso polar', group: mammals, color: '#CEDCEE',
    svg: `
      <path d="M54 107h22v33c0 5-4 7-8 7H50c-5 0-6-5-2-9l4-6Zm70-4h23v34c0 6-3 10-9 10h-18c-4 0-5-5-2-9l7-6Z" fill="#ABBFD6"/>
      <path d="M40 87c0-6-5-10-10-8-6 2-7 10-1 14l12 2Z" fill="#DAE5EE"/>
      <path d="M39 75c16-20 35-26 64-20l20 4c13-3 19-13 31-14 12-3 25 2 32 12l9 12c3 5 1 12-4 15l-22 11-13 17c-10 10-33 18-67 15-35-3-56-17-56-36 0-6 1-11 6-16Z" fill="#EFF0ED"/>
      <path d="M34 91c18 17 45 21 76 20 22 0 40-6 50-14l-5 17c-13 11-37 15-67 13-33-2-53-17-54-36Z" fill="#D7E6EF"/>
      <path d="M49 100h19l-2 36c0 8-3 12-10 12H40c-6 0-7-5-3-9l7-7Zm62 3h23v31c0 9-3 14-11 14h-16c-7 0-9-5-3-10l5-6Z" fill="#EFF1F0"/>
      <path d="M46 142h2m4 0h2m58 0h2m4 0h2" stroke="#B4C5D5" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M141 53c-6-8-3-18 5-20 9-2 15 3 15 11" fill="#E4ECEE"/><path d="M146 47c-2-5 3-10 7-6" fill="none" stroke="#B3C9D7" stroke-width="3" stroke-linecap="round"/>
      <path d="M169 72c8-5 17-9 23-6 6 6 4 14-2 18l-15 7-11-4Z" fill="#DDE8EF"/>
      <path d="M190 65c8-1 9 3 7 7l-5 4-4-3-1-5Z" fill="#3C4157"/>
      <circle cx="174" cy="61" r="2.9" fill="#3C4157"/><path d="M181 81c3 0 7-1 10-3" fill="none" stroke="#778C9C" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M61 65c15-7 31-9 47-4m-59 11 6-4" stroke="#FDFDF6" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    `,
  },
  {
    id: 'harbor-seal', name: 'Foca común', group: mammals, color: '#9DA9C1',
    svg: `
      <path d="M56 101c-15-11-26-9-42 1 8 5 18 7 29 8-9 7-13 14-11 23 15-3 25-13 31-25Z" fill="#647E9C"/>
      <path d="M40 102c19-12 37-29 64-33 15-2 33 2 39 5 8-15 17-21 29-20 14 0 23 11 24 21 0 18-16 27-32 29-16 19-48 25-80 19-18-3-34-10-44-21Z" fill="#8DA6BF"/>
      <path d="M48 107c32 17 60 12 83 3 14-6 21-15 32-17 12-1 22-5 31-10-3 11-15 19-30 21-16 18-47 24-81 19-14-2-26-7-35-16Z" fill="#BBCBD8"/>
      <path d="M53 100c15-15 35-26 54-27 13-1 23 1 32 6-23-5-43 3-63 12-8 4-16 7-23 9Z" fill="#A7BBD0"/>
      <path d="M124 102c-15-4-22 4-21 12 1 11 13 22 25 23 6-1 8-4 5-8-6-8-9-15-9-27Z" fill="#7790AF"/>
      <path d="M62 102h1m6-3h1m9 10h1m-1-10h1m7-12h1m3 9h1m6 10h1m3-19h1m7-8h1m3 11h1m12 6h1m4-10h1m11 3h1" stroke="#587492" stroke-width="3.4" stroke-linecap="round" opacity=".78"/>
      <path d="M170 81c3-3 8-4 13-3 6-3 13 1 12 7-1 5-8 8-13 7-7 2-16-2-12-11Z" fill="#CED7DB"/>
      <circle cx="174" cy="69" r="4.2" fill="#333C56"/><circle cx="175.3" cy="67.8" r="1.2" fill="#EAF3F4"/>
      <path d="M180 78h9c2 0 2 2 1 3l-4 4h-3l-4-4c-1-1 0-3 1-3Z" fill="#3D475B"/>
      <path d="m182 85-6 3m7-2 7 3m-16-5-9-3m9 5-10 1m25-3 8-3m-7 6 8 1" stroke="#748B9C" stroke-width="1.2" stroke-linecap="round" fill="none"/>
    `,
  },
  {
    id: 'lava-lizard', name: 'Lagartija de lava', group: reptiles, color: '#CF845D',
    svg: `
      <path d="M70 106c-20 8-38 9-51-2-10-8-10-21-13-26 11 2 9 15 19 20 11 6 24 1 39-7Z" fill="#655957"/>
      <path d="M83 104c-10 3-19 14-21 21l14 10m54-33c4 9 12 16 23 18l10 6" fill="none" stroke="#5E5559" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M76 134l9 5m-8-4 10-1m-11 1 4 8m83-17 11 2m-10-2 9-3m-10 3 7 6" fill="none" stroke="#5E5559" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M45 103c7-12 29-24 52-24l34 1c7-16 15-27 27-29 14-2 21 7 33 10 5 1 7 6 2 9l-15 5c-8 11-18 23-31 26-25 10-63 15-102 2Z" fill="#7E7068"/>
      <path d="M49 100c12-12 29-19 49-19l33 1c-11 8-23 9-40 9-20 1-28 7-42 9Z" fill="#9C8C75"/>
      <path d="M147 100c2-11 11-19 24-25l9-1c-5 11-20 23-33 26Z" fill="#DF8A63"/>
      <path d="M152 95c5-5 12-10 21-12l-5 7c-4 3-11 7-16 5Z" fill="#F1A268"/>
      <path d="M100 97c-16-2-25 2-30 9m47-13c6 7 14 10 22 10" stroke="#5D5356" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M109 101c-3 10-12 14-19 18l10 10m43-36c-2 12 1 17 10 22l18-2" fill="none" stroke="#92816E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M100 129l9 3m-9-3 7-2m-8 1 3 6m69-21 8-1m-9 1 8 4m-7-4 6-4" stroke="#92816E" stroke-width="2.3" stroke-linecap="round" fill="none"/>
      <path d="M58 101h1m8 2h1m6-4h1m4 7h1m7-7h1m9 3h1m15-4h1m8 1h1m-1-11h1m12-1h1m9-6h1m6-18h1" stroke="#C7A987" stroke-width="2.9" stroke-linecap="round"/>
      <circle cx="166" cy="63" r="4.3" fill="#E5B777"/><ellipse cx="167" cy="63" rx="1.6" ry="2.8" fill="#3F3842"/>
      <path d="M182 66h2m-11 6 15-3" fill="none" stroke="#524955" stroke-width="1.5" stroke-linecap="round"/>
    `,
  },
];
