const group = 'Objetos';

export const props = [
  {
    id: 'prop-lantern', name: 'Farol', group, color: '#E1A34A',
    aliases: ['faroles', 'farol de campamento', 'faroles de campamento', 'linterna', 'linternas', 'lámpara', 'lámparas', 'lantern'],
    svg: `
      <path d="M67 53V35a33 33 0 0 1 66 0v18" fill="none" stroke="#664A47" stroke-width="7"/>
      <path d="M76 35a24 24 0 0 1 48 0" fill="none" stroke="#A67F63" stroke-width="2.7" stroke-linecap="round"/>
      <path d="M77 41h46l13 15v8H64v-8Z" fill="#9D643F"/>
      <path d="M82 42h36l9 12H73Z" fill="#CC8749"/>
      <rect x="58" y="56" width="84" height="13" rx="4" fill="#714C48"/>
      <path d="M68 68h64l9 62H59Z" fill="#E9AF57"/>
      <path d="M79 70h42l7 57H72Z" fill="#F6CA72"/>
      <path d="M83 73h11l-9 42H74Z" fill="#FFF0AE" opacity=".72"/>
      <path d="M100 85c1 9 13 15 13 25 0 8-6 13-13 13s-13-5-13-13c0-6 4-12 8-16 0 6 2 6 3 5 3-3 2-8 2-14Z" fill="#D87545"/>
      <path d="M102 103c3 5 6 7 6 11 0 5-3 8-8 8-4 0-7-3-7-7 0-3 3-7 4-8 0 3 1 4 3 3Z" fill="#FFE4A3"/>
      <path d="M69 65l-8 68m70-68 8 68" stroke="#926143" stroke-width="5" stroke-linecap="round"/>
      <rect x="54" y="128" width="92" height="20" rx="5" fill="#714C48"/>
      <path d="M60 135h80" stroke="#A96B46" stroke-width="4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'prop-ufo', name: 'Ovni', group, color: '#9B83D0',
    aliases: ['ovnis', 'platillo volador', 'platillos voladores', 'nave espacial', 'naves espaciales', 'ufo'],
    svg: `
      <path d="M82 105h36l24 43H58Z" fill="#D3E88E" opacity=".33"/>
      <path d="M91 105h18l13 43H78Z" fill="#E5EC9F" opacity=".42"/>
      <ellipse cx="100" cy="105" rx="31" ry="13" fill="#615285"/>
      <ellipse cx="100" cy="112" rx="21" ry="5" fill="#C2DB7D"/>
      <path d="M17 89c0-16 40-35 83-35s83 19 83 35c0 15-40 26-83 26S17 104 17 89Z" fill="#66548C"/>
      <path d="M17 87c0-15 40-33 83-33s83 18 83 33c0 11-40 21-83 21S17 98 17 87Z" fill="#A18CCF"/>
      <path d="M33 82c12-11 40-21 67-21 29 0 58 10 66 22-29-9-96-13-133-1Z" fill="#BBA9DA"/>
      <path d="M59 74c7-25 21-42 41-42 21 0 35 17 41 42-27 12-55 12-82 0Z" fill="#6BB0AC"/>
      <path d="M66 70c8-22 19-34 34-34s28 15 34 34c-21 10-44 10-68 0Z" fill="#95D0BF"/>
      <path d="M80 60q6-13 16-16" stroke="#CFEDDA" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M100 28V16" stroke="#67538E" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="14" r="5" fill="#F2BE6B"/>
      <g fill="#F0D784"><circle cx="41" cy="91" r="3.8"/><circle cx="65" cy="98" r="4"/><circle cx="100" cy="101" r="4.4"/><circle cx="135" cy="98" r="4"/><circle cx="159" cy="91" r="3.8"/></g>
    `,
  },
  {
    id: 'prop-submarine', name: 'Submarino', group, color: '#E6B84B',
    aliases: ['submarinos', 'sumergible', 'sumergibles', 'batiscafo', 'batíscafos', 'submarine'],
    svg: `
      <path d="M90 74V46q0-12 11-12h12" fill="none" stroke="#735D55" stroke-width="8" stroke-linecap="round"/>
      <path d="M101 29h15q5 0 5 5t-5 6h-15Z" fill="#AC7544"/>
      <path d="M77 89V68q0-5 6-5h39q9 0 9 9v17Z" fill="#C88F42"/>
      <path d="M82 85V73q0-6 6-6h27q7 0 7 6v12Z" fill="#EDBD5E"/>
      <path d="M30 109c-9-5-15-11-12-22 1-5-5-7-8-3-5 8-3 19 3 27-7 7-9 19-4 26 3 5 10 2 8-3-3-10 4-17 13-20Z" fill="#93675C"/>
      <path d="M25 97h32v30H25q-5 0-5-5v-20q0-5 5-5Z" fill="#B87944"/>
      <path d="M42 100 29 80q-2-4 3-4h15l22 23Zm0 23-13 21q-2 4 3 4h15l22-25Z" fill="#D48F43"/>
      <path d="M46 100c14-16 37-22 64-22h37q19 0 33 14 10 9 10 20t-10 20q-14 13-33 13h-37q-41 0-64-19c-8-7-8-19 0-26Z" fill="#F2C659"/>
      <path d="M41 116q19 15 62 15h53q22 0 34-18c-1 17-20 32-43 32h-37q-41 0-64-19-4-4-5-10Z" fill="#DFA047"/>
      <path d="M59 95q19-10 44-10h43" fill="none" stroke="#FFE193" stroke-width="3" stroke-linecap="round"/>
      <g fill="#8E6247"><circle cx="90" cy="109" r="13"/><circle cx="124" cy="109" r="13"/><circle cx="158" cy="109" r="13"/></g>
      <g fill="#78B6BE"><circle cx="90" cy="109" r="9"/><circle cx="124" cy="109" r="9"/><circle cx="158" cy="109" r="9"/></g>
      <path d="M86 107l5-4m29 4 5-4m29 4 5-4" fill="none" stroke="#CCECE1" stroke-width="2.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'prop-crate', name: 'Caja de madera', group, color: '#B4815A',
    aliases: ['caja', 'cajas', 'cajas de madera', 'cajón', 'cajones', 'cajón de madera', 'cajones de madera', 'crate'],
    svg: `
      <path d="m34 56 44-31 88 4-44 31Z" fill="#E0AB76"/>
      <path d="m122 60 44-31v84l-44 35Z" fill="#986342"/>
      <path d="m34 56 88 4v88l-88-5Z" fill="#BC8556"/>
      <path d="m37 73 82 4m-82 14 82 4m-82 14 82 5m-82 13 82 5m7-56 37-27m-37 45 37-28m-37 47 37-29m-37 47 37-29M50 45l86 5M64 35l85 5" fill="none" stroke="#774E3B" stroke-width="2" opacity=".55"/>
      <path d="M42 62v74l73 4V67Z" fill="none" stroke="#E1A973" stroke-width="7"/>
      <path d="m129 66 30-22v66l-30 24Z" fill="none" stroke="#BC8458" stroke-width="6"/>
      <path d="m44 69 67 64m-67 2 67-62" fill="none" stroke="#9B6446" stroke-width="9"/>
      <path d="m45 68 66 63m-66 2 66-60" fill="none" stroke="#CD9362" stroke-width="6"/>
      <path d="m130 129 28-82" fill="none" stroke="#AE754E" stroke-width="7"/>
      <path d="M44 71h.1m66 3h.1m-66 58h.1m66 5h.1m21-66h.1m25-19h.1m-25 76h.1m25-19h.1" stroke="#76513E" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'prop-tent', name: 'Tienda de campaña', group, color: '#D9805C',
    aliases: ['tienda', 'tiendas', 'tiendas de campaña', 'carpa', 'carpas', 'carpa de campamento', 'carpas de campamento', 'tent'],
    svg: `
      <path d="m20 141 46-102 76-8 42 108-112 9Z" fill="#955852"/>
      <path d="m66 39 76-8 42 108-112 9Z" fill="#CB775B"/>
      <path d="m67 38 74-7 43 108-12 1-38-100-63 5Z" fill="#EEA678"/>
      <path d="m97 123 73-11 6 14-76 11Z" fill="#AE6254" opacity=".56"/>
      <path d="m20 141 46-102 43 105-37 4Z" fill="#F4B483"/>
      <path d="m43 143 23-67 25 69-19 3Z" fill="#5E4850"/>
      <path d="m47 143 19-58 7 63Z" fill="#765253"/>
      <path d="m66 71-12 55-18 14 9-26Zm0 0 21 46 5 24-13-10Z" fill="#DB8B68"/>
      <path d="M66 39 19 141m48-102 42 105" fill="none" stroke="#805951" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M43 91 13 142m151-55 25 55" fill="none" stroke="#A17E65" stroke-width="1.8"/>
      <path d="M10 140h8m166 0h9" stroke="#7D5E55" stroke-width="3.5" stroke-linecap="round"/>
      <path d="m124 65 17-2 8 22-17 3Z" fill="#9F5D55"/><path d="m132 67 7-1 6 16-7 1Z" fill="#F4CE98"/>
    `,
  },
  {
    id: 'prop-sailboat', name: 'Velero', group, color: '#5C9B9D',
    aliases: ['veleros', 'barco', 'barcos', 'barco de vela', 'barcos de vela', 'bote', 'botes', 'embarcación', 'embarcaciones', 'sailboat'],
    svg: `
      <path d="M95 18h6v111h-6Z" fill="#775450"/>
      <path d="M100 18q16-7 38 3-21 1-37 10Z" fill="#D97A65"/>
      <path d="M90 32Q71 68 30 103q25-11 60 1Z" fill="#F4DFB7"/>
      <path d="M90 32q-6 51-28 66 14 1 28 6Z" fill="#D9BF9D"/>
      <path d="M105 36q30 29 57 68-29-7-57 1Z" fill="#F8EAD0"/>
      <path d="M105 36q13 25 21 66-10 1-21 3Z" fill="#E1CCA9"/>
      <path d="M91 33 24 119m81-83 68 81" fill="none" stroke="#A88768" stroke-width="1.8"/>
      <path d="M16 113q89 13 168-1l-17 24q-8 12-22 12H52q-14 0-22-12Z" fill="#3B6C7B"/>
      <path d="M16 113q89 13 168-1l-8 12q-61 13-152 1Z" fill="#74ACAC"/>
      <path d="M28 135q74 12 143-3l-4 4q-8 12-22 12H52q-14 0-22-12Z" fill="#D7806B"/>
      <path d="M38 123q47 6 90 3" fill="none" stroke="#A6CDCA" stroke-width="2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'prop-bench', name: 'Banco de parque', group, color: '#729381',
    aliases: ['banco', 'bancos', 'bancos de parque', 'banca', 'bancas', 'banca de parque', 'bancas de parque', 'banquillo', 'banquillos', 'bench'],
    svg: `
      <path d="m36 58 8 1 1 48h-9Zm105-1 8-1 1 50h-9Z" fill="#466964"/>
      <path d="M42 111h9l-7 37H33Zm104-1h9l10 38h-11Zm-87-4 8 2-5 31h-9Zm70 2h8l6 30h-9Z" fill="#4C7067"/>
      <path d="M25 56q68 4 137 0v11q-69 6-137 0Z" fill="#B78059"/>
      <path d="M25 75q68 4 137 0v11q-69 6-137 0Z" fill="#AB7351"/>
      <path d="M25 56q68 4 137 0v4q-69 5-137 0Zm0 19q68 4 137 0v4q-69 5-137 0Z" fill="#D59A66"/>
      <path d="m24 103 13-13h123l17 13-3 9H25Z" fill="#C69263"/>
      <path d="M25 103h152l-3 9H25Z" fill="#8E684F"/>
      <path d="M33 100h134m-129-5h122" stroke="#A47958" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M31 92V78q0-4 4-4h12m109 18V78q0-4-4-4h-12" stroke="#698D7D" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M37 61h.1m115 0h.1M37 81h.1m115 0h.1" stroke="#755642" stroke-width="2.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'prop-compass', name: 'Brújula', group, color: '#D5AA65',
    aliases: ['brújulas', 'brújula de mano', 'brújulas de mano', 'brújula magnética', 'brújulas magnéticas', 'compass'],
    svg: `
      <path d="M92 39V27a8 8 0 0 1 16 0v12" fill="none" stroke="#795C4C" stroke-width="5"/>
      <rect x="85" y="33" width="30" height="15" rx="5" fill="#AC794E"/>
      <path d="M90 35h20" stroke="#DDAD6C" stroke-width="3" stroke-linecap="round"/>
      <circle cx="100" cy="93" r="55" fill="#8C644E"/>
      <circle cx="100" cy="89" r="52" fill="#E0AE6C"/>
      <circle cx="100" cy="89" r="46" fill="#BC8956"/>
      <circle cx="100" cy="89" r="42" fill="#F3E4C6"/>
      <path d="M100 51v7m0 62v7M62 89h7m62 0h7m-65-27 4 4m46 46 4 4m0-54-4 4m-46 46-4 4" fill="none" stroke="#98765B" stroke-width="2" stroke-linecap="round"/>
      <path d="M100 68l4 17 17 4-17 4-4 17-4-17-17-4 17-4Z" fill="#D8C6A2"/>
      <path d="m118 63-11 33-14-8Z" fill="#D76D65"/>
      <path d="m82 115 11-27 14 8Z" fill="#66989D"/>
      <path d="m118 63-18 29 7 4Zm-36 52 18-23 7 4Z" fill="#483F51" opacity=".18"/>
      <circle cx="100" cy="92" r="3.8" fill="#6A5250"/>
      <path d="M59 77q6-20 28-28" stroke="#F4CF8B" stroke-width="3" stroke-linecap="round" fill="none"/>
    `,
  },
  {
    id: 'prop-flag', name: 'Bandera en mástil', group, color: '#DA7D70',
    aliases: ['bandera', 'banderas', 'banderas en mástil', 'banderín', 'banderines', 'mástil', 'mástiles', 'flag', 'flagpole'],
    svg: `
      <path d="M65 139h23l12 9H52Z" fill="#66545A"/>
      <path d="M71 20h10v123H71Z" fill="#A37C62"/>
      <path d="M73 23h3v117h-3Z" fill="#D2A37B"/>
      <circle cx="76" cy="17" r="7" fill="#E5B577"/>
      <path d="M80 25q22-9 42 0t44 0l-12 20 12 17q-22 10-44 1T80 63Z" fill="#CB6967"/>
      <path d="M80 25q22-9 42 0t44 0l-7 12q-16 7-37-2T80 35Z" fill="#E38C7D"/>
      <path d="M80 54q22-9 42 0t38 0l6 8q-22 10-44 1T80 63Z" fill="#B95058"/>
      <path d="M110 32l2.8 8 8.3 3-8.3 2.5L110 54l-2.7-8.5-8.3-2.5 8.3-3Z" fill="#F9E1A6"/>
      <path d="M72 28H59v91h12" stroke="#82695F" stroke-width="2" fill="none" stroke-linejoin="round"/>
      <path d="M57 114h15v9H57Z" fill="#B38568"/>
    `,
  },
];
