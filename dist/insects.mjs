const group = 'Insectos';

export const insects = [
  {
    id: 'bee', name: 'Abeja melífera', group, color: '#DEA745',
    svg: `
      <path d="M113 80C89 75 64 48 70 28c4-12 19-14 32-4 14 11 24 33 22 53Z" fill="#BDD8D6" stroke="#89A7AF" stroke-width="2.5"/>
      <path d="M116 83c-12-24-10-51 7-63 10-7 22-1 22 12 1 20-10 42-25 53Z" fill="#D2E8E3" stroke="#9CB9B9" stroke-width="2.5"/>
      <path d="M80 33c11 7 24 22 33 37m23-43c-10 13-14 26-16 40" fill="none" stroke="#98B9BC" stroke-width="2" stroke-linecap="round"/>
      <path d="M68 99H29l11-13Z" fill="#534145"/>
      <path d="M41 82c13-14 32-21 57-20 24 1 44 12 46 30 1 19-18 31-43 32-28 1-48-7-59-20-7-7-7-16-1-22Z" fill="#EAB65B"/>
      <path d="M42 82c5-6 11-9 16-12-3 18 3 36 18 52-9-1-15-4-21-8-8-13-13-24-13-32Zm30-17c7-2 14-3 21-3-8 21-5 42 10 62-9 1-16 0-22-1-13-20-16-39-9-58Zm33-2c6 0 14 2 20 6-8 17-8 35 4 48-7 4-12 5-18 6-10-17-16-36-6-60Z" fill="#604843"/>
      <path d="M143 83c6-11 15-19 29-22m-25 18c-1-13 1-23 7-33" fill="none" stroke="#5A4845" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="173" cy="60" r="3.8" fill="#604843"/><circle cx="154" cy="46" r="3.8" fill="#604843"/>
      <path d="M123 111c2 12 0 18-8 24m22-24c7 11 7 16 5 22m-39-22c0 11-5 16-12 20" fill="none" stroke="#604843" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="141" cy="93" rx="22" ry="26" fill="#9A683F"/>
      <path d="M140 70c16-7 32 4 35 21 3 16-7 26-18 27-14 2-25-9-25-24 0-12 3-20 8-24Z" fill="#BE864A"/>
      <ellipse cx="161" cy="90" rx="6.7" ry="8.4" fill="#4A393F"/>
      <circle cx="163" cy="88" r="2" fill="#F9E1A2"/>
      <path d="M164 105c3 1 5 0 7-2" fill="none" stroke="#75513D" stroke-width="1.8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'dragonfly', name: 'Libélula azul', group, color: '#6EAABC',
    svg: `
      <g transform="rotate(22 100 80)">
        <path d="M93 55C72 39 47 32 21 36 10 37 10 46 21 52c23 15 53 19 74 13Zm14 0c21-16 46-23 72-19 11 1 11 10 0 16-23 15-53 19-74 13Z" fill="#C5E1E2" stroke="#82ABB2" stroke-width="2.6"/>
        <path d="M93 66C68 63 44 73 22 89 11 98 17 105 29 101c30-8 52-20 65-26Zm14 0c25-3 49 7 71 23 11 9 5 16-7 12-30-8-52-20-65-26Z" fill="#A8D0D6" stroke="#82ABB2" stroke-width="2.6"/>
        <path d="M21 44c28 3 49 7 72 15m86-15c-28 3-49 7-72 15M26 95c25-12 44-19 66-24m82 24c-25-12-44-19-66-24" fill="none" stroke="#8EB5BC" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M48 44l8 10m96-10-8 10M46 84l10 2m98-2-10 2" fill="none" stroke="#8EB5BC" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M90 70c-4 15-3 46 6 69 1 4 7 4 9 0 9-22 10-48 6-67Z" fill="#579FAB"/>
        <path d="M91 89h20m-19 12h17m-16 11h14m-11 11h10m-8 10h6" fill="none" stroke="#3B788D" stroke-width="2.5" stroke-linecap="round"/>
        <ellipse cx="100" cy="63" rx="13" ry="19" fill="#4B8498"/>
        <path d="M100 37c11 0 21 5 21 13 0 7-5 13-13 13-4 0-7-3-8-6-2 4-5 6-9 6-8 0-13-6-13-13 0-8 11-13 22-13Z" fill="#5EA9B5"/>
        <ellipse cx="89" cy="46" rx="8" ry="7.8" fill="#3E657F"/><ellipse cx="111" cy="46" rx="8" ry="7.8" fill="#3E657F"/>
        <circle cx="87" cy="43" r="2" fill="#C4ECE6"/><circle cx="109" cy="43" r="2" fill="#C4ECE6"/>
      </g>
    `,
  },
  {
    id: 'ladybug', name: 'Mariquita de siete puntos', group, color: '#D96859',
    svg: `
      <g transform="rotate(21 100 83)">
        <path d="M78 53c-6-14-13-17-22-17m65 17c6-14 13-17 22-17M63 69l-20 1-9-12m30 32-23 4-8 9m37 4-13 14v12m80-64 20 1 9-12m-30 32 23 4 8 9m-37 4 13 14v12" fill="none" stroke="#5B434D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="55" cy="36" r="3.2" fill="#614751"/><circle cx="144" cy="36" r="3.2" fill="#614751"/>
        <path d="M66 58c0-16 15-29 34-29s34 13 34 29c0 16-15 27-34 27S66 74 66 58Z" fill="#4D3D4B"/>
        <path d="M73 50c3-8 10-11 16-10-3 9-10 13-16 10Zm53 0c-3-8-10-11-16-10 3 9 10 13 16 10Z" fill="#F6DBB7"/>
        <path d="M100 53c-26-8-52 10-52 42 1 29 21 49 52 49s51-20 52-49c0-32-26-50-52-42Z" fill="#70464D"/>
        <path d="M98 54c-25-7-48 12-48 39 0 29 18 48 48 49Zm4 0c25-7 48 12 48 39 0 29-18 48-48 49Z" fill="#DC6359"/>
        <path d="M53 93c0-25 22-44 42-37-24 7-34 23-36 48Zm94 0c0-25-22-44-42-37 24 7 34 23 36 48Z" fill="#EB836E"/>
        <circle cx="100" cy="60" r="7" fill="#59404C"/>
        <circle cx="73" cy="77" r="6.8" fill="#59404C"/><circle cx="127" cy="77" r="6.8" fill="#59404C"/>
        <circle cx="66" cy="102" r="7.2" fill="#59404C"/><circle cx="134" cy="102" r="7.2" fill="#59404C"/>
        <circle cx="84" cy="122" r="6.4" fill="#59404C"/><circle cx="116" cy="122" r="6.4" fill="#59404C"/>
      </g>
    `,
  },
  {
    id: 'mantis', name: 'Mantis religiosa', group, color: '#83A968',
    svg: `
      <path d="M95 99 68 119l-27-1m69-15-11 24-28 16m53-41 16 23 27 8" fill="none" stroke="#68895F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M128 62c13-10 25-6 32 6l10 22-25 11" fill="none" stroke="#62875B" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M104 86c-25-7-57 9-76 31 29 15 71 12 94-3 8-6 5-20-1-26-4-3-11-3-17-2Z" fill="#78A163"/>
      <path d="M31 116c13-15 38-30 61-32 11-1 21 3 20 11-3 15-43 25-81 21Z" fill="#A7BE72"/>
      <path d="M36 116c23-8 48-19 67-21m-47 13 6-10m8 4 7-9m-3 10 13 5" stroke="#81A765" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <path d="M110 107c11 10 19 20 25 34l20 4m-56-39c-6 12-12 28-17 40H60" fill="none" stroke="#7BA466" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M107 100c13-19 19-37 24-58" fill="none" stroke="#86AC65" stroke-width="15" stroke-linecap="round"/>
      <path d="M123 68c12-10 23-9 31 5l10 20-27 9" fill="none" stroke="#9BBC73" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="m155 93-3-5m-4 7-2-5m-4 7-2-4" stroke="#6E935F" stroke-width="2" stroke-linecap="round"/>
      <path d="M129 33c-3-13-8-19-15-25m28 24c3-12 11-20 22-24" fill="none" stroke="#678B5E" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M117 31c-1-7 6-11 13-8l10 3 9-1c7-1 11 4 8 10l-11 17c-3 5-10 4-13 0Z" fill="#A5C67F"/>
      <ellipse cx="125" cy="31" rx="5.4" ry="6" fill="#73985F"/><ellipse cx="150" cy="33" rx="5.2" ry="6" fill="#73985F"/>
      <circle cx="126" cy="31" r="2" fill="#394C41"/><circle cx="151" cy="33" r="2" fill="#394C41"/>
    `,
  },
  {
    id: 'beetle', name: 'Escarabajo rinoceronte', group, color: '#7E697E',
    svg: `
      <path d="m51 102-15 12-14-2m49-2-12 20-15 2m76-20 8 9 17 2m-7-27 11-8 17 1" fill="none" stroke="#554658" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M151 82c17-10 32-25 33-47 8 17 3 40-7 55-5 7-14 12-25 15Z" fill="#69586B"/>
      <path d="M177 78c6-11 9-23 8-36-1 13-9 26-20 36Z" fill="#91798A"/>
      <path d="M29 86c10-23 38-32 70-29 31 3 49 16 53 33 4 24-23 35-55 37-35 2-65-9-71-28-1-4 0-9 3-13Z" fill="#796277"/>
      <path d="M33 79c17-17 39-23 65-22 23 1 41 11 49 24-14 10-35 16-65 16-23 0-42-6-49-18Z" fill="#9A7B8A"/>
      <path d="M42 80c23 12 67 15 95-1" fill="none" stroke="#6B546D" stroke-width="3" stroke-linecap="round"/>
      <path d="M47 70c12-5 25-7 38-7m-34 45c14 6 27 9 46 9" fill="none" stroke="#AA8997" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M119 67c14-5 27 0 34 11 8 11 5 30-7 39-14 8-30-4-35-17-5-13-3-27 8-33Z" fill="#725B70"/>
      <path d="M146 79c10-6 24-3 30 6 5 7 2 18-5 22-10 6-23 2-29-8-5-7-3-16 4-20Z" fill="#856B7D"/>
      <path d="M156 109c2 11 16 17 26 14m-72-12c-3 12 3 26 14 34m-36-27c0 12-4 22-14 26" fill="none" stroke="#796477" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="161" cy="90" r="3.7" fill="#3A303E"/><circle cx="162" cy="89" r=".9" fill="#DBC2B5"/>
      <path d="M174 98h4" stroke="#5A495B" stroke-width="1.6" stroke-linecap="round"/>
    `,
  },
  {
    id: 'ant', name: 'Hormiga cortadora', group, color: '#B97354',
    svg: `
      <path d="M166 80c-8-10-14-14-21-15m25 14c4-13 3-23-2-30" fill="none" stroke="#7C5046" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M172 91c-4-25-19-50-28-68" fill="none" stroke="#678260" stroke-width="3" stroke-linecap="round"/>
      <path d="M153 46c-23-4-43-15-49-34 29-5 49 7 54 33Z" fill="#A3B374"/>
      <path d="M110 15c13 1 30 12 45 29m-30-13 12-1m3 4-3-10" fill="none" stroke="#7F9866" stroke-width="1.7" stroke-linecap="round"/>
      <path d="m83 104-21 9-13 24m56-32-6 18-18 14m38-32 31 10 11 14" fill="none" stroke="#8F5A4A" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M33 90c10-17 36-22 59-12 16 7 21 21 14 33-7 14-28 17-50 12-21-4-37-17-23-33Z" fill="#A8644C"/>
      <path d="M39 85c13-10 33-13 51-6 8 3 12 7 14 12-12 17-48 15-68 2Z" fill="#C57E59"/>
      <path d="M96 96h43" stroke="#975F4D" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="116" cy="98" rx="12.3" ry="18" fill="#B47053"/>
      <path d="m101 102-11 19-15 18m39-33 7 21 18 13m-14-39 24 4 27 16" fill="none" stroke="#B27355" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M137 78c9-9 23-9 33-1 13 11 11 29 1 37-8 7-24 6-35-4-10-9-10-23 1-32Z" fill="#BC7653"/>
      <path d="M173 87c10 3 14 8 10 14-3-3-7-3-10-3m-1 7c10-2 15 4 12 8-3-2-8-2-13-2" fill="#8C5448"/>
      <ellipse cx="158" cy="91" rx="4.7" ry="5.5" fill="#543942"/><circle cx="160" cy="89" r="1.1" fill="#EAC99D"/>
    `,
  },
  {
    id: 'firefly', name: 'Luciérnaga', group, color: '#B3AF66',
    svg: `
      <g transform="rotate(28 100 83)">
        <ellipse cx="100" cy="121" rx="38" ry="28" fill="#D6D87B" opacity=".21"/>
        <ellipse cx="100" cy="121" rx="29" ry="21" fill="#DBDD7B" opacity=".32"/>
        <path d="M79 73C55 62 35 74 23 95c19 8 42 1 59-15Zm42 0c24-11 44 1 56 22-19 8-42 1-59-15Z" fill="#B9CDAC" stroke="#9DAD8E" stroke-width="2.2"/>
        <path d="M82 80C60 84 51 92 44 106m74-26c22 4 31 12 38 26" fill="none" stroke="#83A487" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M89 45c-1-12-8-22-18-27m41 27c1-12 8-22 18-27" fill="none" stroke="#625660" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="100" cy="51" rx="18" ry="13" fill="#675C65"/>
        <path d="M80 66c2-10 10-16 20-16s18 6 20 16l3 27c3 25-7 47-23 47s-26-22-23-47Z" fill="#827286"/>
        <path d="M79 107h42c-2 19-9 33-21 33s-19-14-21-33Z" fill="#D9D875"/>
        <path d="M87 120c8 3 18 3 26 0m-20 9h14" fill="none" stroke="#F5E999" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M78 70c5-9 13-10 21-9v56c-8 5-16 2-20-8-5-15-5-27-1-39Zm44 0c-5-9-13-10-21-9v56c8 5 16 2 20-8 5-15 5-27 1-39Z" fill="#586170"/>
        <path d="M82 75c-2 12-1 25 3 34m33-34c2 12 1 25-3 34" fill="none" stroke="#7E8790" stroke-width="2" stroke-linecap="round"/>
        <circle cx="87" cy="50" r="3.7" fill="#A8A6A0"/><circle cx="113" cy="50" r="3.7" fill="#A8A6A0"/>
      </g>
    `,
  },
  {
    id: 'grasshopper', name: 'Saltamontes', group, color: '#8EA65E',
    svg: `
      <path d="M99 101 72 68l-14 11 24 34-37 19m75-29 11 17 24 7m-17-35 21 15 16 3" fill="none" stroke="#687E58" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M36 106c14-16 38-28 62-31l40-6c15 0 24 10 21 21-3 14-18 24-39 24H70c-16 0-26-2-34-8Z" fill="#83A465"/>
      <path d="M45 105c12 3 24 5 43 5h33c13 0 24-4 31-10-5 11-17 17-35 17H77c-15 0-27-4-32-12Z" fill="#ADC276"/>
      <path d="M30 97c23-15 53-28 83-28 10 0 17 6 16 13-3 17-60 28-99 15Z" fill="#A8B870"/>
      <path d="M37 96c27-8 57-13 84-17m-63 11 7-7m13 5 10-9m-7 11 15 5" fill="none" stroke="#7F9B62" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M107 104c-4-14-13-30-25-46-4-5-12-5-17-1-6 5-7 14-1 21l29 32-37 20" fill="none" stroke="#80A161" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M111 111 84 58c-4-8-14-9-18-3-4 5-4 11 0 17l34 42Z" fill="#9DB26B"/>
      <path d="M95 116c-10 7-24 14-44 18l-8-4m66-19 11 24 18 3m-54-16-1-5m-8 9-1-4m-8 7-1-4" fill="none" stroke="#73945F" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M145 66c3-14 14-25 27-27m-22 28c13-9 24-10 35-7" fill="none" stroke="#6A875C" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M131 72c6-9 18-12 28-7 11 5 14 17 7 27-7 11-24 13-34 3-6-7-7-16-1-23Z" fill="#9EB970"/>
      <ellipse cx="150" cy="76" rx="6.8" ry="7.9" fill="#677F58"/><circle cx="152" cy="75" r="2.7" fill="#3E5042"/>
      <path d="M162 90c3-1 4-2 5-4" fill="none" stroke="#5E8059" stroke-width="1.8" stroke-linecap="round"/>
    `,
  },
];
