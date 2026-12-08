const mammals = 'Mamíferos';
const birds = 'Aves';
const reptiles = 'Reptiles';
const amphibians = 'Anfibios';
const fish = 'Peces';

export const wildlife = [
  {
    id: 'tiger', name: 'Tigre de Bengala', group: mammals, color: '#DF904D',
    aliases: ['tigre', 'tigre bengalí'],
    svg: `
      <path d="M51 96c-25-4-30-11-30-22 0-12-1-20-16-24" fill="none" stroke="#D48544" stroke-width="9" stroke-linecap="round"/>
      <path d="M19 60l-5 4m9 3-6 4m8 6-8 3m12 5-5 5" stroke="#584953" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M71 109h15v35H71Zm47-2h17v37h-17Z" fill="#BB733E"/>
      <path d="M49 81c15-14 30-17 51-13l40 9 4 27c-15 19-61 26-83 15-23-10-25-29-12-38Z" fill="#E8A052"/>
      <path d="M52 107c21 11 53 16 82 0l-3 10c-24 13-59 13-77 2Z" fill="#F7D9A3"/>
      <path d="M57 102h17v39c0 4-3 7-7 7H54c-4 0-5-3-4-6l6-7Zm54-2h18v41c0 4-2 7-6 7h-15c-4 0-5-3-4-6l6-7Z" fill="#EFAC5F"/>
      <path d="M54 142h18v4H53Zm52 0h21v4h-21Z" fill="#F5D7A6"/>
      <path d="M53 77c1 9 5 16 13 25L64 78l13-6c-1 9 3 19 11 28-2-11-1-21 4-31l11 1c-3 12 0 21 7 28 1-12 4-18 10-24l11 4-8 21-13 5-17-1-18-3-12 4c-10-6-16-18-10-27Z" fill="#614951"/>
      <path d="M57 116l14 5v5l-14-3Zm53-1 18 4v6l-18-4Z" fill="#71504A"/>
      <path d="M121 58c-6-10-3-21 7-23 10-2 17 6 15 15m17 0c0-10 9-17 17-12 8 4 7 15 1 22" fill="#DB9351" stroke="#684C4C" stroke-width="4"/>
      <path d="M119 63c3-13 19-20 33-20 17 0 32 12 34 26 3 17-11 35-32 36-21 1-38-15-35-42Z" fill="#F1AA5B"/>
      <path d="M139 45l8-1 6 16-9-5Zm17-1 9 2-6 13-7 1Zm-35 14 13 2-2 5-13-1Zm-2 12 13 3v6l-12-3Zm66-8-14 2 2 6 13-1Zm1 13-15 2 1 6 12-2Z" fill="#634753"/>
      <path d="M127 82c7-4 14-4 23 1 9-6 21-7 28 0 3 11-10 20-25 20-17 0-30-9-26-21Z" fill="#FDE4B4"/>
      <circle cx="137" cy="70" r="2.8" fill="#46384A"/><circle cx="167" cy="70" r="2.8" fill="#46384A"/>
      <path d="M144 80h13c2 0 3 2 1 4l-5 4h-4l-6-4c-1-2 0-4 1-4Z" fill="#BA786F"/>
      <path d="M151 87v5m-7 1c2 2 6 2 7-1 2 3 5 3 8 1m-25-4-9-1m44 1 8-1" fill="none" stroke="#825D5A" stroke-width="1.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'wolf', name: 'Lobo gris', group: mammals, color: '#8B90A1',
    aliases: ['lobo', 'lobo común'],
    svg: `
      <path d="M52 83c-18 1-38 14-42 32 14 3 29-2 39-12l11-9Z" fill="#788291"/>
      <path d="M11 114c3-12 10-21 19-26-2 9-1 15 3 21-8 6-17 7-22 5Z" fill="#626C80"/>
      <path d="M56 106h13l-4 38h-14Zm57-3h14l8 41h-15Z" fill="#71798B"/>
      <path d="M45 90c6-16 25-24 45-22l43 4c15 3 20 24 7 36-13 16-52 20-80 9-12-5-19-17-15-27Z" fill="#8F98A7"/>
      <path d="M46 94c9-20 29-28 46-26l38 4 9 11c-22 2-38 5-50 10-15 6-27 9-43 1Z" fill="#798595"/>
      <path d="M66 108h14l-5 36c0 3-2 4-5 4H56c-3 0-4-3-2-5l7-7Zm58-4h15l-4 38c0 4-2 6-6 6h-14c-3 0-4-2-3-5l6-8Z" fill="#A1A8B3"/>
      <path d="m117 81 13-38 13 4 13-7 7 21 18 11 12 8-9 13-22 5c-13 1-21 13-29 20l-5-9-11 2-3-11-10-5Z" fill="#9099A9"/>
      <path d="M129 49c-7-11-5-22 2-30 8 5 13 16 12 24m5 0c1-14 7-23 15-26 6 12 3 22-3 33" fill="#7D8799"/>
      <path d="M130 30c5 5 8 11 8 16m18-3c2-7 4-12 6-15" fill="none" stroke="#ABB0BA" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M131 71c10 4 21 4 33-3 10 1 21 5 28 12-5 13-17 19-32 19-13 0-21 11-27 18l-4-12-8-10 9-8Z" fill="#C1C1B9"/>
      <path d="M183 75l10 6-6 7-7-4Z" fill="#4F5367"/><path d="M171 88c5 2 11 1 16-2" fill="none" stroke="#737781" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M151 61l10 1" stroke="#535568" stroke-width="3" stroke-linecap="round"/><circle cx="156" cy="64" r="2.7" fill="#4D4D62"/>
    `,
  },
  {
    id: 'kangaroo', name: 'Canguro rojo', group: mammals, color: '#C7885F',
    aliases: ['canguro', 'canguro gigante rojo'],
    svg: `
      <path d="M92 108c-18 18-50 31-83 35 17 8 34 8 50 4 18-5 32-14 43-23Z" fill="#AD724F"/>
      <path d="M92 113c-13 12-39 25-72 31 29 3 60-7 79-24Z" fill="#C28C62"/>
      <path d="M101 113c16 1 28 14 27 26l20 3c6 1 9 5 6 8h-40c-4-3-4-8-4-12l-6-10Z" fill="#AA704F"/>
      <path d="M118 59c-12 7-11 25-21 31-16 9-21 28-13 39 10 14 29 13 41 0 17-20 9-45 15-65Z" fill="#C78961"/>
      <path d="M129 72c8 11 10 30 3 43-5 12-11 18-20 22 1-16 9-41 17-65Z" fill="#E2AC7B"/>
      <path d="M101 107c13 3 17 18 9 28l22 6c5 1 7 7 2 9h-33c-5 0-8-3-7-7l4-9c-10-5-15-14-11-22 3-5 9-7 14-5Z" fill="#CA8D64"/>
      <path d="M125 81c6 13 17 22 29 19m-32-10c4 11 13 18 25 21" stroke="#A96F51" stroke-width="5.2" fill="none" stroke-linecap="round"/>
      <path d="M125 48c-9-10-12-27-6-40 11 7 16 22 15 36m7 0c1-17 9-30 20-36 6 15-1 31-11 40" fill="#C98F63"/>
      <path d="M124 18c5 7 6 16 6 23m27-24c-7 7-10 14-12 23" stroke="#A87258" stroke-width="2.7" fill="none" stroke-linecap="round"/>
      <path d="M121 50c6-12 22-13 33-8 11 5 15 13 20 18 6 7 3 13-3 17-9 6-22 2-31-4-10-6-21-11-19-23Z" fill="#DBA273"/>
      <path d="M157 67c6-4 13-5 18-3 5 5 1 11-5 14-8 2-17 0-20-5Z" fill="#E8BF8F"/>
      <path d="M169 63c6-2 9 0 9 3s-4 6-8 4-4-5-1-7Z" fill="#6F5554"/>
      <circle cx="149" cy="53" r="3.1" fill="#50424B"/><circle cx="150" cy="52" r="1" fill="#E9C892"/>
      <path d="M166 74h7" stroke="#A57358" stroke-width="1.7" stroke-linecap="round"/>
    `,
  },
  {
    id: 'koala', name: 'Koala', group: mammals, color: '#9B99AD',
    aliases: ['oso marsupial', 'koala australiano'],
    svg: `
      <path d="M68 104c-1-16 13-26 33-26 18 0 34 13 38 32 5 26-8 37-35 37s-38-15-36-43Z" fill="#9D9AAC"/>
      <path d="M86 114c3-13 13-20 25-17 12 4 18 16 13 28-4 12-12 18-21 18-13 0-20-12-17-29Z" fill="#CBC5C4"/>
      <path d="M88 127c-8-9-20-7-22 1-2 8 3 16 14 19l10-1 4-7Zm42 0c9-6 19-1 20 5 1 9-7 16-17 16h-10l-3-9Z" fill="#8B879F"/>
      <path d="M98 108c7 8 16 14 30 14 4 0 7-3 7-6 0-4-3-7-7-7-7 0-10-3-16-8" fill="none" stroke="#A9A1B4" stroke-width="12" stroke-linecap="round"/>
      <path d="M130 117c6-21 18-39 35-57" fill="none" stroke="#7D926F" stroke-width="2.7" stroke-linecap="round"/>
      <path d="M145 89c3-13 11-20 23-20-6 11-11 15-23 20Zm7-10c-8-10-10-19-5-27 6 7 9 15 5 27Zm6-8c2-13 10-22 20-24-2 11-8 18-20 24Z" fill="#91A77D"/>
      <path d="M72 38c-12-9-31-6-35 8-6 19 7 33 23 33 16 0 20-17 18-28Zm56 1c16-12 34-4 37 10 4 17-9 30-25 29-15-1-20-18-12-39Z" fill="#A29FB1"/>
      <path d="M65 44c-13-7-23 0-22 11 1 8 8 18 19 17 7-1 9-17 3-28Zm69 2c13-8 24-2 23 9-1 8-9 16-18 15-9-1-10-14-5-24Z" fill="#D4B9C5"/>
      <path d="M59 69c0-24 17-40 43-40 24 0 42 16 43 39 1 18-15 34-43 34-27 0-43-12-43-33Z" fill="#B0AAB8"/>
      <path d="M60 71c10 5 19 9 26 8l17 2 19-4 22-5c-4 19-19 30-42 30-25 0-39-11-42-31Z" fill="#C6BDC1"/>
      <ellipse cx="104" cy="70" rx="9.9" ry="14" fill="#656176"/>
      <path d="M99 67c1-4 4-6 7-7" fill="none" stroke="#9090A3" stroke-width="2" stroke-linecap="round"/>
      <circle cx="84" cy="68" r="3.6" fill="#5A5368"/><circle cx="124" cy="68" r="3.6" fill="#5A5368"/>
      <path d="M100 88c3 2 6 2 9-1" fill="none" stroke="#8D7784" stroke-width="1.7" stroke-linecap="round"/>
    `,
  },
  {
    id: 'hippopotamus', name: 'Hipopótamo común', group: mammals, color: '#B18FA5',
    aliases: ['hipopótamo', 'hipopótamo del Nilo'],
    svg: `
      <path d="M32 81c-12 4-18 12-17 25" fill="none" stroke="#8A708C" stroke-width="4.3" stroke-linecap="round"/>
      <path d="M45 113h21v32H45Zm51 0h20v32H96Z" fill="#8F7690"/>
      <path d="M31 74c13-18 43-24 72-22 29 3 48 15 53 34 7 27-20 42-56 43-38 2-66-4-74-19-6-10-3-25 5-36Z" fill="#A88EA4"/>
      <path d="M25 100c19 13 62 21 96 9l18 5c-20 17-84 22-109 2-3-4-5-10-5-16Z" fill="#967D98"/>
      <path d="M39 109h24v32c0 4-3 7-7 7H43c-4 0-7-2-7-6Zm69 0h24v32c0 4-3 7-7 7h-14c-4 0-6-3-6-6Z" fill="#AF94A9"/>
      <path d="M41 145v-4m6 4v-4m6 4v-4m57 4v-4m6 4v-4m6 4v-4" stroke="#896E8A" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M124 71c-13-7-15-20-6-23 8-3 15 6 15 15m21 2c1-10 8-17 15-13 6 4 4 12-3 19" fill="#AD8DA3" stroke="#927692" stroke-width="3.2"/>
      <path d="M112 87c1-15 12-28 29-30 18-2 35 8 39 21 9 10 4 27-4 31-13 8-36 10-51 3-8-4-13-15-13-25Z" fill="#B79AAC"/>
      <path d="M134 85c10-9 36-10 51-3 13 7 13 24 2 31-13 8-41 8-54-1-10-7-7-20 1-27Z" fill="#C7A4AD"/>
      <path d="M139 108c14 6 34 8 49 0" stroke="#9F778F" fill="none" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M152 111v6h6v-5m13 0v6h6v-7" fill="#F1D4BD"/>
      <circle cx="137" cy="74" r="3.2" fill="#554952"/><circle cx="163" cy="74" r="3" fill="#554952"/>
      <path d="M147 91h2m27 0h2" stroke="#8C6A83" stroke-width="3.4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'dolphin', name: 'Delfín mular', group: mammals, color: '#79A5B9',
    aliases: ['delfín', 'delfín nariz de botella', 'tonina'],
    svg: `
      <path d="M51 106c-17-16-31-19-43-17 4 10 11 22 27 25-7 9-9 19-6 25 12-3 22-11 28-22Z" fill="#688FA7"/>
      <path d="M46 109c20-10 24-29 49-47 14-11 37-15 55-9 14 5 18 16 19 22l20 6c6 1 8 5 3 8-8 6-20 6-29 4-12 7-26 8-41 9-30 1-51 21-75 16Z" fill="#83AFC1"/>
      <path d="M98 63c2-18 12-31 34-38-8 11-11 23-8 29Z" fill="#638BA4"/>
      <path d="M49 114c32-4 48-20 70-22 22-3 37-3 48-11l24 5c-7 8-18 11-28 7-12 7-27 8-41 9-32 3-49 22-73 16Z" fill="#BFCFD0"/>
      <path d="M124 93c1 14-8 28-27 33 8-10 9-17 8-24-1-8 11-12 19-9Z" fill="#739CB2"/>
      <path d="M80 88c16-17 30-26 52-31" fill="none" stroke="#A7C5CC" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="154" cy="72" r="3.6" fill="#465767"/><circle cx="155" cy="71" r="1.1" fill="#D3DEDA"/>
      <path d="M157 86c5 4 15 5 22 1" fill="none" stroke="#628A9D" stroke-width="1.8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'whale', name: 'Ballena jorobada', group: mammals, color: '#739ebc',
    aliases: ['ballena', 'ballenas', 'jorobada', 'yubarta'],
    svg: `
      <path d="M43 86Q19 65 5 75Q18 98 40 99Q20 113 27 130Q49 121 58 101Z" fill="#537b9f"/>
      <path d="M45 89Q67 79 88 66Q119 41 163 58Q186 66 193 92Q195 117 164 127Q124 140 87 123Q62 111 45 103Z" fill="#739ebc"/>
      <path d="M75 105Q122 114 152 101Q181 88 193 92Q195 117 164 127Q113 142 75 119Z" fill="#b6cbd5"/>
      <path d="M126 100q-12 18-29 27m38-28q-12 24-28 31m38-34q-10 27-25 36" fill="none" stroke="#839fab" stroke-width="1.4"/>
      <path d="M122 106Q117 143 82 150q12-15 14-36l14-11Z" fill="#6084a4"/>
      <path d="M162 107q20-4 29-13" fill="none" stroke="#53718c" stroke-width="2"/>
      <circle cx="173" cy="84" r="3" fill="#253b4d"/>
      <path d="M132 55q0-16-12-23m12 19q4-20 19-22m-19 16v-20" fill="none" stroke="#a9dce0" stroke-width="3.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'manta-ray', name: 'Manta raya', group: fish, color: '#6f8ab0',
    aliases: ['mantarraya', 'mantarrayas', 'manta', 'rayas', 'raya marina'],
    svg: `
      <path d="M86 104Q60 122 32 129Q20 130 10 142" fill="none" stroke="#536e91" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M65 98Q47 76 4 62Q34 46 73 57Q90 63 99 77Q134 66 191 43Q188 83 162 108Q144 124 116 121Q88 122 65 98Z" fill="#748fb5"/>
      <path d="M4 62Q62 53 99 77Q136 66 191 43Q170 70 139 87Q109 99 91 96Q67 78 4 62Z" fill="#819ec2"/>
      <path d="M98 94Q130 80 156 91Q167 97 160 109Q151 124 116 121Q105 115 98 94Z" fill="#4c668c"/>
      <path d="M150 87q19-6 20 1l-9 10-10-1m2 13 13 4q6 7-2 10l-18-5" fill="#637fa3"/>
      <path d="M115 106q9 5 20 0" fill="none" stroke="#abc6d8" stroke-width="2" stroke-linecap="round"/>
      <circle cx="151" cy="95" r="2.9" fill="#24364d"/><circle cx="153" cy="115" r="2.9" fill="#24364d"/>
      <path d="M42 61q26 3 48 18m49-3q18-7 38-20" fill="none" stroke="#adc4d7" stroke-width="1.5" opacity=".65"/>
    `,
  },
  {
    id: 'salamander', name: 'Salamandra común', group: amphibians, color: '#e6b44f',
    aliases: ['salamandra', 'salamandras', 'salamandra de fuego'],
    svg: `
      <path d="M68 106Q40 116 20 101Q5 88 16 70Q9 91 31 96Q47 99 60 90Z" fill="#353b46"/>
      <path d="M64 106Q78 118 107 111Q135 111 147 98Q173 97 186 85Q195 77 182 68Q169 60 149 70Q130 70 110 76Q84 77 63 88Q51 95 64 106Z" fill="#353b46"/>
      <path d="M84 103 72 126 51 135m65-23 7 20 24 7m-26-57 5-20 16-9m24 40 11 16 16 6" fill="none" stroke="#353b46" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M51 135h-8m10 1-5 6m99-3 6 4m-5-4 8-2" stroke="#353b46" stroke-width="4" stroke-linecap="round"/>
      <g fill="#eab948"><path d="M62 93q8-10 18-8l2 10-12 8Zm33-9 10-5 10 7-9 11-11-4Zm27 15 7-9 13 6-8 9Zm24-18 8-8 13 3-4 8Zm21 8 8-4 8 2-5 5Z"/><circle cx="90" cy="108" r="4"/><circle cx="37" cy="102" r="4"/><circle cx="78" cy="117" r="3"/></g>
      <circle cx="171" cy="76" r="3.5" fill="#f3ce68"/><circle cx="172" cy="76" r="1.7" fill="#282b36"/>
    `,
  },
  {
    id: 'chameleon', name: 'Camaleón común', group: reptiles, color: '#8db673',
    aliases: ['camaleón', 'camaleones', 'camaleon verde'],
    svg: `
      <path d="M54 101Q20 87 22 113Q24 136 46 132Q62 129 55 115Q50 108 43 112" fill="none" stroke="#70935e" stroke-width="10" stroke-linecap="round"/>
      <path d="M47 98Q56 62 89 52Q111 43 143 58L153 77Q146 119 106 121Q79 120 47 98Z" fill="#8cb570"/>
      <path d="M57 80q35-32 67-26q-13 12-11 26q-24-9-56 0Zm33 34q18-19 45-18-7 24-45 18Z" fill="#a8c57c"/>
      <path d="M137 79Q137 57 153 42L170 54L177 62L191 73Q193 83 178 86L159 93Z" fill="#91bb76"/>
      <path d="m153 43 11 15-24 6Z" fill="#6e9e60"/>
      <circle cx="167" cy="67" r="12" fill="#bad188"/><circle cx="170" cy="67" r="6" fill="#708352"/><circle cx="171" cy="66" r="3" fill="#324537"/>
      <path d="M178 79h10M76 107l9 16-11 13-15 1m77-34-4 18 17 13 13-1" fill="none" stroke="#648a53" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="m79 62 7-11 8 3 8-8 8 5 9-3 7 8" fill="none" stroke="#719b5f" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'peacock', name: 'Pavo real', group: birds, color: '#4d9c91',
    aliases: ['pavo real', 'pavos reales', 'pavo real azul', 'pavón'],
    svg: `
      <path d="M95 119Q50 124 19 93Q-3 68 20 50Q19 29 44 26Q54 9 76 13Q96-1 113 18Q137 14 150 36Q173 38 177 66Q192 86 170 108Q143 134 95 119Z" fill="#4f957c"/>
      <path d="M96 109Q26 96 29 61Q35 48 50 53Q45 35 65 30Q81 27 91 46Q96 19 110 26Q132 30 129 53Q149 42 159 61Q172 85 116 112Z" fill="#73ab79"/>
      <g fill="#bbcc83" stroke="#357e7b" stroke-width="4"><ellipse cx="42" cy="70" rx="11" ry="8" transform="rotate(33 42 70)"/><ellipse cx="67" cy="50" rx="9" ry="12" transform="rotate(-24 67 50)"/><ellipse cx="110" cy="48" rx="9" ry="12" transform="rotate(14 110 48)"/><ellipse cx="147" cy="69" rx="10" ry="8" transform="rotate(-25 147 69)"/></g>
      <path d="M99 112q17-23 34-19l3 20-24 19-20-11Z" fill="#3d7294"/>
      <path d="M123 117Q112 98 122 77Q133 62 147 73Q156 84 144 91Q135 93 139 106Q141 118 132 126Z" fill="#4b95b1"/>
      <path d="m148 81 14 5-13 6M118 124l-1 18 10 4m3-23 3 18 11 3M136 70l-5-12m7 11 4-12" fill="none" stroke="#ca9b62" stroke-width="3" stroke-linecap="round"/>
      <circle cx="144" cy="80" r="2.5" fill="#243849"/>
    `,
  },
  {
    id: 'toucan', name: 'Tucán toco', group: birds, color: '#eba948',
    aliases: ['tucán', 'tucanes', 'toco'],
    svg: `
      <path d="M74 108 43 144 25 139 53 103Z" fill="#35444e"/>
      <path d="M57 103Q58 74 83 68Q113 57 134 86Q141 112 117 126Q86 141 66 124Q57 118 57 103Z" fill="#34424e"/>
      <path d="M80 90Q85 116 110 120Q91 134 76 121Q66 112 71 95Z" fill="#4b5960"/>
      <path d="M100 75Q96 52 109 39Q125 23 144 35Q159 47 151 67Q147 85 131 90Q112 94 100 75Z" fill="#33414b"/>
      <path d="M108 65Q114 88 132 86Q145 81 149 68q-17 17-33-6Z" fill="#efdfba"/>
      <path d="M143 43Q179 35 195 58Q203 72 181 77Q164 81 145 71Z" fill="#eead4f"/>
      <path d="M184 49q14 7 13 18-4 10-15 10Z" fill="#555663"/>
      <path d="M150 66q20 7 36 4" fill="none" stroke="#c98747" stroke-width="2"/>
      <circle cx="138" cy="52" r="7" fill="#7ebebc"/><circle cx="140" cy="52" r="3.3" fill="#22323a"/>
      <path d="M88 125l-4 16 12 5m10-19-2 14 12 5" fill="none" stroke="#789492" stroke-width="4" stroke-linecap="round"/>
    `,
  },
];
