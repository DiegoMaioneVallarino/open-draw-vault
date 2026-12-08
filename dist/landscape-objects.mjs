export const landscapeObjects = [
  {
    id: 'tree-dry',
    name: 'Árbol seco',
    group: 'Árboles',
    color: '#A57D69',
    aliases: ['seco', 'tronco seco', 'árbol muerto', 'árbol sin hojas'],
    svg: `
      <path d="M67 146l20-12 10-20-3-19-21-20-26-3-12-17 3-5 14 15 21 2-11-19-20-13 1-7 22 13 13 22 15 11-2-24-9-16 1-18 6-1 2 16 9 15 4 25 12-19 9-28 14-17 7 1-15 22-4 20 17-8 18-18 5 3-16 22-23 10-12 16 5 29 12 26 23 13 1 5-25-1-18-13-10 8-28 6Z" fill="#89695F"/>
      <path d="M77 144l15-8 11-20-4-32-18-18-13-21 4-2 12 19 16 13 1-23-8-15-2-14 5 7 9 17 5 31 14-22 18-8 13-13 2 2-12 15-24 13-11 25 8 30 19 23-11-1-10-7-15-21-8 20-13 10Z" fill="#AB8774"/>
      <path d="M89 149l9-6 8-19 10 17 13 8m-24-52 5 11m-18 29 5-10m9-42-2-14m18 15-5 10" stroke="#634F50" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <path d="M47 65l-4 2-12-2m40-22-1-11m70 23 13-2m-13-44 8-3" stroke="#89695F" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <path d="M62 149h17m62 0h15" stroke="#AB8774" stroke-width="2.1" stroke-linecap="round"/>
    `,
  },
  {
    id: 'tree-round',
    name: 'Árbol de copa redonda',
    group: 'Árboles',
    color: '#81AA67',
    aliases: ['copa redonda', 'árbol frondoso', 'árbol redondo', 'roble'],
    svg: `
      <path d="M68 149c13-10 19-17 20-32l-1-16L62 73l9-7 20 19 3-33 12 2 4 38 17-17 10 7-27 25 1 16c2 12 8 19 24 26h-16l-17-6-17 6Z" fill="#87654F"/>
      <path d="M101 113l1-45 6 3 3 53c4 12 11 17 22 24h-15l-15-10-5 5 2-11Z" fill="#A77C56"/>
      <path d="M39 79c-6-21 11-43 33-44 3-14 16-24 35-24 20 0 35 12 37 25 20-2 36 13 37 33 1 16-9 31-31 35-13 4-25 2-36-2-10 9-30 14-48 7-17-6-24-16-27-30Z" fill="#5A885E"/>
      <path d="M37 76c0-18 14-33 34-34C77 21 91 13 108 13c18 0 31 12 34 29 16-2 28 9 30 24 2 18-11 30-29 31-11 0-20-4-27-9-7 13-27 22-45 14-9-4-14-9-17-14-10 0-16-4-17-12Z" fill="#79A76A"/>
      <path d="M60 57c6-10 15-11 23-12 6-15 18-23 32-20 7 1 13 4 17 10-17-3-28 6-32 17-9-4-23-2-31 6-5 6-8 10-10 16-6-3-4-11 1-17Z" fill="#99BC77"/>
      <path d="M98 75c8-10 21-11 29-5 5-5 13-7 20-3m-88 14q9-6 19 0m20 26 4 20" stroke="#659260" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <path d="M58 140h8m76-2h5" stroke="#86A472" stroke-width="2.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'tree-pine',
    name: 'Pino',
    group: 'Árboles',
    color: '#62976D',
    aliases: ['pino por capas', 'conífera', 'abeto', 'pícea', 'árbol de navidad'],
    svg: `
      <path d="M91 122h19v21l10 6H82l9-6Z" fill="#876A58"/>
      <path d="M99 125h11v18l10 6h-12l-9-6Z" fill="#A48163"/>
      <path d="M101 64l66 66c-17 11-38 17-66 14-30 3-52-4-66-15Z" fill="#497755"/>
      <path d="M101 70l57 57c-19 10-37 12-57 11-24 3-45-4-60-11Z" fill="#679565"/>
      <path d="M101 37l54 64c-14 7-30 10-54 10-25 0-44-4-55-11Z" fill="#54835D"/>
      <path d="M101 38l46 61c-12 6-29 8-46 7-18 1-34-2-49-7Z" fill="#75A271"/>
      <path d="M101 6l43 64c-12 8-24 9-43 9-20 0-34-4-43-9Z" fill="#588A63"/>
      <path d="M101 6l35 60c-9 4-20 6-35 6-15 0-26-2-37-5Z" fill="#89B07B"/>
      <path d="M101 17 84 53m46 39q-10 3-21 4m48 25q-8 3-16 4m-83-3q19 7 32 7" fill="none" stroke="#A4C085" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M74 147h-8m67 1h7" stroke="#7E9F78" stroke-width="2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'tree-acacia',
    name: 'Acacia',
    group: 'Árboles',
    color: '#A4A361',
    aliases: ['acacia africana', 'árbol de sabana', 'árbol parasol', 'árbol de copa plana'],
    svg: `
      <path d="M73 148c13-7 18-13 19-29l3-26-15-15-27-13-3-10 33 13 14 12 2-13-8-19 7-3 9 17 1 17 15-19 21-10 7 6-21 10-19 26-1 29c2 14 8 21 20 27h-18l-10-5-10 5Z" fill="#85604E"/>
      <path d="M98 98l6-12 1-16 3 16 17-22 19-10 3 2-20 13-20 29-1 27 9 18 11 5h-11l-12-12-4-13-4 10-13 14h-7l14-14 6-16Z" fill="#A37653"/>
      <path d="M10 63c5-11 13-14 26-15 3-10 14-19 29-17 7-11 16-15 30-12 10-12 31-9 43 4 21-5 38 5 41 20 12 0 17 7 20 19-12 7-32 11-56 9-11 5-40 7-52 1-17 6-44 3-52-4-11 0-22-1-29-5Z" fill="#777C4C"/>
      <path d="M14 58c7-9 14-10 25-10 0-10 15-17 29-15 8-10 17-14 29-12 11-10 26-8 39 5 19-4 33 2 39 15 11 0 17 6 19 16-14 3-32 5-54 2-11 5-33 9-52 5-17 3-34 3-46-1-13 0-20-1-28-5Z" fill="#9BA15F"/>
      <path d="M44 46c8-8 19-11 31-9 2-4 9-8 17-10m17-4c11 0 20 4 26 10 10-2 20 1 26 6M27 55q14-4 24-1m95 1q13-3 31-3" stroke="#BDB675" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `,
  },
  {
    id: 'tree-flowering',
    name: 'Cerezo en flor',
    group: 'Árboles',
    color: '#D99BA8',
    aliases: ['cerezo', 'árbol florido', 'sakura', 'árbol rosa', 'flor de cerezo'],
    svg: `
      <path d="M63 148c16-7 25-15 27-31l3-18-21-16-16-5 2-10 23 8 16 12 2-21-7-16 7-4 9 16-1 20 16-20 20-8 4 8-19 8-17 24 2 21c2 16 11 24 27 32h-22l-14-8-15 8Z" fill="#846068"/>
      <path d="M102 88l5-13 2 11 14-17 15-6-11 11-18 22 3 25 12 18 11 9h-17l-11-12-5-13-7 13-15 12H67l18-10 9-18 2-20Z" fill="#A67D7B"/>
      <path d="M28 70c-2-13 10-25 27-27 1-13 14-22 28-22 5-9 22-15 36-10 13 3 20 12 22 20 19 1 32 11 31 25 13 6 16 20 10 31-9 16-29 20-45 15-13 7-27 6-41-1-16 5-28 2-36-4-19-1-32-13-32-27Z" fill="#BA7E9B"/>
      <path d="M30 65c1-12 12-22 26-22 4-11 14-19 29-18 8-10 21-15 32-11 13 4 18 11 20 20 18-1 31 10 32 22 13 6 16 17 10 26-8 11-25 16-43 11-12 9-30 7-40 0-12 5-26 3-35-4-17 4-31-9-31-24Z" fill="#D895A7"/>
      <path d="M51 52c3-10 11-14 24-13 6-9 17-16 29-14 12-1 17 3 20 10-17-4-26 2-33 11-13-4-25 0-34 7Z" fill="#EFB4BA"/>
      <path d="M124 50c10-9 21-5 26 1 8 1 13 6 12 14-5-5-10-7-16-6-7-5-13-7-22-5Zm-71 24c3-6 8-11 16-10 6-4 14-2 19 3-8-1-14 1-18 6-6-3-11-2-17 1Z" fill="#EDB0B7"/>
      <path d="M64 52l3-3m13 6 3 1m24-20 4 2m-8 28 3 2m15 15 3-2m28-12 3 1m-18-29 3 2m-62 39 4 2m-43-13 2 3m129 3-3 4" stroke="#F8CCCB" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M48 112q4 0 5 5-5 3-7-1Zm106 4q5 0 5 5-4 3-6-1Zm-19 21q4 0 5 3-4 4-7 0Z" fill="#DB99AF"/>
    `,
  },
  {
    id: 'tree-palm',
    name: 'Palmera',
    group: 'Árboles',
    color: '#83AE73',
    aliases: ['palma', 'cocotero', 'palmera tropical', 'palmera de coco'],
    svg: `
      <path d="M77 148c10-39 21-65 33-88l9 5-10 25-7 29-4 29Z" fill="#9C7F65"/>
      <path d="M87 148c5-39 16-64 28-86l4 3c-12 27-19 54-21 83Z" fill="#BA956B"/>
      <path d="M79 138l20-4m-15-11 18-4m-13-11 17-5m-11-10 16-4m-11-9 14-4" stroke="#806957" stroke-width="1.8" opacity=".82" fill="none"/>
      <path d="M115 66c-5-20-31-46-58-36-11 4-20 13-22 27 15-14 32-16 47-13 15 5 23 10 33 22Z" fill="#649A6D"/>
      <path d="M114 70c-21-15-46-18-65-9-13 6-22 19-24 35 13-11 19-13 32-17 24-8 44-5 57-9Z" fill="#7EA96C"/>
      <path d="M116 67C96 48 100 16 134 9c8-1 17 1 25 6-20 2-32 11-37 24-4 9-4 18-6 28Z" fill="#91B979"/>
      <path d="M117 65c3-19 21-41 44-38 15 1 27 10 34 23-20-7-37-7-51-1-12 4-18 13-27 16Z" fill="#81A96D"/>
      <path d="M115 68c22-16 48-13 63 1 10 9 13 19 12 30-16-14-29-21-44-24-11-2-20-3-31-7Z" fill="#649369"/>
      <path d="M113 71c-16 5-31 14-36 30-3 9-2 19 1 26 13-19 24-32 34-43l7-12Z" fill="#92AB68"/>
      <path d="M114 72Q86 55 49 71m65-1q-24-31-58-31m60 25q-2-33 21-46m-18 48q31-31 64-23m-64 26q36-8 61 16" stroke="#B5BD81" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <ellipse cx="111" cy="74" rx="6" ry="7" fill="#89694F"/><ellipse cx="121" cy="73" rx="6" ry="7" fill="#9F7854"/><ellipse cx="117" cy="78" rx="5.4" ry="6" fill="#B4895A"/>
    `,
  },
  {
    id: 'rock-basalt',
    name: 'Formación de basalto',
    group: 'Rocas',
    color: '#8D8C9D',
    aliases: ['basalto', 'piedra volcánica', 'rocas volcánicas', 'bloques de roca'],
    svg: `
      <path d="M26 143l10-24 25-20 9-27 29-18 21 11 11-13 25 13 13 32 13 23 5 27-39 2-22-4-34 4-34-4Z" fill="#646779"/>
      <path d="M67 80l29-13 24 13v52l-27 15-25-10-1-37-6 4 5-19Z" fill="#77768B"/>
      <path d="M69 75l29-21 23 12-4 16-22 11-24-12Z" fill="#A8A3AA"/>
      <path d="M95 93l24-13v53l-25 15Zm36-41 25 13 13 32-24 9-20-19-6-21Z" fill="#928F9E"/>
      <path d="M133 67l22 4 11 26-21 9-20-19Zm17 41 20-7 15 24-11 11-24-5Z" fill="#787888"/>
      <path d="M37 120l22-20 16 8 3 24-18 16-34-5Z" fill="#797C8D"/>
      <path d="M35 122l25-20 15 7-6 17-23 7Zm126 10 12-5 15 14-12 8-26-2Z" fill="#A49DA4"/>
      <path d="M73 98v22m21-28v21m33-36 6 14m-25 43 15 3m-81 1 14-4" stroke="#C4B6AF" stroke-width="2" stroke-linecap="round" fill="none" opacity=".68"/>
      <path d="M16 147l10-8 8 1 4 9Zm99 3 9-10 13 1 7 8Z" fill="#6C6A7D"/>
    `,
  },
  {
    id: 'rock-crystal',
    name: 'Cristales de hielo',
    group: 'Rocas',
    color: '#8ACDD9',
    aliases: ['cristal', 'cristal de hielo', 'hielo', 'roca de hielo', 'témpano'],
    svg: `
      <path d="M25 143l11-22 21-9 4-20 21-2 28 12 30 2 35 13 10 24-19 9H55Z" fill="#6D9CB6"/>
      <path d="M27 141l31-19 15-21 43 14 25-3 34 10 9 18-20 4-50-2-24 7-38-4Z" fill="#92C7D5"/>
      <path d="M63 137l-8-57 9-21 23 14 18 71-25-4Z" fill="#7FC3D4"/>
      <path d="M55 80l13 7 17 53-21-3Zm13 7 7-7 22 61-10-2Z" fill="#A8DEDF"/>
      <path d="M92 142l-7-77L103 8l26 43-5 94Z" fill="#8FCEDB"/>
      <path d="M103 8 99 67l-6 75-8-76Z" fill="#BAE2E4"/>
      <path d="M103 8l26 43-5 94-15-2 4-83Z" fill="#6EA9C6"/>
      <path d="M102 54l9 9-5 69-8 6Z" fill="#CEF0EB"/>
      <path d="M116 141l21-67 22-19 7 27-27 63Z" fill="#83BED5"/>
      <path d="M137 74l22-19-3 26-21 60-10 1Z" fill="#B4E3E6"/>
      <path d="M139 145l20-46 21 1-4 19-19 26Z" fill="#8CC6D9"/>
      <path d="M159 99l21 1-15 18-17 18Z" fill="#BEE9E8"/>
      <path d="M64 74l6 9m50-32 4 8m27 24-4 11m-92 42 15 4m79 1 22-5" stroke="#E0F5ED" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M29 147l6-5 10 3 2 4m129-4 7-5 10 5-6 4" fill="#83B7D1"/>
    `,
  },
];
