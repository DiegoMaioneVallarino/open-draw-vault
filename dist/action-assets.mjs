const toolGroup = 'Herramientas';
const vehicleGroup = 'Vehículos';

function tire(x, y, radius, hubColor, hubRadius = radius * 0.4) {
  return `<g transform="translate(${x} ${y})">
    <circle r="${radius}" fill="#343343"/>
    <circle r="${radius - 3}" fill="none" stroke="#525164" stroke-width="2" stroke-dasharray="3 2"/>
    <circle r="${hubRadius + 3}" fill="#222735"/>
    <circle r="${hubRadius}" fill="${hubColor}"/>
    <circle r="${hubRadius * 0.34}" fill="#5F5964"/>
  </g>`;
}

function bicycleWheel(x) {
  return `<g transform="translate(${x} 121)">
    <circle r="25" fill="none" stroke="#323641" stroke-width="5"/>
    <circle r="21.7" fill="none" stroke="#8E8D8A" stroke-width="1.2"/>
    <path d="M0-21v42m-21-21h42m-36-15 30 30m-30 0 30-30" fill="none" stroke="#8E989A" stroke-width="1.1"/>
    <circle r="3.2" fill="#484652"/>
  </g>`;
}

export const actionAssets = [
  {
    id: 'tool-hammer', name: 'Martillo', group: toolGroup, color: '#A47E66', grip: [88, 127], tip: [154, 44],
    aliases: ['martillos', 'martillo de carpintero', 'martillos de carpintero', 'martillo de uña', 'martillos de uña'],
    svg: `
      <path d="m106 42 14 5-30 96c-2 5-9 6-13 3-3-2-3-5-2-9Z" fill="#96644B"/>
      <path d="m108 44 7 2-29 96c-1 4-5 5-8 2Z" fill="#CA8A5C"/>
      <path d="m82 117 15 5-7 21c-2 5-9 6-13 3-3-2-3-5-2-9Z" fill="#56918A"/>
      <path d="m82 124 11 4m-14 3 11 4m-12 3 10 3" stroke="#417674" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M77 32c12 1 16-4 24-8 6-4 16-4 25 0l10 5 14 1-5 26-15-5-7-3c-7 5-16 4-22-1-7-6-15-5-24-1l6-8Z" fill="#6D7281"/>
      <path d="M77 32c12 1 16-4 24-8 6-4 16-4 25 0l10 5 14 1-2 10-15-1-13-6c-7-3-13-4-20-1-8 4-12 6-23 5Z" fill="#979CAA"/>
      <path d="m145 27 12 3-6 29-13-4Z" fill="#555B6B"/>
      <path d="m150 29 7 1-6 29-7-2Z" fill="#818897"/>
    `,
  },
  {
    id: 'tool-shovel', name: 'Pala', group: toolGroup, color: '#7E9B9B', grip: [87, 125], tip: [132, 19],
    aliases: ['palas', 'pala de jardín', 'palas de jardín', 'pala de punta', 'palas de punta'],
    svg: `
      <path d="m114 58 9 4-30 69-10-4Z" fill="#AE7952"/>
      <path d="m114 59 4 1-30 69-5-2Z" fill="#D5A278"/>
      <path d="m91 47 19-35c14 0 33 9 40 21l-13 40c-3 7-15 6-23 2-12-5-27-19-23-28Z" fill="#6B8890"/>
      <path d="m93 46 17-34c10 0 26 5 34 14l-13 37c-3 8-10 9-18 6-9-4-24-14-20-23Z" fill="#A3BABC"/>
      <path d="M104 43l13-27m-9 54 11-22 7 3-5 23Z" fill="#5E7D85" stroke="#5E7D85" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M98 45l15-28" fill="none" stroke="#C9D5CF" stroke-width="2.3" stroke-linecap="round"/>
      <path d="m84 119 13 6-2 13c-1 7-8 11-16 9-7-2-12-8-10-13 2-5 9-5 12-4Z" fill="#546B69"/>
      <path d="M79 135c-3-1-6 1-5 3 1 3 5 5 8 5 5 1 8-2 8-5l-1-1Z" fill="#8BB0A9"/>
    `,
  },
  {
    id: 'tool-watering-can', name: 'Regadera', group: toolGroup, color: '#72A887', grip: [31, 76], tip: [184, 60],
    aliases: ['regaderas', 'regadera de jardín', 'regaderas de jardín', 'regadera para plantas', 'regaderas para plantas'],
    svg: `
      <path d="M61 85C32 65 17 71 17 92c0 19 19 34 44 33" fill="none" stroke="#416F68" stroke-width="8"/>
      <path d="M56 84q-25-15-32-4c-5 8 0 21 8 27" fill="none" stroke="#85B197" stroke-width="2" stroke-linecap="round"/>
      <path d="M128 110q28-14 40-41l10 5q-8 33-39 54Z" fill="#669789"/>
      <path d="M132 108q27-16 38-40l4 4q-8 31-36 44Z" fill="#A0C5A1"/>
      <path d="m157 62 13-14q5-3 19 9 8 7 6 12l-12 14Z" fill="#54837C"/>
      <path d="M172 50c5-1 22 11 22 17s-22-3-27-10c-2-3 1-7 5-7Z" fill="#B0C7A9"/>
      <path d="m173 54 .1.1m5 2 .1.1m3 4 .1.1m5 1 .1.1" stroke="#618D82" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M54 82h83l5 53c0 8-13 13-47 13s-46-5-46-13Z" fill="#77AA89"/>
      <path d="M108 86h29l5 49q0 13-47 13h-4q24-6 22-18Z" fill="#629578"/>
      <ellipse cx="96" cy="83" rx="41" ry="10" fill="#B2C5A1"/>
      <ellipse cx="96" cy="83" rx="29" ry="5" fill="#557873"/>
      <path d="M60 97l-3 29" stroke="#ABD0A2" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M51 133q39 11 89 0" fill="none" stroke="#55856F" stroke-width="2.1"/>
    `,
  },
  {
    id: 'tool-pickaxe', name: 'Pico', group: toolGroup, color: '#AA775A', grip: [87, 126], tip: [169, 61],
    aliases: ['picos', 'pico minero', 'picos mineros', 'piqueta', 'piquetas', 'picota', 'picotas'],
    svg: `
      <path d="m107 34 13 4-29 105c-1 5-7 6-11 4-3-1-5-4-3-9Z" fill="#9F6D52"/>
      <path d="m108 39 7 2-29 101c-1 3-5 5-8 3Z" fill="#D19669"/>
      <path d="m83 119 14 4-6 20c-1 5-7 6-11 4-3-1-5-4-3-9Z" fill="#B27557"/>
      <path d="m81 132 10 3" fill="none" stroke="#815B4E" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M53 43c16-20 47-32 68-24 19 6 35 18 48 42l-17-11c-11-7-22-11-36-14-20-4-43-1-63 7Z" fill="#656C7C"/>
      <path d="M53 43c16-20 47-32 68-24 19 6 35 18 48 42-21-23-37-31-56-35-20-4-40 4-60 17Z" fill="#979DA6"/>
      <path d="m104 20 20 5-5 17-20-5Z" fill="#4C5767"/>
      <path d="m106 21 17 5-2 6-17-4Z" fill="#8A919C"/>
    `,
  },
  {
    id: 'tool-paintbrush', name: 'Pincel', group: toolGroup, color: '#CD846F', grip: [85, 123], tip: [145, 9],
    aliases: ['pinceles', 'pincel de pintura', 'pinceles de pintura', 'brocha', 'brochas'],
    svg: `
      <path d="m102 67 17 9-32 67c-3 6-11 6-15 3-3-2-3-6-1-11Z" fill="#B7665C"/>
      <path d="m105 72 8 4-34 67q-3 4-7 1Z" fill="#E4937B"/>
      <path d="m78 120 15 8m-17-3 14 7" stroke="#AD5C57" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M111 35c4-14 20-16 34-26 1 8-2 12-4 18 14-4 8 10 5 16-4 9-12 19-21 20l-19-11Z" fill="#A37254"/>
      <path d="M111 36c4-14 20-16 34-27 1 8-2 12-4 18 5-1 7-1 8 1l-20 14-12-2-7 6Z" fill="#62959A"/>
      <path d="M116 36c6-9 17-11 23-17" stroke="#8FBCB5" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <path d="m109 49 24 12-10 21-25-12Z" fill="#707F89"/>
      <path d="m110 49 10 5-10 21-12-5Z" fill="#A9ADB1"/>
      <path d="m104 57 24 13m-27-7 24 12" stroke="#D0C5BA" stroke-width="1.1"/>
    `,
  },
  {
    id: 'tool-wrench', name: 'Llave inglesa', group: toolGroup, color: '#8095A1', grip: [88, 126], tip: [143, 17],
    aliases: ['llave', 'llaves', 'llaves inglesas', 'llave ajustable', 'llaves ajustables', 'llave de tuercas', 'llaves de tuercas'],
    svg: `
      <path d="M89 146c-6 4-14 2-16-4-1-4 0-8 2-13l26-58c3-7 3-13 0-18-8-12-5-30 13-39l-4 20 13 9 14-6 6-20c14 14 10 33-2 44-7 7-14 8-20 14l-26 63c-2 4-4 7-6 8Z" fill="#697D8E"/>
      <path d="M87 143c-4 4-10 4-13 1-3-4-1-10 1-15l26-58c3-7 3-13 0-18-8-12-5-30 13-39l-4 20 13 9 14-6 6-20c8 17 4 32-7 41-7 6-13 6-20 13l-27 64Z" fill="#9AAAAF"/>
      <path d="m81 129 29-65" fill="none" stroke="#BECCC9" stroke-width="3.3" stroke-linecap="round"/>
      <path d="M118 52q8 4 17 0" fill="none" stroke="#5A7180" stroke-width="3" stroke-linecap="round"/>
      <circle cx="84" cy="138" r="4.3" fill="#536575"/><circle cx="84" cy="138" r="2.6" fill="#343E50"/>
    `,
  },
  {
    id: 'tool-rope', name: 'Cuerda enrollada', group: toolGroup, color: '#CB995F', grip: [140, 80], tip: [155, 52],
    aliases: ['cuerda', 'cuerdas', 'cuerdas enrolladas', 'soga', 'sogas', 'cordel', 'cordeles'],
    svg: `
      <path d="M136 123c14-17 14-48-10-56-18-6-16-29 0-33 12-3 24 8 29 18" fill="none" stroke="#996641" stroke-width="10" stroke-linecap="round"/>
      <path d="M137 121c13-16 13-46-11-54-18-6-16-29 0-33 12-3 24 8 29 18" fill="none" stroke="#DAB377" stroke-width="6" stroke-linecap="round"/>
      <path d="M41 116c0-12 24-22 54-22 29 0 53 10 53 22v12c0 12-24 20-53 20-30 0-54-9-54-20Z" fill="#A9754C"/>
      <path d="M41 120c8 10 25 15 54 15 26 0 47-5 53-15m-107 6c8 11 26 16 54 16 27 0 46-5 53-16" fill="none" stroke="#D3A76D" stroke-width="4"/>
      <ellipse cx="95" cy="113" rx="54" ry="20" fill="#C99559"/>
      <path d="M44 113c1-9 19-17 48-17 28 0 51 7 51 17 0 9-20 17-48 17-26 0-40-6-40-15 0-8 17-13 39-13 21 0 36 5 36 11s-14 11-34 11c-16 0-29-4-29-9 0-4 11-8 27-8 14 0 24 2 24 6s-10 6-22 6c-9 0-14-2-14-4" fill="none" stroke="#E0BB81" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M123 35l2 3m-12 5 3 2m-4 7 4-1m0 9 3-2m5 10 2-3m7 10 3-2m4 10 3-2m1 10 3-.5m-1 9 3 1m-2 7 3 1" fill="none" stroke="#BA8857" stroke-width="1.4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'tool-telescope', name: 'Catalejo', group: toolGroup, color: '#BB935B', grip: [94, 113], tip: [156, 44],
    aliases: ['catalejos', 'telescopio', 'telescopios', 'telescopio de mano', 'telescopios de mano', 'monocular', 'monoculares'],
    svg: `
      <path d="m63 127 44-44 11 11-43 45Z" fill="#80654C"/>
      <path d="m63 127 44-44 5 5-43 45Z" fill="#C99A63"/>
      <path d="m75 107 43-44 18 18-44 44Z" fill="#A97948"/>
      <path d="m75 107 43-44 7 7-44 44Z" fill="#DEB579"/>
      <path d="m95 86 45-47 20 20-44 48Z" fill="#537B83"/>
      <path d="m95 86 45-47 7 7-46 46Z" fill="#77A39F"/>
      <path d="m131 46 12-13c5-5 27 16 22 21l-10 12Z" fill="#9E744E"/>
      <path d="M143 33c5-5 27 16 22 21-5 6-28-15-22-21Z" fill="#E5B974"/>
      <path d="M148 36c4-2 18 13 14 16-4 2-18-13-14-16Z" fill="#385665"/>
      <path d="M151 38c3 0 11 8 10 11-2 0-10-7-10-11Z" fill="#94B8B8"/>
      <path d="m96 88 19 19m17-60 20 20m-76 42 16 15" fill="none" stroke="#E7BF86" stroke-width="2.5"/>
      <path d="m58 128 5-5c4-4 19 11 15 15l-6 7c-4 4-19-12-14-17Z" fill="#5A5C67"/>
      <path d="M59 128c3-2 16 12 13 15-3 2-15-12-13-15Z" fill="#A18264"/>
    `,
  },
  {
    id: 'vehicle-bicycle', name: 'Bicicleta', group: vehicleGroup, color: '#6FABA3', seat: [82, 73], riderScale: 0.65,
    aliases: ['bicicletas', 'bici', 'bicis', 'cicla', 'ciclas', 'bicicleta urbana', 'bicicletas urbanas'],
    svg: `
      ${bicycleWheel(45)}${bicycleWheel(153)}
      <path d="m45 121 42-35 15 35H45Z" fill="none" stroke="#4D8889" stroke-width="4.7" stroke-linejoin="round"/>
      <path d="m86 86 47-2-31 37Z" fill="none" stroke="#6EADA4" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="m133 84 20 37m-20-37-5-15 11-10h10" fill="none" stroke="#496875" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="m88 86-5-12" fill="none" stroke="#496875" stroke-width="3.6" stroke-linecap="round"/>
      <path d="m70 72 20-1 6 4-13 4-12-2q-5-2-1-5Z" fill="#714F50"/>
      <path d="M145 59h9" stroke="#795955" stroke-width="5" stroke-linecap="round"/>
      <circle cx="102" cy="121" r="7" fill="none" stroke="#57586C" stroke-width="2.5"/>
      <path d="m102 121 8 10 7-1" fill="none" stroke="#53576A" stroke-width="2.8" stroke-linecap="round"/>
      <path d="m45 117 56-2m-55 11 57 1" fill="none" stroke="#4B596A" stroke-width="1.3"/>
    `,
  },
  {
    id: 'vehicle-tractor', name: 'Tractor', group: vehicleGroup, color: '#76A477', seat: [92, 87],
    riderScale: 0.37, riderForegroundY: 103,
    aliases: ['tractores', 'tractor agrícola', 'tractores agrícolas', 'vehículo agrícola', 'vehículos agrícolas'],
    svg: `
      <path d="M38 99h133v29H38Z" fill="#405C5C"/>
      <path d="M53 107V54h5v53Zm50 1V51h5v57Z" fill="#4B6961"/>
      <path d="M43 53h80l-8-11H52q-6 0-9 11Z" fill="#91B379"/>
      <path d="M61 82h12l3 8h19v8H73q-5 0-7-4Z" fill="#815957"/>
      <path d="M96 83l9-13m-8-2 17 5" fill="none" stroke="#485968" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M110 72h56q11 0 11 8v33h-67Z" fill="#6B9C6E"/>
      <path d="M110 72h56q11 0 11 8v7h-67Z" fill="#9ABB79"/>
      <path d="M123 72V54h5v18q-2 3-5 0Z" fill="#5A6672"/>
      <path d="M118 54h13" fill="none" stroke="#556270" stroke-width="3" stroke-linecap="round"/>
      <path d="M168 87h9v23h-9Z" fill="#456D65"/>
      <path d="M139 96h20m-20 5h20" fill="none" stroke="#426A60" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="174" cy="85" r="5" fill="#E9C66F"/>
      ${tire(59, 115, 33, '#C6AE71', 14)}${tire(152, 129, 19, '#C6AE71', 7)}
      <path d="M23 106a36 36 0 0 1 72-1l-7 1a29 29 0 0 0-58 1Z" fill="#639269"/>
      <path d="M89 113h23v5H92v10h-3Z" fill="#8CA57A"/>
    `,
  },
  {
    id: 'vehicle-jeep', name: 'Todoterreno', group: vehicleGroup, color: '#D19167', seat: [100, 93],
    riderScale: 0.48, riderForegroundY: 95,
    aliases: ['todoterrenos', 'jeep', 'jeeps', '4x4', 'camioneta todo terreno', 'camionetas todo terreno', 'vehículo todoterreno', 'vehículos todoterreno'],
    svg: `
      <path d="M33 107V78q0-7 8-16l9-9h52q7 0 11 7l17 39" fill="none" stroke="#6F6265" stroke-width="5" stroke-linejoin="round"/>
      <path d="M32 81h9v22H32Zm21 4h17v14H53Z" fill="#80615B"/>
      <path d="m84 79 7 2 3 10h19v8H87Z" fill="#7A5553"/>
      <path d="m111 91 11-12m-9-3 14 6" stroke="#555969" fill="none" stroke-width="3" stroke-linecap="round"/>
      <path d="M113 62l14 34h-13l-13-34Z" fill="#95B3B2" opacity=".66"/>
      <path d="M16 95h108l37-9 19 5 8 18-3 17H21L13 113Z" fill="#D28A61"/>
      <path d="M16 95h108l37-9 19 5 4 8-22-3-34 7H14Z" fill="#E9AD78"/>
      <path d="M18 116h166v13H20Z" fill="#8A5D57"/>
      <path d="M62 104h70v17H62Z" fill="#BE7557"/>
      <path d="M83 104h14m16 2v12" stroke="#90615A" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M11 110h19v7H11Zm158 0h23v7h-23Z" fill="#5D606B"/>
      <circle cx="178" cy="103" r="5" fill="#F5CF81"/><path d="M15 101h8v7h-8Z" fill="#A85360"/>
      ${tire(48, 125, 23, '#B6B2A6')}${tire(151, 125, 23, '#B6B2A6')}
      <path d="M23 124a25 25 0 0 1 50 0m53 0a25 25 0 0 1 50 0" fill="none" stroke="#9C6658" stroke-width="3"/>
    `,
  },
  {
    id: 'vehicle-helicopter', name: 'Helicóptero', group: vehicleGroup, color: '#759AB7', seat: [149, 89],
    riderScale: 0.34, riderWindow: [139, 78, 24, 20],
    aliases: ['helicópteros', 'helicóptero civil', 'helicópteros civiles', 'aeronave de rotor', 'aeronaves de rotor'],
    svg: `
      <path d="m96 93-63-12-10-16h-7l3 24 73 19Z" fill="#52728F"/>
      <path d="m21 73 11 9 65 12-4 6-73-14Z" fill="#789FBA"/>
      <circle cx="23" cy="83" r="10" fill="none" stroke="#667487" stroke-width="1.6"/>
      <path d="m17 77 12 12m-12 0 12-12" stroke="#5A6579" stroke-width="3" stroke-linecap="round"/>
      <circle cx="23" cy="83" r="2.5" fill="#D98F7C"/>
      <path d="M104 67V44h8v23Z" fill="#626778"/>
      <path d="M64 42q25-4 44-2l47-3q18 0 26 4l-71 5-44 1q-5-1-2-5Z" fill="#44576E"/>
      <path d="M96 66c8-9 38-10 47 0l9 15H92Z" fill="#577C9A"/>
      <path d="M90 83c8-12 27-17 49-17 18 0 34 7 43 24 9 16 2 32-17 36h-52c-26 0-38-21-23-43Z" fill="#7DA1BB"/>
      <path d="M86 103q23 10 54 10h43q-5 13-20 13h-50q-23 0-27-23Z" fill="#567994"/>
      <path d="M133 73c19-2 35 6 43 20l3 9h-46Z" fill="#496983"/>
      <path d="M138 75c16 0 29 6 35 18l3 6h-38Z" fill="#9BC2C9"/>
      <path d="m142 78 17 1-16 17h-2Z" fill="#B8D7D2" opacity=".7"/>
      <path d="M106 83h20v23h-20Z" fill="#6A8FA9"/>
      <rect x="109" y="85" width="14" height="12" rx="3" fill="#AAC9CC"/>
      <path d="m112 126 8 16m40-16-5 16m-57-1q1 5 8 5h63q7 0 11-6" fill="none" stroke="#4C5D71" stroke-width="4" stroke-linecap="round"/>
      <path d="M88 107h9" stroke="#E0A97D" stroke-width="3.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'vehicle-balloon', name: 'Globo aerostático', group: vehicleGroup, color: '#D18479', seat: [100, 128],
    riderScale: 0.21, riderForegroundY: 126,
    aliases: ['globo', 'globos', 'globos aerostáticos', 'globo de aire caliente', 'globos de aire caliente', 'aerostato', 'aerostatos'],
    svg: `
      <path d="M100 7c-32 0-54 17-54 47 0 23 17 40 40 53h28c23-13 40-30 40-53 0-30-22-47-54-47Z" fill="#B8666D"/>
      <path d="M100 7c-22 0-37 17-37 45s15 48 27 55h20c12-7 27-27 27-55S122 7 100 7Z" fill="#E1A06F"/>
      <path d="M100 7C88 7 81 31 81 56c0 26 6 43 13 51h12c7-8 13-25 13-51 0-25-7-49-19-49Z" fill="#F2C488"/>
      <path d="M53 65q45 10 94 0m-78 24q30 6 62 0" fill="none" stroke="#FFDB9C" stroke-width="2" opacity=".5"/>
      <path d="M86 104h28l-2 8H88Z" fill="#A96965"/>
      <path d="m89 109 3 22m19-22-3 22" stroke="#795C5C" stroke-width="2.7"/>
      <path d="M96 123q-2-3 1-6 0 3 2 3 3-2 2-6 7 8 1 11Z" fill="#F8C979"/>
      <path d="M84 128h32l-3 16q-2 4-7 4H94q-5 0-7-4Z" fill="#A87552"/>
      <path d="M87 132h26v5H87Zm3 9h20v4H90Z" fill="#CD9C69"/>
      <path d="M94 132v13m7-13v13m7-13v13" stroke="#9A6D53" stroke-width="1.2"/>
      <rect x="83" y="126" width="34" height="5" rx="2" fill="#8A5E59"/>
    `,
  },
  {
    id: 'vehicle-train', name: 'Locomotora', group: vehicleGroup, color: '#6E9B89', seat: [58, 89],
    riderScale: 0.27, riderWindow: [42, 78, 25, 19],
    aliases: ['locomotoras', 'tren', 'trenes', 'ferrocarril', 'ferrocarriles', 'tren de vapor', 'trenes de vapor', 'locomotora de vapor', 'locomotoras de vapor'],
    svg: `
      <path d="M27 63h58v61H27Z" fill="#517E75"/>
      <path d="M21 63h69l-8-11H29q-5 0-8 11Z" fill="#485A67"/>
      <path d="M31 66h51v6H31Z" fill="#84AB8D"/>
      <path d="M39 77q0-3 4-3h23q4 0 4 3v24H39Z" fill="#54767C"/>
      <path d="M42 78h25v19H42Z" fill="#A3C1BF"/>
      <path d="m45 80 13-1-12 15h-2Z" fill="#C8D5C3"/>
      <path d="M80 77h70q18 0 18 16v19H80Z" fill="#629881"/>
      <path d="M80 77h70q14 0 17 10H80Z" fill="#93B48D"/>
      <path d="M94 76v-6q0-6 9-6 10 0 10 6v6Z" fill="#C09A69"/>
      <path d="m134 78-3-28h19l-3 28Z" fill="#4C616E"/>
      <rect x="128" y="46" width="25" height="7" rx="2.7" fill="#617888"/>
      <path d="M160 92q11 0 12 7v12h-12Z" fill="#485F6B"/>
      <circle cx="167" cy="97" r="5.4" fill="#E9C278"/>
      <path d="M20 108h152v17H20Z" fill="#A45F60"/><path d="M22 108h149v6H22Z" fill="#D18A77"/>
      <path d="m166 122 14 16h-25l11-16Z" fill="#586E78"/>
      <path d="m162 130 8 8m-13-4 4 4" stroke="#80928F" stroke-width="1.4"/>
      ${tire(51, 126, 22, '#B97B6C', 11)}${tire(101, 126, 22, '#B97B6C', 11)}${tire(141, 134, 14, '#B97B6C', 6)}
      <path d="M50 130h52" fill="none" stroke="#AF9C82" stroke-width="4" stroke-linecap="round"/>
      <circle cx="50" cy="130" r="2" fill="#675E64"/><circle cx="102" cy="130" r="2" fill="#675E64"/>
    `,
  },
];
