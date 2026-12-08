const extraterrestrials = 'Extraterrestres';
const people = 'Personas';

export const characters = [
  {
    id: 'alien-green', name: 'Viajero verde', group: extraterrestrials, color: '#92B66F',
    aliases: ['alien', 'extraterrestre', 'marciano', 'alien verde', 'extraterrestre verde'],
    svg: `
      <path d="M76 91c-11 2-16 10-19 22m65-22c12-3 21 3 28 14" fill="none" stroke="#5B6C77" stroke-width="13" stroke-linecap="round"/>
      <circle cx="56" cy="116" r="8" fill="#A9C975"/><circle cx="153" cy="107" r="8" fill="#A9C975"/>
      <path d="M82 112h12v30h-17Zm22 0h12l9 30h-16Z" fill="#6D7A88"/>
      <path d="M79 137c-9 1-16 5-16 10 0 2 4 3 8 3h20c5 0 6-3 5-6l-1-6Zm28 0c4 0 12-1 17 2 8 3 12 7 12 9 0 2-3 2-7 2h-19c-5 0-6-3-5-6Z" fill="#4F5A74"/>
      <path d="M80 89c7-8 33-10 42 0 6 8 7 21 2 32-8 10-39 11-47 1-7-9-4-24 3-33Z" fill="#7489A3"/>
      <path d="M80 111c13 5 28 5 45-1l-1 9c-11 8-31 9-45 1Z" fill="#5E7490"/>
      <circle cx="101" cy="104" r="5.8" fill="#DBD881"/><circle cx="102" cy="103" r="2.3" fill="#F5E7AE"/>
      <path d="M80 34c-5-11-7-18-3-24m40 25c3-11 8-16 15-19" fill="none" stroke="#7D9B64" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="78" cy="10" r="5.8" fill="#A6C377"/><circle cx="133" cy="16" r="5.8" fill="#AAC981"/>
      <path d="M63 41c13-17 42-23 63-15 23 8 28 29 15 46-12 17-27 24-41 24-17 0-33-11-41-28-5-11-3-20 4-27Z" fill="#9BC177"/>
      <path d="M115 25c21 1 35 16 33 29-1 15-16 31-35 39 11-11 17-24 18-40 1-11-5-21-16-28Z" fill="#AFD385"/>
      <ellipse cx="83" cy="56" rx="12" ry="17" transform="rotate(-27 83 56)" fill="#43535A"/>
      <ellipse cx="124" cy="54" rx="12" ry="17" transform="rotate(23 124 54)" fill="#43535A"/>
      <ellipse cx="82" cy="50" rx="4" ry="5.5" transform="rotate(-26 82 50)" fill="#D7E8C5"/>
      <ellipse cx="125" cy="48" rx="3.7" ry="5.2" transform="rotate(21 125 48)" fill="#DAEAC5"/>
      <path d="M97 78c4 5 10 5 14-1" fill="none" stroke="#64835D" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M74 74h8m43-2h8" stroke="#CFD18A" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'alien-jelly', name: 'Medusa cósmica', group: extraterrestrials, color: '#A78CC3',
    aliases: ['medusa alienígena', 'criatura gelatinosa', 'alien gelatinoso', 'extraterrestre morado'],
    svg: `
      <path d="M79 97c-16 8-7 27-19 34-6 4-14 0-13-7m49-25c-7 13 3 20-4 34-2 5-5 9-10 11m32-46c12 13 1 27 11 36 5 4 13 2 17-4m-12-33c14 2 16 15 28 15 6 0 9-4 10-8" fill="none" stroke="#927DAA" stroke-width="8" stroke-linecap="round"/>
      <path d="M90 98c-4 13 6 26-1 40m19-42c-6 15-4 33 6 44 3 4 8 6 12 4" fill="none" stroke="#B29ACB" stroke-width="10" stroke-linecap="round"/>
      <path d="M57 55c8-18 25-28 44-28 29 0 51 20 52 49 1 13-3 22-11 25-8 4-14 1-20 0-10-2-14 6-23 6-10 0-14-8-20-7-7 1-10 5-17 2-12-5-15-27-5-47Z" fill="#A789C4"/>
      <path d="M58 60c6-18 24-33 45-33 25 0 44 16 49 42-16-10-37-12-57-5-18 6-29 5-37-4Z" fill="#BEA4D4"/>
      <path d="M75 50c7-8 16-11 27-10" fill="none" stroke="#D7C2E6" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M55 78c11 8 20 6 32 3 15-4 28-4 40-2 10 2 18 2 25-4" stroke="#D6B8DE" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="93" cy="70" rx="6.4" ry="8.7" fill="#534960"/><ellipse cx="125" cy="68" rx="6.7" ry="9" fill="#534960"/>
      <circle cx="95" cy="67" r="1.9" fill="#F4E4E8"/><circle cx="127" cy="65" r="1.9" fill="#F4E4E8"/>
      <path d="M101 85c4 5 9 5 13-1" fill="none" stroke="#685170" stroke-width="2" stroke-linecap="round"/>
      <circle cx="80" cy="83" r="3.7" fill="#DDAECF"/><circle cx="133" cy="80" r="3.7" fill="#DDAECF"/>
      <path d="M46 48v11m-5-5h10m109 9v9m-4-5h9" stroke="#D8C588" stroke-width="2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'alien-robot', name: 'Robot de otro mundo', group: extraterrestrials, color: '#DA9562',
    aliases: ['robot extraterrestre', 'androide espacial', 'robot', 'autómata'],
    svg: `
      <path d="M83 111v29m32-29v29" stroke="#625967" stroke-width="9" stroke-linecap="round"/>
      <path d="M68 147c0-7 7-11 16-11h12v13H72c-3 0-4-1-4-2Zm38-11h12c9 0 16 4 16 11 0 1-1 2-4 2h-24Z" fill="#BE754D"/>
      <path d="M76 87c-12 2-18 10-21 22m69-22c12 2 18 10 21 22" fill="none" stroke="#7D6E79" stroke-width="10" stroke-linecap="round"/>
      <path d="M49 107c-6 3-7 12-1 15 5 2 10-3 9-7l-4 3-4-4 4-3c0-2-2-4-4-4Zm101 0c6 3 7 12 1 15-5 2-10-3-9-7l4 3 4-4-4-3c0-2 2-4 4-4Z" fill="#DB935F"/>
      <path d="M80 82h38c7 0 12 6 12 13v20c0 7-5 12-12 12H80c-7 0-12-5-12-12V95c0-7 5-13 12-13Z" fill="#D48B5F"/>
      <path d="M74 114h54v6c-2 5-4 7-10 7H80c-4 0-7-2-8-5Z" fill="#C17B56"/>
      <path d="M86 96h26c4 0 6 3 6 6v5c0 4-2 6-6 6H86c-4 0-6-2-6-6v-5c0-3 2-6 6-6Z" fill="#F5C48A"/>
      <circle cx="91" cy="105" r="3" fill="#8AAE97"/><circle cx="101" cy="105" r="3" fill="#A57B67"/><circle cx="111" cy="105" r="3" fill="#CE8960"/>
      <path d="M102 38V15l14-8" fill="none" stroke="#786D78" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="116" cy="7" r="5.5" fill="#A8C689"/>
      <rect x="55" y="47" width="15" height="22" rx="6" fill="#B0775B"/><rect x="131" y="47" width="15" height="22" rx="6" fill="#B0775B"/>
      <rect x="61" y="29" width="79" height="56" rx="17" fill="#E0A172"/>
      <rect x="68" y="38" width="65" height="38" rx="12" fill="#625D73"/>
      <path d="M72 53c1-9 5-12 13-12h35" fill="none" stroke="#79768E" stroke-width="2" stroke-linecap="round"/>
      <rect x="83" y="49" width="7.4" height="11" rx="3.5" fill="#C9D797"/><rect x="109" y="49" width="7.4" height="11" rx="3.5" fill="#C9D797"/>
      <path d="M94 64c3 5 8 5 11 0" fill="none" stroke="#C9D797" stroke-width="1.8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'person-explorer', name: 'Exploradora', group: people, color: '#B99158',
    aliases: ['persona', 'explorador', 'humana', 'humano', 'naturalista', 'senderista'],
    svg: `
      <path d="M76 81c-9-5-17 2-18 13l-2 16c-1 6 3 10 8 11l14 2Z" fill="#677D64"/>
      <path d="M59 102h16v14H62c-3 0-4-2-4-5Z" fill="#829772"/>
      <path d="M84 112h16l-2 27H84Zm19 0h16l8 28h-17Z" fill="#6E7D68"/>
      <path d="M85 135h13v11c0 3-2 4-5 4H74c-3 0-4-2-3-4 2-4 8-7 14-8Zm27 0h15l4 7c6 1 12 3 13 6 0 1-1 2-4 2h-24c-4 0-5-2-5-5Z" fill="#725345"/>
      <path d="M80 78c8-7 24-8 35-1 9 6 11 20 10 35-7 7-19 10-29 9-13 0-21-3-21-11-1-14 0-27 5-32Z" fill="#C39258"/>
      <path d="M94 78c-2 7-5 18-5 33h-6c0-12 0-22 5-33Z" fill="#87996E"/>
      <path d="M77 89c-5 4-9 13-9 20 0 4 2 7 5 7 4 0 8-6 10-12" fill="none" stroke="#B78256" stroke-width="11" stroke-linecap="round"/>
      <path d="M73 110c-6 3-7 9-3 13 4 3 8-1 9-6" fill="#9D6652"/>
      <path d="M99 74h12l7 13-11 6-9-12-7 8-6-5Z" fill="#D3A85F"/>
      <path d="M116 89c5 0 10 8 15 12l10-7" fill="none" stroke="#B48255" stroke-width="11" stroke-linecap="round"/>
      <path d="m136 88 15-4 11 1-2 18-12 3-11-2Z" fill="#BDC58D" stroke="#8C9B71" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="m148 85-1 20m-7-8c5 0 7-5 11-3 3 1 6 2 9-1" fill="none" stroke="#819D82" stroke-width="1.4"/>
      <circle cx="138" cy="93" r="5" fill="#A56E54"/>
      <path d="M72 43c0-15 12-24 27-24s29 10 29 26c0 13-5 22-15 29-16 4-34-2-40-15-2-6-3-11-1-16Z" fill="#54424D"/>
      <path d="M76 66c-9 2-12 11-10 16 8 4 16 0 18-7l-1-8Z" fill="#594451"/>
      <path d="M96 38c13-6 28 2 29 12l1 6 4 3c1 2-2 4-5 5-2 11-11 17-22 17-14 0-23-10-24-21-1-10 7-18 17-22Z" fill="#B9805F"/>
      <path d="M92 41c0 6-4 11-10 15l-4-6 5-9Z" fill="#56424B"/>
      <path d="M115 67c3 2 6 1 8-1" fill="none" stroke="#744A49" stroke-width="1.7" stroke-linecap="round"/>
      <circle cx="114" cy="53" r="2.7" fill="#3D343D"/>
      <path d="M77 34c2-17 12-26 26-26s22 10 24 28l-50 1Z" fill="#929B6D"/>
      <path d="M78 26c13 4 31 4 48 1l2 10-51 1Z" fill="#697D62"/>
      <ellipse cx="102" cy="39" rx="42" ry="8.5" fill="#A6AC79"/>
      <path d="M69 38c17-2 39-3 66-2" fill="none" stroke="#C1BC87" stroke-width="2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'person-diver', name: 'Buzo', group: people, color: '#70A4AB',
    aliases: ['buceador', 'buceadora', 'buzo submarino', 'submarinista', 'persona buceando'],
    svg: `
      <rect x="58" y="74" width="20" height="50" rx="9" fill="#D7AB5C"/>
      <path d="M64 79v38m-5-26h18m-18 18h18" stroke="#B88A51" stroke-width="2" stroke-linecap="round"/>
      <path d="M66 78c0-7 5-10 12-9" fill="none" stroke="#6C6D73" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M82 112h16l-1 32H80Zm21 0h16l9 30h-17Z" fill="#626D7A"/>
      <path d="M83 136h14l1 9c1 3-1 5-5 5H68c-4 0-5-1-4-3l4-6Zm26 1h15l18 6c3 1 4 3 4 5 0 1-1 2-4 2h-29c-4 0-5-2-5-5Z" fill="#D9A35B"/>
      <path d="M77 80c6-8 32-10 44-1 6 6 7 22 4 36-4 8-13 10-24 10-14 0-26-2-28-13-1-11 0-24 4-32Z" fill="#6D7F89"/>
      <path d="M89 80c-4 13-4 22-3 36m28-36c-1 11 0 25 6 36" fill="none" stroke="#85AFB2" stroke-width="4" stroke-linecap="round"/>
      <path d="M77 85c-8 6-9 19-11 27m58-25c10 8 11 15 14 27" fill="none" stroke="#657685" stroke-width="12" stroke-linecap="round"/>
      <circle cx="66" cy="115" r="6.8" fill="#D5A45E"/><circle cx="138" cy="115" r="6.8" fill="#D5A45E"/>
      <path d="M74 83v-4c8 6 19 8 29 8 11 0 20-3 26-8l2 7c-9 10-46 11-57-3Z" fill="#56727E"/>
      <path d="M68 55c0-22 12-36 34-36 24 0 38 16 38 37 0 22-15 35-37 35-24 0-35-14-35-36Z" fill="#667687"/>
      <path d="M82 55c3-13 17-22 31-22 15 0 25 9 26 20 3 17-9 31-27 31-22 0-34-13-30-29Z" fill="#BE9A75"/>
      <path d="M130 72c15 3 19-4 19-13V36" fill="none" stroke="#5D7B86" stroke-width="5" stroke-linecap="round"/>
      <path d="M149 45v-9" stroke="#D9A35B" stroke-width="5" stroke-linecap="round"/>
      <path d="M91 47h39c6 0 8 4 8 9 0 8-7 13-14 13-4 0-8-2-10-5-4 4-11 6-16 5-8-1-13-6-13-13 0-5 2-9 6-9Z" fill="#91C3BB" stroke="#536F7F" stroke-width="3.2"/>
      <path d="M93 55l11-4m15 7 9-6" stroke="#C5E4D2" stroke-width="2.1" stroke-linecap="round"/>
      <ellipse cx="121" cy="74" rx="7" ry="4.5" fill="#516C7B"/>
      <circle cx="158" cy="25" r="4.4" fill="none" stroke="#91BDBC" stroke-width="1.9"/><circle cx="168" cy="14" r="6.1" fill="none" stroke="#91BDBC" stroke-width="1.9"/>
    `,
  },
  {
    id: 'person-astronaut', name: 'Astronauta', group: people, color: '#ABB4C4',
    aliases: ['cosmonauta', 'persona en el espacio', 'viajero espacial', 'astronauta lunar'],
    svg: `
      <rect x="64" y="68" width="22" height="51" rx="7" fill="#A9A9B9"/>
      <path d="M68 80h12m-13 10h13m-13 10h13" fill="none" stroke="#908FA6" stroke-width="2" stroke-linecap="round"/>
      <path d="M81 111h17l-1 29H80Zm22 0h16l7 29h-17Z" fill="#CDC6CB"/>
      <path d="M82 137h15v11c0 1-1 2-4 2H70c-2 0-3-1-2-3 1-5 8-9 14-10Zm26 0h17l5 5c5 0 11 3 11 6 0 1-1 2-3 2h-27c-3 0-4-1-4-3Z" fill="#827F98"/>
      <path d="M82 136h15v5H79Zm26 0h17l4 5h-21Z" fill="#A8A4B7"/>
      <path d="M79 82c8-6 32-8 43 0 7 6 10 21 6 33-2 7-14 11-28 11-17 0-26-4-28-14-3-11 0-24 7-30Z" fill="#E8DFC9"/>
      <path d="M75 111c10 5 33 6 54 0l-1 5c-7 11-47 14-53 1Z" fill="#CCBEBA"/>
      <path d="M77 88c-12 4-17 12-19 24m67-23c12 3 17 11 20 23" fill="none" stroke="#D8D0C5" stroke-width="13" stroke-linecap="round"/>
      <path d="M57 111c-6 4-8 11-4 15 5 5 12 0 14-4 2-5-1-11-5-12Zm91 0c6 4 8 11 4 15-5 5-12 0-14-4-2-5 1-11 5-12Z" fill="#8B8BA5"/>
      <rect x="90" y="94" width="26" height="17" rx="3.5" fill="#B6AEB5"/>
      <circle cx="96" cy="101" r="2.2" fill="#B87266"/><circle cx="103" cy="101" r="2.2" fill="#98B085"/>
      <path d="M96 106h13" stroke="#E4DDC9" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M77 83c8 4 17 6 27 6 11 0 21-3 27-7v7c-8 7-35 9-52 2Z" fill="#B47977"/>
      <path d="M65 52c0-24 15-39 39-39s41 16 41 39c0 21-17 36-41 36-25 0-39-15-39-36Z" fill="#E5DCC8"/>
      <path d="M75 37c5-13 19-19 30-19 21 0 34 13 35 32 1 21-12 30-28 32-19 2-36-9-41-24-3-8-1-16 4-21Z" fill="#BFB9C6"/>
      <path d="M82 43c5-12 16-16 30-16 17 0 29 11 30 24 2 15-10 26-26 26-19 0-33-9-36-22-1-5 0-9 2-12Z" fill="#63748C"/>
      <path d="M89 45c8-9 22-13 35-10m-31 17c4-5 9-8 14-10" fill="none" stroke="#A2B9BE" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M66 46c3-3 9-3 12 0v16c-3 5-10 4-12 1-2-4-2-12 0-17Z" fill="#9E9CB2"/>
      <path d="M68 53h5m-5 5h5" stroke="#C5C2CC" stroke-width="1.5" stroke-linecap="round"/>
    `,
  },
];
