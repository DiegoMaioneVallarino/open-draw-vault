const group = 'Personas';

export const people = [
  {
    id: 'person-gardener', name: 'Jardinera', group, color: '#7CAD89',
    aliases: ['jardinero', 'hortelana', 'hortelano', 'cuidadora de plantas', 'persona jardinera'],
    grip: [147, 94],
    svg: `
      <path d="M82 108h16l-1 34H82Zm21 0h17l7 34h-16Z" fill="#616E80"/>
      <path d="M83 135h15v11c0 2-2 3-5 3H73c-3 0-4-2-3-4 2-5 7-7 12-8Zm27 0h15l3 5c8 2 13 5 14 8 0 1-1 2-4 2h-24c-3 0-4-2-4-5Z" fill="#AD7451"/>
      <path d="M79 78c-9 4-15 14-18 25" stroke="#DAA779" stroke-width="12" stroke-linecap="round"/>
      <path d="M64 100c-4 1-8 7-7 12 1 4 4 6 8 4 5-3 6-9 4-13Z" fill="#A96850"/>
      <path d="M83 72c9-5 23-6 32 1 10 8 12 21 9 36-7 7-18 10-28 10-13 0-23-4-23-10 0-15 1-28 10-37Z" fill="#DBA778"/>
      <path d="M89 74h6l-2 13h15l-2-13 7 1 3 15 11 9 2 25c-14 7-44 7-54-1l3-26 7-10Z" fill="#70A889"/>
      <path d="M91 103h19v10c-4 4-13 4-18 1Z" fill="#8EC19A"/><path d="M94 110h11" stroke="#5D977E" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="90" cy="88" r="2" fill="#DBB97C"/><circle cx="111" cy="88" r="2" fill="#DBB97C"/>
      <path d="M116 82c8 5 12 13 19 17l9-4" fill="none" stroke="#D9AC7C" stroke-width="12" stroke-linecap="round"/>
      <path d="M140 91c1-5 8-7 12-3l4 4c2 3 0 6-4 8l-8 1c-3 0-6-5-4-10Z" fill="#A96850"/>
      <path d="M145 92q4-1 6 2" fill="none" stroke="#C48B65" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="74" cy="47" r="11" fill="#523C46"/><circle cx="77" cy="61" r="13" fill="#513D48"/>
      <path d="M79 35c13-17 35-11 45 2 6 7 7 19 3 31-6 13-19 18-33 13-12-5-19-14-19-23 0-8 0-16 4-23Z" fill="#A96951"/>
      <path d="M117 41c9 0 13 9 12 14 3 2 6 5 5 8-1 2-5 3-7 3-2 7-7 13-14 14-16 3-25-6-27-19-2-12 15-20 31-20Z" fill="#BD8060"/>
      <path d="M98 34c-3 15-7 21-18 26l-4-6 6-18Z" fill="#513D48"/>
      <circle cx="119" cy="53" r="2.6" fill="#3E3542"/>
      <path d="M119 70q4 2 8-2" fill="none" stroke="#744754" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="89" cy="67" r="3.2" fill="#F1C87B"/>
      <path d="M78 34c0-15 9-23 24-23s25 8 27 22l-51 6Z" fill="#DDB573"/>
      <path d="M80 27q26 5 47-2l3 7-52 6Z" fill="#B36E76"/>
      <path d="M58 43c0-6 18-10 43-12 27-2 46 0 47 6 0 5-14 9-44 11-26 2-46-1-46-5Z" fill="#ECC889"/>
      <path d="M67 42q48-9 73-5m-48-17q13-4 22 0" fill="none" stroke="#FADE9B" stroke-width="2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'person-mechanic', name: 'Mecánico', group, color: '#BD786D',
    aliases: ['mecánica', 'operario', 'técnico de taller', 'mecánico de taller', 'reparador'],
    grip: [151, 89],
    svg: `
      <path d="M79 115h19l-1 25H78Zm23 0h20l6 25h-18Z" fill="#72758A"/>
      <path d="M79 134h18v12c0 2-2 3-5 3H69c-3 0-4-1-3-4 1-5 8-8 13-9Zm30 0h17l4 6c8 1 14 4 15 7 1 2-1 3-4 3h-26c-4 0-6-2-6-6Z" fill="#4F4C63"/>
      <path d="M71 144h17m30 1h21" stroke="#A58C8B" stroke-width="2" stroke-linecap="round"/>
      <path d="M77 80c7-8 31-12 43-3 7 5 11 20 8 37-3 7-17 12-31 12-17 0-27-6-26-15-2-13 0-24 6-31Z" fill="#AF7272"/>
      <path d="M83 80c-11 1-16 13-19 27" fill="none" stroke="#AB6C6F" stroke-width="15" stroke-linecap="round"/>
      <path d="M64 103c-6 0-9 5-9 10 0 4 3 7 7 7 6-1 10-5 9-10Z" fill="#DAB19A"/>
      <path d="M89 80h7l2 13h12l4-13h6v35c-8 9-29 11-44 3l3-17Z" fill="#77788D"/>
      <path d="M98 95v21m7-13h11m-26-1h-6" stroke="#9996A3" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M84 101h9v11h-9Z" fill="#9494A3"/>
      <circle cx="93" cy="94" r="2.4" fill="#DBAB73"/><circle cx="115" cy="94" r="2.4" fill="#DBAB73"/>
      <path d="M121 85c5 6 9 11 17 10l10-5" fill="none" stroke="#B97475" stroke-width="14" stroke-linecap="round"/>
      <path d="M145 82c4-3 7-1 10 1l4 5c3 5-2 8-6 8-4-1-9-2-10-6-1-3 0-6 2-8Z" fill="#D5A98F"/>
      <path d="M149 86q4-2 7 1" fill="none" stroke="#EDC5A3" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M73 52c-4-7-3-21 3-27 7-9 26-12 37-8 15 5 22 16 21 31 0 20-13 30-31 29-16-2-25-10-30-25Z" fill="#554D65"/>
      <path d="M82 50c-1-12 13-22 25-21 17 0 27 13 27 23l5 6c1 2-3 4-6 4-3 11-15 17-28 17-14-1-23-13-23-29Z" fill="#DCB29B"/>
      <path d="M90 35c5 7 3 12-6 19l-6-5 4-12Z" fill="#554D65"/>
      <path d="M110 63c5 5 13 5 21 1-4 12-15 17-27 15-12-4-18-11-19-21 9 8 15 9 25 5Z" fill="#7D6370"/>
      <path d="M121 68q4 2 8-1" fill="none" stroke="#513D49" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="123" cy="50" r="2.6" fill="#4E4050"/>
      <path d="M76 27c10-3 30-6 56-3l2 8c-21-2-42 1-55 5Z" fill="#A57574"/>
      <rect x="85" y="22" width="19" height="16" rx="4" fill="#624D63"/>
      <rect x="109" y="21" width="18" height="15" rx="4" fill="#624D63"/>
      <rect x="88" y="25" width="13" height="9" rx="2" fill="#9FB3AF"/>
      <rect x="112" y="24" width="12" height="8" rx="2" fill="#A5BEBA"/>
      <path d="M90 29h5m19-1h5" stroke="#D4D4C5" stroke-width="1.4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'person-pilot', name: 'Piloto', group, color: '#7997B6',
    aliases: ['aviador', 'aviadora', 'piloto de avión', 'piloto de helicóptero', 'persona piloto'],
    grip: [150, 95],
    svg: `
      <path d="M80 108h17l-1 34H80Zm22 0h16l9 34h-17Z" fill="#7891AE"/>
      <path d="M82 135h14v13c0 1-1 2-4 2H70c-3 0-4-1-3-3 2-5 8-9 14-9Zm27 0h15l4 6c9 2 14 4 15 7 0 1-1 2-4 2h-24c-4 0-6-2-6-5Z" fill="#806054"/>
      <path d="M76 88c-11 2-16 10-18 25" stroke="#607A9A" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M56 107c-4 3-6 9-4 13 2 4 6 4 10 1 3-3 4-8 2-13Z" fill="#A37E65"/>
      <path d="M82 78c10-7 24-7 35-1 9 6 13 23 10 36-5 9-16 12-28 12-14 0-23-4-25-12-2-16 0-28 8-35Z" fill="#6D8CAB"/>
      <path d="M78 110c14 5 40 5 49-1l-1 8c-12 9-32 9-47 2Z" fill="#58718F"/>
      <path d="M104 90v29m-20-20h12m14 5h12" stroke="#9CB0C2" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M85 94h13l-2 7H84Z" fill="#DEB178"/>
      <path d="M120 88c6 3 11 13 16 14l12-5" stroke="#708FAE" stroke-width="13" fill="none" stroke-linecap="round"/>
      <path d="M143 92c4-6 10-6 14-1 4 4 2 9-3 10l-8 1c-4 0-6-6-3-10Z" fill="#A37E65"/>
      <path d="M148 93q4-2 6 1" fill="none" stroke="#C19D7C" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M89 82c-16 3-30 3-45-7-6-3-10-3-16-2 8 9 16 12 23 13-8 4-13 3-18 2 11 10 23 7 33 6 9-1 16-6 24-8Z" fill="#D88F67"/>
      <path d="M87 77c10 3 19 2 29-2l9 8c-12 10-30 12-43 2Z" fill="#E4A46E"/>
      <path d="M72 45c0-21 12-34 33-34 21 0 37 15 36 36-1 19-10 32-29 38-18 3-40-10-40-40Z" fill="#9A7766"/>
      <path d="M79 37c12-18 35-20 53-6-16-8-34-2-46 12Z" fill="#B99676"/>
      <path d="M95 45c13-8 30-7 39 1l1 11 4 6c1 2-1 3-6 5-3 8-11 14-21 15-14 0-25-8-25-22 0-6 2-12 8-16Z" fill="#CB947B"/>
      <path d="M97 48c-1 11-4 18-12 23-7-2-12-12-11-23l1-4Z" fill="#886555"/>
      <path d="M76 36c20-4 41-8 61-6l2 8c-19-2-44 2-61 8Z" fill="#687580"/>
      <path d="M93 32c0-4 3-5 6-5l10-1c5 0 7 2 7 5v6c-1 3-5 5-8 5l-10 1c-3 0-5-3-5-6Zm27-3c1-3 3-4 6-4h9c4 0 6 2 6 5v6c0 3-4 5-7 5h-9c-4 0-6-3-6-6Z" fill="#4F596C"/>
      <path d="M97 33c0-2 2-3 4-3l8-1c3 0 4 1 4 3v4c0 2-2 3-4 3l-8 1c-2 0-4-1-4-4Zm26-2c0-2 2-3 4-3h7c2 0 4 1 4 3v4c0 2-2 3-4 3h-7c-3 0-4-1-4-4Z" fill="#A4B7BA"/>
      <circle cx="122" cy="54" r="2.7" fill="#544050"/>
      <path d="M121 70q5 2 9-2" fill="none" stroke="#885961" stroke-width="1.7" stroke-linecap="round"/>
    `,
  },
  {
    id: 'person-ranger', name: 'Guardabosques', group, color: '#8BA274',
    aliases: ['guardaparques', 'guardiana del bosque', 'guarda forestal', 'guardia forestal', 'agente forestal'],
    grip: [147, 92],
    svg: `
      <path d="M79 84c-9-5-16-1-20 7l-6 18c-1 5 2 9 9 10l15 2Z" fill="#668078"/>
      <path d="M57 101h17l-1 13H61c-4 0-5-2-4-6Z" fill="#85A38D"/>
      <path d="M84 109h16l-3 33H80Zm20 0h15l9 32h-17Z" fill="#686C78"/>
      <path d="M82 134h16v12c-1 2-2 3-5 3H70c-3 0-4-2-3-4 2-5 8-7 14-8Zm28 0h16l3 7c8 1 14 3 15 6 0 2-1 3-4 3h-24c-4 0-6-2-6-6Z" fill="#675058"/>
      <path d="M75 144h16m27 0h18" stroke="#AE897C" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M82 75c7-7 23-7 34-1 9 6 12 21 11 36-6 9-19 13-30 12-15 0-24-3-24-11-2-14 0-28 9-36Z" fill="#8FAD78"/>
      <path d="M77 84c-9 4-13 13-17 25" fill="none" stroke="#7F9D73" stroke-width="12" stroke-linecap="round"/>
      <path d="M58 107c-5 1-8 6-7 11 0 4 3 6 7 5 6-1 9-8 7-13Z" fill="#A77661"/>
      <path d="M91 77c-2 6-5 20-6 34h-6c0-15 1-25 6-33Z" fill="#69887F"/>
      <path d="M92 84h27l-8 13-6-5-3 10-8-2 6-11Z" fill="#D58B69"/>
      <path d="M99 104h15v9h-15Z" fill="#A8BB85"/>
      <path d="M104 106h5" stroke="#7F9A6D" stroke-width="2" stroke-linecap="round"/>
      <path d="M118 88c7 2 12 12 18 12l9-7" fill="none" stroke="#84A173" stroke-width="12" stroke-linecap="round"/>
      <path d="M141 88c5-4 10-3 13 0l3 4c1 4-2 8-7 8l-7-1c-3-1-5-8-2-11Z" fill="#A97964"/>
      <path d="M146 90q4-2 7 1" fill="none" stroke="#C89676" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M72 45c2-15 13-23 28-23 19 0 32 12 32 28 0 13-4 25-17 30-16 6-38-1-42-15-2-7-3-12-1-20Z" fill="#6B5260"/>
      <path d="M104 39c13-4 26 4 28 16l1 3 5 4c1 2-1 4-5 4-3 11-13 15-23 15-15 0-23-9-24-21 0-11 8-18 18-21Z" fill="#B78971"/>
      <path d="M91 60v9m8-14h29l2 9h-11l-3-8m-5 1-4 9h-9l-3-8" fill="none" stroke="#645463" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="103" cy="60" r="2.1" fill="#514552"/><circle cx="123" cy="59" r="2.2" fill="#514552"/>
      <path d="M122 73q4 2 8-2" fill="none" stroke="#81555F" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M77 39c1-18 12-28 27-28 16 0 23 10 25 26l-52 5Z" fill="#92A477"/>
      <path d="M79 29c15 3 33 3 48-1l2 9-52 5Z" fill="#6B8271"/>
      <path d="M57 44c1-6 21-10 46-11 28-2 45 0 45 6 0 5-16 9-43 11-29 1-48 0-48-6Z" fill="#9FAF81"/>
      <path d="M66 43q30-5 73-4" fill="none" stroke="#B6BC8A" stroke-width="2" stroke-linecap="round"/>
    `,
  },
];
