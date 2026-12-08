const group = 'Personas';

export const morePeople = [
  {
    id: 'person-musician', name: 'Músico', group, color: '#B384B1',
    aliases: ['música', 'musica', 'instrumentista', 'guitarrista', 'artista musical', 'cantante'],
    grip: [149, 91],
    svg: `
      <path d="M80 108h18v33H78Zm24 0h16l9 33h-18Z" fill="#68677F"/>
      <path d="M79 136h19v11c-1 2-3 2-5 2H70c-3 0-4-2-3-4 2-5 7-7 12-8Zm32 0h17l3 5c7 2 12 4 13 7 0 1-1 2-4 2h-24c-4 0-6-2-6-6Z" fill="#56465F"/>
      <path d="M74 145h15m30 0h19" stroke="#C5A198" stroke-width="2" stroke-linecap="round"/>
      <path d="M82 76c10-6 21-8 32-3 10 6 15 17 12 36-11 12-42 14-51 1-4-13 0-29 7-34Z" fill="#99729F"/>
      <path d="M76 87c-9 4-10 13-16 17l18 3" fill="none" stroke="#A57CA9" stroke-width="12" stroke-linecap="round"/>
      <path d="M74 103c6-3 12-3 14 2s-2 10-7 10l-8-3Z" fill="#9C634F"/>
      <path d="M94 76q14 0 19 6l7 32c-10 6-17 7-25 4-3-16-3-24-1-42Z" fill="#D4B484"/>
      <path d="M94 76l-3 9-5 1 6 8 3 22-7-28 5-14Zm17 2 4 5 1 11 7-2-7-15Z" fill="#774E84"/>
      <path d="M118 85c6 3 10 12 19 13l9-6" fill="none" stroke="#A37DA9" stroke-width="12" stroke-linecap="round"/>
      <path d="M144 87c4-4 10-2 13 1s1 9-3 10c-5 1-9-2-11-4-2-3-1-5 1-7Z" fill="#A36A53"/>
      <path d="M148 90q4-2 7 1" fill="none" stroke="#BF8B69" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M76 45c1-19 14-32 30-33 17 0 31 12 32 29l-2 13c-4 15-15 19-31 20-13 1-25-7-28-14l-3-15Z" fill="#51404C"/>
      <path d="M99 34c15-6 30 1 33 11l1 9 4 5c1 2-2 4-6 4-2 11-12 16-25 16-14-2-24-12-22-27 2-8 7-15 15-18Z" fill="#AE7457"/>
      <path d="M113 65c1-3 7-5 11-4 3 0 6 1 8 4-6 2-12-2-14-1-3 3-7 4-10 3Z" fill="#55424E"/>
      <path d="M118 70q5 3 11-1" stroke="#7B4C4C" stroke-width="1.5" stroke-linecap="round" fill="none"/>
      <circle cx="120" cy="50" r="2.8" fill="#413545"/>
      <path d="M78 37c-1-15 11-28 28-28 17 0 31 11 31 28-14-5-44-5-59 0Z" fill="#846882"/>
      <path d="M77 33c17-4 41-6 59 0l1 7c-22-4-42-3-60 2 0 0-3-6 0-9Z" fill="#A385A4"/>
      <path d="M87 30q16-6 33-2m-17-15 6 1" stroke="#C1A2BC" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    `,
  },
  {
    id: 'person-conductor', name: 'Directora de orquesta', group, color: '#9E8FAA',
    aliases: ['director de orquesta', 'directora', 'director', 'maestra de orquesta', 'director musical', 'batuta'],
    grip: [149, 62],
    svg: `
      <path d="M79 106h21l-2 37H79Zm24 0h16l8 37h-18Z" fill="#6C607B"/>
      <path d="M79 138h18v9c-1 2-3 3-5 3H69c-4 0-4-2-3-4 2-4 7-6 13-8Zm31 0h16l4 4c7 1 11 3 13 6 0 1-1 2-4 2h-24c-4 0-6-2-6-5Z" fill="#4B4159"/>
      <path d="M82 72c7-6 24-7 35-2 10 9 12 23 9 38-4 12-38 17-50 5-3-12-1-32 6-41Z" fill="#8C7C9B"/>
      <path d="M103 73c-5 15-10 23-8 43l13 3 5-33-5-14Z" fill="#E9CCB6"/>
      <path d="m108 78 6 7 2 6-10 1-5-6 1-5Z" fill="#C27175"/>
      <path d="M87 74l-5 12 6 5-2 6 10 16m19-38 7 11-5 4 3 6-9 13" stroke="#6F607C" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M81 87c-10 4-15 12-24 12l-11-6" fill="none" stroke="#897899" stroke-width="12" stroke-linecap="round"/>
      <path d="M49 91c-4-5-9-5-12-1-3 4 0 8 4 9 6 2 10-2 8-8Z" fill="#D7A78F"/>
      <path d="M119 82c10-2 15-6 23-14l4-4" stroke="#9B89AA" stroke-width="12" stroke-linecap="round" fill="none"/>
      <path d="M144 57c2-3 7-4 10-1 3 3 4 8 1 11-4 3-9 2-12-2-2-2-2-6 1-8Z" fill="#D9AA94"/>
      <path d="M145 62q4-2 8 0" stroke="#EBBBA2" stroke-width="1.6" stroke-linecap="round" fill="none"/>
      <circle cx="78" cy="30" r="13" fill="#D9C5C6"/><circle cx="73" cy="23" r="5.5" fill="#E5D4CE"/>
      <path d="M79 37c0-15 13-24 29-24 17 0 28 10 28 27l-1 16c-2 15-16 22-33 22-16-3-25-13-24-28Z" fill="#CCB8C0"/>
      <path d="M98 33c13-5 29 0 34 12l1 6 4 4c2 2 0 4-5 6-4 11-12 16-22 16-12 0-23-8-24-20-1-11 3-21 12-24Z" fill="#E1B3A0"/>
      <path d="M83 39c2-14 11-23 24-25 12 6 19 16 29 23-16 0-25-2-33-7-4 8-10 13-19 15Z" fill="#E7D3D0"/>
      <path d="M89 33q6-12 15-14m18 11 10 4" stroke="#F6E2D8" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M98 49h35m-36 0 1 9 10 1 3-10m9 1 2 9h8l3-9" stroke="#8E6D7B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <circle cx="103" cy="53" r="2.1" fill="#5B465B"/><circle cx="125" cy="53" r="2.1" fill="#5B465B"/>
      <path d="M119 67q6 1 10-2" stroke="#AF7775" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    `,
  },
  {
    id: 'person-dancer', name: 'Bailarina', group, color: '#DE8E96',
    aliases: ['bailarín', 'bailador', 'bailadora', 'danza', 'artista de danza'],
    grip: [153, 66],
    svg: `
      <path d="M92 107c1 10 10 19 11 33h8c1-17-2-29-7-39Zm9 10c-16 2-26 12-42 17l-1 7c24-5 40-11 51-17Z" fill="#A96F68"/>
      <path d="M103 137h8c3 5 8 7 9 10-1 3-19 2-21 0-2-3 3-6 4-10Zm-46-5c5-2 7 4 5 8-4 4-9 8-15 6-4-2 0-7 4-9Z" fill="#BB687F"/>
      <path d="M81 76c7-8 27-11 35-4 8 5 7 15 7 22-3 8-34 13-45 4-2-7-2-16 3-22Z" fill="#DA8A91"/>
      <path d="M83 80c-9 6-14 14-25 14-11-1-18-7-22-13" fill="none" stroke="#C38175" stroke-width="7" stroke-linecap="round"/>
      <path d="M39 80c-2-4-9-6-11-2-3 3 1 8 6 9 3 1 6-3 5-7Z" fill="#C58E7D"/>
      <path d="M118 82c9-1 18-5 25-11l7-4" fill="none" stroke="#C2877B" stroke-width="7" stroke-linecap="round"/>
      <path d="M150 61c3-3 8-1 9 2 2 4-1 8-4 9-4 0-7-3-7-7Z" fill="#CC9480"/>
      <path d="M84 91c11 4 27 3 39-2l4 9c-10 8-34 9-46 2Z" fill="#D3A466"/>
      <path d="M83 97c13 6 26 5 43-1 11 10 27 11 37 6-2 18-19 27-39 28-24 3-46 1-61-8-7-4-9-10-11-15 13 2 26-2 31-10Z" fill="#CA7889"/>
      <path d="M83 98c12 5 25 6 43-1 12 11 29 12 38 5-2 8-14 16-25 18-24 6-49 4-68-3-7-3-14-6-18-10 15 3 25 1 30-9Z" fill="#E9999B"/>
      <path d="M87 103c-7 6-11 8-21 10m32-9c-4 8-8 13-12 16m36-19c3 8 13 11 25 13m-38-9c0 7 1 12 5 17" stroke="#F7B1A9" stroke-width="2" stroke-linecap="round" fill="none"/>
      <circle cx="74" cy="29" r="12" fill="#60445A"/><circle cx="78" cy="23" r="6" fill="#785369"/>
      <path d="M76 44c4-18 18-30 37-25 18 4 25 20 21 36-3 15-16 25-33 23-19-5-31-17-25-34Z" fill="#66475D"/>
      <path d="M96 39c15-8 28-2 33 6l3 9 5 4c2 2 0 4-6 6-5 10-12 14-23 13-15-1-23-16-20-28 1-4 3-8 8-10Z" fill="#C8927B"/>
      <path d="M94 38c-2 10-6 16-13 20l-4-6 3-13Zm4-7c13-3 24 0 31 7-15-1-23 4-36 3Z" fill="#66475D"/>
      <path d="M85 34q9-10 16-11" stroke="#E39B91" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="121" cy="51" r="2.5" fill="#4E3C52"/><circle cx="93" cy="61" r="3.4" fill="#EDD39C"/>
      <path d="M120 67q4 2 8-2" stroke="#8F5661" stroke-width="1.5" stroke-linecap="round" fill="none"/>
    `,
  },
  {
    id: 'person-scientist', name: 'Científica', group, color: '#BFCED1',
    aliases: ['científico', 'investigadora', 'investigador', 'bióloga', 'químico', 'laboratorista'],
    grip: [151, 94],
    svg: `
      <path d="M80 113h20l-1 29H79Zm24 0h17l7 30h-17Z" fill="#7B819B"/>
      <path d="M80 137h19v10c0 2-1 3-5 3H71c-4 0-5-2-3-4 2-4 8-6 12-8Zm31 0h16l4 6c7 1 12 4 13 6 0 1-1 2-4 2h-24c-4 0-6-2-6-5Z" fill="#62677F"/>
      <path d="M81 74c7-5 26-8 35 0 9 7 10 27 13 40l2 20c-10 6-35 8-57 3-1-26-3-52 7-63Z" fill="#D1DBD5"/>
      <path d="M95 74q7-4 17-1l4 12-4 49H98Z" fill="#93ABA7"/>
      <path d="M85 74c-10 3-14 18-18 31l-2 7m53-28c7 4 8 13 17 16l13-6" stroke="#CBDBD7" stroke-width="13" stroke-linecap="round" fill="none"/>
      <path d="M65 109c-7 2-8 8-5 12 3 4 9 2 12-2 2-4-1-10-7-10Z" fill="#A093C5"/>
      <path d="M144 89c3-4 9-4 12-2l5 5c3 4-2 7-6 8-6 1-11-1-12-5-1-2 0-5 1-6Z" fill="#A396CD"/>
      <path d="M148 91q4-1 7 1" stroke="#C7B6D9" stroke-width="1.6" stroke-linecap="round" fill="none"/>
      <path d="M91 76l-6 11 6 7-3 9 8 16m19-43 5 9-6 10 3 7-6 18" fill="none" stroke="#A1B6B5" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M78 111h14v11H79m35-13h11v11h-10" stroke="#ADBEBB" stroke-width="1.6" fill="none" stroke-linejoin="round"/>
      <path d="M73 42c0-19 13-32 29-33 21-1 36 13 37 31 1 23-13 39-35 37-20-3-31-14-31-35Z" fill="#575676"/>
      <path d="M82 49c3-15 13-24 26-23 16 2 24 12 25 23l1 8 5 5c2 2-1 4-7 6-4 8-14 11-22 11-16 0-30-9-28-30Z" fill="#C08C6C"/>
      <path d="M79 37c3-16 15-23 26-23 14 1 26 8 30 20-12 0-20-3-29-9-6 8-15 13-27 15Z" fill="#56536F"/>
      <path d="M82 31c6-10 12-13 23-14m15 6q7 3 11 9" stroke="#77758D" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M89 50h46" stroke="#515A71" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <circle cx="101" cy="52" r="8.2" fill="#ABD2CF" fill-opacity=".54" stroke="#545F78" stroke-width="2.5"/>
      <circle cx="125" cy="51" r="8" fill="#ABD2CF" fill-opacity=".54" stroke="#545F78" stroke-width="2.5"/>
      <path d="M96 50l8-4m16 3 8-4" stroke="#CFDFD4" stroke-width="1.45" stroke-linecap="round"/>
      <circle cx="103" cy="52" r="2.2" fill="#4D4159"/><circle cx="126" cy="52" r="2.2" fill="#4D4159"/>
      <path d="M119 69q5 2 10-1" stroke="#8C5E65" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    `,
  },
  {
    id: 'person-cyclist', name: 'Ciclista', group, color: '#8ABABC',
    aliases: ['ciclista deportivo', 'ciclista profesional', 'persona en bicicleta', 'aficionado al ciclismo', 'deportista de ciclismo'],
    grip: [155, 88],
    svg: `
      <path d="M87 104c14 1 25 10 30 19l-15 15-9-3 11-12-17-8Z" fill="#AA7A6C"/>
      <path d="M82 108c9-4 18-3 22 5-1 7-9 10-16 14l-16 12-8-8 16-14Z" fill="#BE8B78"/>
      <path d="M92 132l10 4 8 3c6 0 10 2 9 6-1 3-25 5-32 3-4-2 2-12 5-16Zm-28-2 9 8-7 5c-1 4-4 6-13 6-8 1-15 0-13-5 5-9 15-4 24-14Z" fill="#66778C"/>
      <path d="M49 143h12m35 0h15" stroke="#B9BFA4" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M82 88c-7 8-7 18 2 25l19 7 13-9-11-7 13-9-9-13Z" fill="#5B7890"/>
      <path d="M86 93c-1 8 1 14 12 19l9 4 8-6-10-6 13-9Z" fill="#688C9C"/>
      <path d="M83 96c3-22 19-38 40-41 9-1 18 5 18 14-3 13-15 25-28 31-11 4-21 1-30-4Z" fill="#88B8A9"/>
      <path d="M92 85c-2 4-2 9-3 12l6 2c6-15 20-29 42-35l-4-5c-18 1-34 11-41 26Z" fill="#D4C777"/>
      <path d="M126 70c6 7 9 16 16 22l10-4" fill="none" stroke="#C28E77" stroke-width="8.5" stroke-linecap="round"/>
      <path d="M125 69q2 5 5 8" fill="none" stroke="#82B4AB" stroke-width="12" stroke-linecap="round"/>
      <path d="M150 84c3-3 9-3 12 1 3 3 0 9-4 9-6 0-11-5-8-10Z" fill="#5C7784"/>
      <path d="m152 85 5 2" stroke="#98B5B0" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M100 36c5-14 18-23 33-21 20 3 27 14 24 31-3 14-12 23-27 23-17-2-33-17-30-33Z" fill="#665362"/>
      <path d="M129 29c13-5 23 4 26 13l1 5 4 4c1 2-1 4-6 6-3 7-12 11-21 8-12-4-15-11-15-22 1-7 4-11 11-14Z" fill="#C8907A"/>
      <path d="M101 34c5-18 20-26 34-24 17 1 27 12 28 23l-11 7c-21-3-35-6-50 2Z" fill="#78AEB2"/>
      <path d="M108 29c7-13 23-16 35-13 7 2 11 4 16 10-13-6-34-5-51 3Z" fill="#B3D2C2"/>
      <path d="M107 35q12-3 21-4m8 0 12 1m-38 8 10-2" stroke="#557E93" stroke-width="2.7" stroke-linecap="round" fill="none"/>
      <path d="M125 38l1 17 7 8m4-21 20 2-3 8-13 0Z" stroke="#647B8F" stroke-width="2" stroke-linejoin="round" fill="none"/>
      <path d="m141 47 12 1" stroke="#A5BCC0" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M145 59q4 1 8-2" stroke="#875B61" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    `,
  },
  {
    id: 'person-carpenter', name: 'Carpintera', group, color: '#BF9571',
    aliases: ['carpintero', 'ebanista', 'trabajadora de madera', 'constructora', 'tallista'],
    grip: [151, 96],
    svg: `
      <path d="M79 113h22l-1 31H80Zm25 0h20l6 31h-20Z" fill="#647E8E"/>
      <path d="M80 137h20v10c0 2-1 3-5 3H72c-4 0-5-2-4-4 2-5 8-8 12-9Zm31 0h17l3 6c8 2 14 4 14 7 0 1-1 2-4 2h-25c-4 0-6-2-6-5Z" fill="#76594F"/>
      <path d="M77 82c7-10 28-12 42-5 10 6 11 23 10 36-9 11-46 14-57 2-2-14 0-26 5-33Z" fill="#7094A3"/>
      <path d="M75 87c-10 4-13 18-16 24m61-25c10 3 11 11 16 14l11-3" fill="none" stroke="#668C9F" stroke-width="14" stroke-linecap="round"/>
      <path d="m65 99 7 2m-9 5 7 3m58-19 5-4m-2 10 5-5" stroke="#98ACAE" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M57 108c-4 3-6 8-4 12 2 4 7 5 10 1 4-3 4-11-1-13Z" fill="#8D5F59"/>
      <path d="M145 91c4-4 11-3 14 1 3 4 0 9-5 11-6 0-11-3-11-7 0-2 1-4 2-5Z" fill="#9C6B61"/>
      <path d="M148 95q4-1 7 1" stroke="#B78775" stroke-width="1.5" stroke-linecap="round" fill="none"/>
      <path d="M85 78h8l-1 13h19l-1-14 6 1 4 21 10 18 1 13c-16 7-44 6-55 0l1-14 6-16Z" fill="#B68B66"/>
      <path d="M88 105h29v11c-4 5-19 7-28 1Z" fill="#CEAA80"/>
      <path d="M95 106v12m12-12v12" stroke="#A87E60" stroke-width="1.75" stroke-linecap="round"/>
      <path d="M82 94c14 2 26 0 39-1" stroke="#D6B483" stroke-width="2.7" stroke-linecap="round"/>
      <path d="M73 53c-5-19 9-36 30-38 18-2 35 13 35 28 1 21-12 37-32 36-19-1-29-11-33-26Z" fill="#4D4759"/>
      <circle cx="77" cy="54" r="12" fill="#4D4759"/><circle cx="78" cy="68" r="10" fill="#4D4759"/>
      <path d="M102 36c15-5 29 1 31 13l1 8 4 4c1 3-1 5-6 5-3 9-11 14-24 14-15-2-24-11-24-25 0-11 10-17 18-19Z" fill="#A77562"/>
      <path d="M81 41c7-8 17-11 22-9-3 9-6 17-17 22l-4 9-5-12Z" fill="#544554"/>
      <path d="M92 48h41l1 9c0 4-4 5-10 5-5 0-7-2-9-5-1 4-6 6-12 6-8-1-11-5-12-10Z" fill="#9AAEAA" fill-opacity=".6" stroke="#6F777C" stroke-width="1.7"/>
      <path d="M98 53l8-2m14 2 8-2" stroke="#D3CDB5" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="126" cy="54" r="2.2" fill="#4D4156"/><path d="M121 70q6 3 10-2" stroke="#784E59" stroke-width="1.6" stroke-linecap="round" fill="none"/>
      <path d="M75 35c2-15 14-25 30-25 17 0 28 9 31 23-18-2-40 0-61 8Z" fill="#CE9C6D"/>
      <path d="M113 34c10-5 25-7 40-4 4 0 7 3 4 6-4 5-20 8-33 7l-10-3Z" fill="#AB765C"/>
      <path d="M78 35c16-7 39-10 58-6l1 7c-21 1-43 4-60 10Z" fill="#DEAA73"/>
      <path d="M87 29c6-7 15-9 23-8" stroke="#F0BF84" stroke-width="2.3" stroke-linecap="round" fill="none"/>
    `,
  },
];
