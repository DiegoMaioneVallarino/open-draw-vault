const group = 'Instrumentos';

function keyboard(x, y, count, keyWidth, keyHeight) {
  const whiteKeys = Array.from({ length: count }, (_, key) =>
    `<rect x="${x + key * keyWidth}" y="${y}" width="${keyWidth - 0.75}" height="${keyHeight}" rx=".8" fill="${key % 2 ? '#FAEADC' : '#F4DFC8'}"/>`,
  ).join('');
  const blackKeys = Array.from({ length: count - 1 }, (_, key) => {
    if (key % 7 === 2 || key % 7 === 6) return '';
    return `<rect x="${x + keyWidth * (key + 0.69)}" y="${y}" width="${keyWidth * 0.55}" height="${keyHeight * 0.62}" rx=".6" fill="#4F414F"/>`;
  }).join('');
  return whiteKeys + blackKeys;
}

function drum(x, y, width, height, color, highlight) {
  return `<g transform="translate(${x} ${y})">
    <path d="M-${width / 2} 0h${width}v${height}c0 5-${width * 0.23} 8-${width / 2} 8s-${width / 2}-${3}-${width / 2}-8Z" fill="${color}"/>
    <path d="M-${width * 0.34} 3v${height}m${width * 0.68}-${height}v${height}" fill="none" stroke="${highlight}" stroke-width="2"/>
    <path d="M-${width / 2} ${height}q${width / 2} 13 ${width} 0" fill="none" stroke="#655065" stroke-width="3"/>
    <ellipse rx="${width / 2}" ry="7" fill="#705F6D"/>
    <ellipse rx="${width / 2 - 3}" ry="4.5" fill="#F2DFBC"/>
  </g>`;
}

export const instruments = [
  {
    id: 'instrument-guitar', name: 'Guitarra', group, color: '#C68455',
    aliases: ['guitarras', 'guitarra acústica', 'guitarras acústicas', 'guitarra clásica', 'guitarras clásicas', 'guitarra de madera'],
    grip: [122, 57], tip: [164, 22], heldScale: 0.74, playPose: 'strings',
    svg: `
      <path d="M49 91c9-7 15-4 24-9 7-4 8-14 17-17 10-3 21 2 27 13 5 8 5 18-1 25-7 9-18 5-22 12-4 8-1 16-9 24-13 14-32 12-45-2s-12-32 9-46Z" fill="#874F44"/>
      <path d="M42 87c10-8 16-5 24-9 7-4 8-14 17-17 10-4 21 2 27 13 5 8 5 18-1 25-7 8-18 5-22 12-5 8-2 16-9 24-13 14-32 12-45-2-13-14-11-32 9-46Z" fill="#DEA366"/>
      <path d="M45 91c9-8 16-6 23-10 8-5 9-13 16-16 9-2 18 2 23 11 4 8 4 15-1 21-6 6-16 3-22 11-5 8-2 17-9 24-10 11-28 10-39-3-12-13-10-27 9-38Z" fill="none" stroke="#F5CC89" stroke-width="2"/>
      <path d="M44 124c-4-8-5-14 3-22m10 31 18-17" fill="none" stroke="#EABB7C" stroke-width="2" stroke-linecap="round"/>
      <circle cx="86" cy="88" r="15" fill="#AC6D49"/><circle cx="86" cy="88" r="11.5" fill="#5E433F"/>
      <path d="m90 77 64-55 8 9-64 56Z" fill="#6C4A45"/>
      <path d="m100 70 8 9m3-18 8 9m3-18 8 9m2-17 8 9m3-19 8 9" fill="none" stroke="#C99A72" stroke-width="1.2"/>
      <path d="m150 23 11-13 15 11-12 13-5 1Z" fill="#B87454"/>
      <path d="m158 12-6-2m11 6 4-5m2 12 7-2m-13 11 4 5" fill="none" stroke="#81717A" stroke-width="2.6" stroke-linecap="round"/>
      <path d="m49 111 10 10 13-12-10-10Z" fill="#875749"/>
      <path d="m58 107 105-88m-103 91 106-87m-103 90 106-87" fill="none" stroke="#F0D4A8" stroke-width=".85"/>
    `,
  },
  {
    id: 'instrument-violin', name: 'Violín', group, color: '#A95F49',
    aliases: ['violines', 'violín acústico', 'violines acústicos', 'violín con arco', 'violines con arco'],
    grip: [121, 58], tip: [152, 26], heldScale: 0.68, playPose: 'strings',
    svg: `
      <path d="M45 103c8-9 19-9 25-13 5-4 4-6 4-11 0-8 10-16 20-16 8 0 19 6 22 14 4 9 1 18-7 23-5 4-8 1-12 5-5 6-3 16-11 25-11 16-33 19-44 8-8-9-7-24 3-35Z" fill="#7F4945"/>
      <path d="M41 100c7-8 17-8 23-12 5-4 4-6 4-11 0-8 10-16 20-16 8 0 19 6 22 14 4 9 1 18-7 23-5 4-8 1-12 5-5 6-3 16-11 25-11 16-33 19-44 8-8-9-6-24 5-36Z" fill="#C78051"/>
      <path d="M44 104c8-8 16-8 23-13 5-4 6-8 5-13-1-6 9-13 16-13 8 0 15 5 18 12 4 8 1 14-5 18-5 2-9 2-13 6-5 6-4 17-11 25-10 13-29 17-38 7-7-8-4-20 5-29Z" fill="none" stroke="#E5AB6D" stroke-width="2"/>
      <path d="m87 87 57-56 7 7-54 60Z" fill="#69454A"/>
      <path d="m138 36 8-17q5-6 11-1 5 6-1 10l-5 14Z" fill="#9C584A"/>
      <path d="m141 26-5-3m8 11 6 4m2-17 6 1" fill="none" stroke="#62434A" stroke-width="3.1" stroke-linecap="round"/>
      <path d="M70 94q-7 1-7 6t-5 8m31-4q0 8-6 10t-7 7" fill="none" stroke="#774842" stroke-width="2" stroke-linecap="round"/>
      <path d="m73 100 11 10" fill="none" stroke="#F0C78A" stroke-width="3" stroke-linecap="round"/>
      <path d="m47 127 20-22 7 8-19 21Z" fill="#6E4A48"/>
      <path d="m59 123 90-96m-88 98 90-96" fill="none" stroke="#ECD3A6" stroke-width=".85"/>
      <path d="M178 24q-22 41-40 65l-38 51" fill="none" stroke="#704E50" stroke-width="3.3" stroke-linecap="round"/>
      <path d="m177 25-73 113" fill="none" stroke="#F1DBAE" stroke-width="1.6"/>
      <path d="m100 137 5 3 5-8-5-3Z" fill="#6F6370"/>
    `,
  },
  {
    id: 'instrument-flute', name: 'Flauta travesera', group, color: '#93ADB1',
    aliases: ['flauta', 'flautas', 'flautas traveseras', 'flauta transversal', 'flautas transversales', 'flauta metálica'],
    grip: [35, 104], tip: [183, 64], heldScale: 0.76, playPose: 'wind',
    svg: `
      <g transform="rotate(-15 20 106)">
        <path d="M18 101h169q4 0 4 7t-4 7H18Z" fill="#78929C"/>
        <path d="M18 100h169q4 0 4 6H18Z" fill="#BDCFCA"/>
        <path d="M28 107h154" stroke="#DAE0D4" stroke-width="1.4" stroke-linecap="round"/>
        <rect x="17" y="99" width="9" height="17" rx="2" fill="#5D7784"/>
        <rect x="181" y="99" width="8" height="17" rx="2" fill="#5D7784"/>
        <path d="M30 107c0-2 2-4 5-4h6c3 0 5 2 5 4s-2 4-5 4h-6c-3 0-5-2-5-4Z" fill="#527481"/>
        <path d="M61 117h94" stroke="#688795" stroke-width="2" stroke-linecap="round"/>
        <path d="M65 111v7m13-7v7m13-7v7m13-7v7m13-7v7m13-7v7m13-7v7m13-7v7" stroke="#5F7F8D" stroke-width="1.7"/>
        <g fill="#D2DAD1" stroke="#6D8994" stroke-width="1.4"><circle cx="65" cy="111" r="4.9"/><circle cx="78" cy="111" r="4.9"/><circle cx="91" cy="111" r="4.9"/><circle cx="104" cy="111" r="4.9"/><circle cx="117" cy="111" r="4.9"/><circle cx="130" cy="111" r="4.9"/><circle cx="143" cy="111" r="4.9"/><circle cx="156" cy="111" r="4.9"/></g>
      </g>
    `,
  },
  {
    id: 'instrument-trumpet', name: 'Trompeta', group, color: '#D1A557',
    aliases: ['trompetas', 'trompeta de latón', 'trompetas de latón', 'trompeta de jazz', 'trompetas de jazz', 'clarín', 'clarines'],
    grip: [21, 81], tip: [184, 80], heldScale: 0.65, playPose: 'wind',
    svg: `
      <path d="M28 80h102q20 0 20 15 0 17-21 17H74" fill="none" stroke="#A67148" stroke-width="8" stroke-linecap="round"/>
      <path d="M39 83h89q16 0 16 12t-16 12H64q-16 0-16-10t16-10h51" fill="none" stroke="#E4B767" stroke-width="5" stroke-linecap="round"/>
      <path d="M54 84h58q34 0 66-27v47q-33-17-66-17H54Z" fill="#B9804C"/>
      <path d="M54 80h65q36 0 60-23v41q-31-15-60-13H54Z" fill="#E6B55F"/>
      <path d="M119 82q35-1 57-17" fill="none" stroke="#F4D58A" stroke-width="2.8" stroke-linecap="round"/>
      <ellipse cx="180" cy="80" rx="10" ry="25" fill="#D49A51"/><ellipse cx="181" cy="80" rx="6.4" ry="20.5" fill="#9D6447"/>
      <path d="M182 63v15" fill="none" stroke="#C88B55" stroke-width="2" stroke-linecap="round"/>
      <path d="M17 76h14v10H17Z" fill="#B48B60"/><rect x="13" y="74" width="9" height="14" rx="2" fill="#808C8F"/>
      <path d="M76 69h7v29h-7Zm13 0h7v29h-7Zm13 0h7v29h-7Z" fill="#AB7B58"/>
      <path d="M78 68h3v28h-3Zm13 0h3v28h-3Zm13 0h3v28h-3Z" fill="#F2CE83"/>
      <path d="M76 65h7m6 0h7m6 0h7" stroke="#8D7770" stroke-width="3.8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'instrument-drums', name: 'Batería', group, color: '#B87779',
    aliases: ['baterías', 'batería acústica', 'baterías acústicas', 'batería musical', 'baterías musicales', 'kit de batería', 'kit de percusión', 'tambores'],
    grip: [100, 83], playedScale: 1, playPose: 'ground',
    svg: `
      <path d="M47 48v89m113-83v85m-104-35v32m96-28v30m-73-12-14 19m57-19 11 19" fill="none" stroke="#766A78" stroke-width="3.5" stroke-linecap="round"/>
      <path d="m47 128-14 15m14-15 14 15m99-13-13 14m13-14 17 14" fill="none" stroke="#61536A" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M94 69V55m13 16 13-14" fill="none" stroke="#84697A" stroke-width="3.2"/>
      <path d="M23 46q18-11 46 0l-1 3q-24 7-45 0Z" fill="#BA874D"/><ellipse cx="46" cy="45" rx="24" ry="4.5" fill="#E1B77B"/><ellipse cx="46" cy="44" rx="6" ry="3" fill="#F1CF8C"/>
      <path d="M138 54q18-11 47 0v3q-24 7-47 0Z" fill="#B9834B"/><ellipse cx="161" cy="53" rx="24" ry="4.5" fill="#DFB478"/><ellipse cx="161" cy="52" rx="6" ry="3" fill="#F0CE8A"/>
      ${drum(56, 92, 29, 11, '#A86774', '#DB9D96')}
      ${drum(151, 90, 29, 22, '#9B6271', '#D28E89')}
      ${drum(83, 60, 33, 18, '#C18185', '#E3A5A0')}
      ${drum(119, 63, 34, 18, '#B47980', '#E2A2A1')}
      <circle cx="103" cy="114" r="34" fill="#735568"/><circle cx="100" cy="114" r="33" fill="#A86778"/><circle cx="100" cy="114" r="27.5" fill="#DFB6A1"/><circle cx="100" cy="114" r="23" fill="#EBD5B6"/>
      <circle cx="111" cy="120" r="5" fill="#917486"/><path d="M80 110q2-12 15-15" fill="none" stroke="#F5E2C3" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M69 113h4m26-27v4m27 23h4m-32 27v4" stroke="#D9A3A9" stroke-width="2.6" stroke-linecap="round"/>
    `,
  },
  {
    id: 'instrument-piano', name: 'Piano vertical', group, color: '#8B6E87',
    aliases: ['piano', 'pianos', 'pianos verticales', 'piano de pared', 'pianos de pared', 'teclado', 'teclados'],
    grip: [99, 102], playedScale: 1.05, playPose: 'ground',
    svg: `
      <path d="M37 36h130v91H37Z" fill="#685669"/>
      <path d="m158 41 18-9v87l-18 13Z" fill="#594859"/>
      <path d="M31 34h127v79H31Z" fill="#8C6F86"/>
      <path d="m31 34 14-8h130l-17 11H31Z" fill="#B38A9C"/>
      <path d="M28 33h134v7H28Z" fill="#795C73"/>
      <rect x="44" y="47" width="102" height="28" rx="3" fill="#705B72"/><rect x="48" y="50" width="94" height="22" rx="2" fill="#9C7F97"/>
      <path d="M63 58h64m-64 5h64" stroke="#B392A1" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M31 80h127l15 24H20Z" fill="#544657"/>
      ${keyboard(33, 82, 21, 5.9, 19)}
      <path d="M20 103h153v10H20Z" fill="#A48195"/>
      <path d="m24 113 15-1 4 35H31Zm127 0 15-1-5 35h-11Z" fill="#775F75"/>
      <path d="M43 116h103v13H43Z" fill="#765D73"/>
      <path d="m79 130-5 6h12l2-6Zm14 0-2 6h12v-6Zm13 0 2 6h12l-4-6Z" fill="#C5A170"/>
    `,
  },
  {
    id: 'instrument-maracas', name: 'Maracas', group, color: '#CE8763',
    aliases: ['maraca', 'par de maracas', 'maracas de madera', 'sonaja', 'sonajas', 'sonajero', 'sonajeros'],
    grip: [105, 126], tip: [132, 53], heldScale: 0.56, playPose: 'shake',
    svg: `
      <path d="m59 88 12-5 26 55q2 6-5 9-6 3-9-3Z" fill="#B47C59"/>
      <path d="m63 88 5-2 25 51q3 6-2 7Z" fill="#DEAE77"/>
      <path d="m125 77 13 3-16 62q-2 7-9 5-6-1-5-8Z" fill="#A77458"/>
      <path d="m127 80 6 2-16 59q-1 4-5 3Z" fill="#D0A173"/>
      <path d="M28 73c-8-18-1-37 14-44s33 0 41 18c9 19 2 40-14 47-17 8-33-2-41-21Z" fill="#BE6E5D"/>
      <path d="M29 73q22-3 53-24 4 8 5 15-24 21-50 20Z" fill="#EAC388"/>
      <path d="M36 48q11-12 24-6" fill="none" stroke="#E79A78" stroke-width="4" stroke-linecap="round"/>
      <path d="M32 73q24-6 52-26m-44 39q25-3 45-24" fill="none" stroke="#8C5862" stroke-width="1.8"/>
      <path d="M109 47c5-19 21-31 36-27 17 4 26 23 22 42-5 21-20 32-36 29-16-4-27-23-22-44Z" fill="#D7955C"/>
      <path d="M108 50q23 13 59 7l-2 12q-28 9-57-7Z" fill="#6E9E93"/>
      <path d="M122 41q9-13 21-10" fill="none" stroke="#F4BE7C" stroke-width="4" stroke-linecap="round"/>
      <path d="M108 49q28 13 59 7m-59 5q27 16 57 8" fill="none" stroke="#EBC99A" stroke-width="1.8"/>
    `,
  },
  {
    id: 'instrument-saxophone', name: 'Saxofón', group, color: '#DBAA64',
    aliases: ['saxofones', 'saxo', 'saxos', 'saxofón alto', 'saxofones altos', 'saxofón de jazz'],
    grip: [68, 27], tip: [154, 84], heldScale: 0.70, playPose: 'wind',
    svg: `
      <path d="M70 26q22-13 37 5l9 79q1 14 13 13 10-2 13-17l6-23" fill="none" stroke="#AE784D" stroke-width="15" stroke-linecap="round"/>
      <path d="M71 26q20-12 33 6l9 79q2 18 16 16 15-2 19-21l6-22" fill="none" stroke="#E4B669" stroke-width="9" stroke-linecap="round"/>
      <path d="M89 25q13 0 14 12l10 73q2 17 14 16" fill="none" stroke="#F1D294" stroke-width="2.2" stroke-linecap="round"/>
      <path d="m54 25 13-2 5 11-12 2-8-4Z" fill="#60525E"/><path d="m66 24 7-2 3 8-6 3Z" fill="#8F7472"/>
      <path d="M99 50h12m-10 14h12m-10 13h12m-10 14h12" fill="none" stroke="#92644F" stroke-width="2.8" stroke-linecap="round"/>
      <g fill="#A16D4F" stroke="#F1CF91" stroke-width="1.1"><circle cx="103" cy="49" r="3.6"/><circle cx="105" cy="63" r="3.6"/><circle cx="107" cy="77" r="3.6"/><circle cx="109" cy="91" r="3.6"/></g>
      <path d="M141 105q7-17 4-27l24 1q-9 12-12 30Z" fill="#D6A15A"/>
      <path d="M145 83q5 3 21 0l-5 8q-10 1-15-2Z" fill="#F2CD8A"/>
      <ellipse cx="157" cy="79" rx="14" ry="6" transform="rotate(-10 157 79)" fill="#BD8956"/><ellipse cx="157" cy="79" rx="10.5" ry="3.8" transform="rotate(-10 157 79)" fill="#875B4A"/>
    `,
  },
  {
    id: 'instrument-harp', name: 'Arpa', group, color: '#D5A378',
    aliases: ['arpas', 'arpa celta', 'arpas celtas', 'arpa de madera', 'arpas de madera', 'arpa de cuerdas'],
    grip: [92, 82], playedScale: 0.99, playPose: 'ground',
    svg: `
      <g fill="none" stroke-linecap="round"><path d="M72 33v99m8-102v95m8-93v84m8-83v76m8-72v65m8-60v53m8-49v42m8-38v30m8-27v20m8-20v11" stroke="#E5B88C" stroke-width="1.5"/><path d="M76 32v95m16-95v79m16-72v57m16-48v32m16-27v12" stroke="#9A8FAE" stroke-width="1.2"/></g>
      <path d="M68 147q-12 0-12-12V41c0-10-4-14-11-16l3-10q15 4 19 15 21-17 42-2 22 18 38 12 9-3 16 4 8 8 0 15-7 7-9 14l-65 67q-8 7-21 7Zm0-15q7 0 13-6l64-66q-17-1-37-17-19-14-40 3Z" fill="#946B5A" fill-rule="evenodd"/>
      <path d="M65 143q-10 0-10-10V40c0-11-4-16-11-18l3-7q16 3 20 14 21-17 43-2 22 17 37 12 9-3 16 4 7 7-1 13l-7 6-75 74q-5 7-15 7Zm2-13q6 0 12-6l64-66q-17-1-36-16-20-14-40 2Z" fill="#CF986D" fill-rule="evenodd"/>
      <path d="M50 20q11 4 12 14m8 1q23-15 38-4 22 17 44 14M66 135q10 0 16-8l62-63" fill="none" stroke="#ECC08E" stroke-width="2.7" stroke-linecap="round"/>
      <path d="M76 34h.1m9-2h.1m9 0h.1m9 3h.1m9 6h.1m9 6h.1m9 4h.1m9 2h.1" stroke="#815F56" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M52 139h38v9H52q-4 0-4-4t4-5Z" fill="#795B54"/><path d="M52 140h38" stroke="#D9A676" stroke-width="2.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'instrument-accordion', name: 'Acordeón', group, color: '#BA776E',
    aliases: ['acordeones', 'acordeón de teclas', 'acordeones de teclas', 'acordeón de fuelle', 'acordeones de fuelle', 'acordeón piano'],
    grip: [49, 95], tip: [158, 82], heldScale: 0.63, playPose: 'keys',
    svg: `
      <path d="M35 53c7-16 23-22 36-12l11 12m48 0 8-9q19-12 32 10" fill="none" stroke="#594D5B" stroke-width="4" stroke-linecap="round"/>
      <path d="M66 58q46 13 82-1v71q-48 18-82-1Z" fill="#895A68"/>
      <path d="M74 62v67m9-65v68m9-66v68m9-66v68m9-68v68m9-69v69m9-71v71m9-74v73" fill="none" stroke="#DA9C85" stroke-width="2.6"/>
      <path d="M70 68q31 12 73 0m-73 52q31 12 73 0" fill="none" stroke="#B87F77" stroke-width="2.2"/>
      <path d="M28 54q2-8 10-8h29q8 0 8 8v78q0 8-8 8H38q-10 0-10-8Z" fill="#B9776A"/>
      <path d="M32 54h15v78H32Z" fill="#D8927C"/>
      <path d="M43 57h25v72H43Z" fill="#584B58"/>
      <g transform="translate(67 58) rotate(90)">${keyboard(0, 0, 11, 6.35, 22)}</g>
      <path d="M139 51q0-8 8-8h21q8 0 8 8v83q0 8-8 8h-21q-8 0-8-8Z" fill="#AC6B68"/>
      <path d="M145 50h24v85h-24Z" fill="#C88779"/>
      <path d="M146 57h19m-19 5h19m-19 5h19m-19 5h19" stroke="#755360" stroke-width="1.8" stroke-linecap="round"/>
      <g fill="#F3D5A5"><circle cx="151" cy="84" r="2.7"/><circle cx="160" cy="84" r="2.7"/><circle cx="151" cy="93" r="2.7"/><circle cx="160" cy="93" r="2.7"/><circle cx="151" cy="102" r="2.7"/><circle cx="160" cy="102" r="2.7"/><circle cx="151" cy="111" r="2.7"/><circle cx="160" cy="111" r="2.7"/><circle cx="151" cy="120" r="2.7"/><circle cx="160" cy="120" r="2.7"/></g>
      <path d="M35 50h7m-7 86h7m123-89h4m-4 91h4" stroke="#E3AD96" stroke-width="1.8" stroke-linecap="round"/>
    `,
  },
];
