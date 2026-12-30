// Chaque personnage partage la même ossature (classes leg/arm/head/eyes…) : les animations CSS valent pour tous.
// Repère : 210 x 220, sol à y=214, pancarte tenue par le bras droit.
const SIGN = `
  <g class="sign">
    <line x1="170" y1="150" x2="170" y2="66" stroke="#9A6B3F" stroke-width="5" stroke-linecap="round"/>
    <g class="droit"><g class="note">
      <rect class="n3" x="143" y="17" width="58" height="56" rx="3"/>
      <rect class="n2" x="141" y="15" width="58" height="56" rx="3"/>
      <path class="n1" d="M139 15a3 3 0 0 1 3-3h54a3 3 0 0 1 3 3v40L186 69h-44a3 3 0 0 1-3-3z"/>
      <path class="fold" d="M199 55 186 69v-10a4 4 0 0 1 4-4z"/>
      <text class="count" x="168" y="52" text-anchor="middle"></text>
    </g></g>
  </g>`;

const eyesClosed = (l, r, y, c, w = 6) => `
  <g class="eyes-happy" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round">
    <path d="M${l - w} ${y + 3}q${w} -9 ${w * 2} 0"/><path d="M${r - w} ${y + 3}q${w} -9 ${w * 2} 0"/>
  </g>`;

const INK = '#33263B';

window.SKINS = {
  robot: {
    nom: 'Bip, le petit robot',
    svg: `
    <g class="leg l"><rect x="63" y="176" width="17" height="28" rx="6" fill="#4C6A72"/><rect x="54" y="196" width="32" height="18" rx="9" fill="#2BA899"/><rect x="54" y="207" width="32" height="7" rx="3.5" fill="#1F8075"/></g>
    <g class="leg r"><rect x="97" y="176" width="17" height="28" rx="6" fill="#4C6A72"/><rect x="91" y="196" width="32" height="18" rx="9" fill="#2BA899"/><rect x="91" y="207" width="32" height="7" rx="3.5" fill="#1F8075"/></g>
    <g class="upper">
      <g class="arm r"><path d="M118 146Q146 158 168 138" fill="none" stroke="#4C6A72" stroke-width="11" stroke-linecap="round"/>${SIGN}<circle cx="170" cy="136" r="10" fill="#2BA899"/></g>
      <g class="arm l"><path d="M58 146Q40 154 36 172" fill="none" stroke="#4C6A72" stroke-width="11" stroke-linecap="round"/><circle cx="36" cy="174" r="10" fill="#2BA899"/></g>
      <rect x="52" y="122" width="73" height="66" rx="26" fill="#F6F1E6"/>
      <path d="M52 158v4a26 26 0 0 0 26 26h21a26 26 0 0 0 26-26v-4q-36 18-73 0z" fill="#DED5C3"/>
      <path class="heart" d="M88.500 163c-13-8-12-19-5-19 3 0 5 3 5 5 0-2 2-5 5-5 7 0 8 11-5 19z" fill="#FF7B5F"/>
      <g class="head">
        <g class="antenna"><line x1="88" y1="42" x2="88" y2="22" stroke="#4C6A72" stroke-width="5"/><circle cx="88" cy="16" r="9" fill="#FF7B5F"/><circle cx="85" cy="13" r="3" fill="#FFC2B3"/></g>
        <rect x="20" y="68" width="16" height="32" rx="8" fill="#2BA899"/><rect x="140" y="68" width="16" height="32" rx="8" fill="#2BA899"/>
        <rect x="28" y="36" width="120" height="94" rx="38" fill="#F6F1E6"/>
        <path d="M28 88v4a38 38 0 0 0 38 38h44a38 38 0 0 0 38-38v-4q-10 30-46 30H74q-36 0-46-30z" fill="#DED5C3"/>
        <rect x="40" y="50" width="96" height="64" rx="27" fill="#15303A"/>
        <path d="M54 62q6-6 16-6" stroke="#3E6470" stroke-width="4" stroke-linecap="round" fill="none"/>
        <g class="face">
          <g class="eyes-open"><rect x="60" y="67" width="14" height="22" rx="7" fill="#8FF7E5"/><rect x="102" y="67" width="14" height="22" rx="7" fill="#8FF7E5"/></g>
          ${eyesClosed(67, 109, 78, '#8FF7E5', 8)}
          <path class="mouth" d="M80 93q8 8 16 0" fill="none" stroke="#8FF7E5" stroke-width="4" stroke-linecap="round"/>
          <ellipse cx="56" cy="96" rx="6" ry="4" fill="#FF7B5F" opacity=".75"/><ellipse cx="120" cy="96" rx="6" ry="4" fill="#FF7B5F" opacity=".75"/>
        </g>
      </g>
    </g>`
  },
  mina: {
    nom: 'Mina, façon manga',
    svg: `
    <g stroke="${INK}" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round">
    <g class="leg l"><path d="M65 206q-9 1-9 7h26v-9z" fill="#8A4B3A"/><path d="M66 146 61 206h24l4-54z" fill="#3E6E8E"/><path d="M76 160l-2 38" fill="none" stroke-width="1.600"/></g>
    <g class="leg r"><path d="M111 206q9 1 9 7H94v-9z" fill="#8A4B3A"/><path d="M110 146l5 60H91l-4-54z" fill="#3E6E8E"/><path d="M100 160l2 38" fill="none" stroke-width="1.600"/></g>
    <g class="upper">
      <path class="hairback" d="M54 56C48 84 50 98 58 106Q74 110 88 108q14 2 30-2c8-8 10-22 4-50z" fill="#4A2C52"/>
      <g class="arm r"><path d="M108 112Q132 146 164 134" fill="none" stroke-width="18"/><path d="M108 112Q132 146 164 134" fill="none" stroke="#F0B13C" stroke-width="13"/>${SIGN.replace('class="sign"', 'class="sign" stroke="none"')}<circle cx="170" cy="133" r="7.500" fill="#FFDFC8"/></g>
      <g class="arm l"><path d="M68 112Q52 128 50 148" fill="none" stroke-width="18"/><path d="M68 112Q52 128 50 148" fill="none" stroke="#F0B13C" stroke-width="13"/><circle cx="50" cy="155" r="7" fill="#FFDFC8"/></g>
      <path d="M82 92h12v14H82z" fill="#F6CBB0"/>
      <path d="M76 102q12 8 24 0l12 6 1 44q-25 7-50 0l1-44z" fill="#FFF9EF"/>
      <path d="M76 101l-13 7-2 47q9 4 19 4l1-34z" fill="#F0B13C"/><path d="M100 101l13 7 2 47q-9 4-19 4l-1-34z" fill="#F0B13C"/>
      <path d="M77 102l11 11 11-11" fill="none"/><circle cx="88" cy="126" r="1.500" fill="${INK}" stroke="none"/><circle cx="88" cy="138" r="1.500" fill="${INK}" stroke="none"/>
      <g class="head">
        <g class="antenna"><circle cx="88" cy="16" r="14" fill="#4A2C52"/><path d="M80 14q7-8 15-2" fill="none" stroke="#8C5F96"/><path d="M76 27q12 7 24 0" fill="none" stroke="#FF7D7D" stroke-width="5"/></g>
        <path d="M53 58C50 14 126 14 123 58q0 12-4 20H57q-4-8-4-20z" fill="#4A2C52"/>
        <path d="M58 56c0 24 14 39 30 43 16-4 30-19 30-43C118 32 58 32 58 56z" fill="#FFE6D3"/>
        <g class="face">
          <ellipse cx="67" cy="79" rx="5" ry="2.800" fill="#FF9C8F" stroke="none"/><ellipse cx="109" cy="79" rx="5" ry="2.800" fill="#FF9C8F" stroke="none"/>
          <g class="eyes-open"><g stroke="none"><ellipse cx="75" cy="67" rx="6" ry="8.500" fill="#33263B"/><ellipse cx="101" cy="67" rx="6" ry="8.500" fill="#33263B"/><ellipse cx="75" cy="71" rx="4" ry="4" fill="#4E9A8C"/><ellipse cx="101" cy="71" rx="4" ry="4" fill="#4E9A8C"/><circle cx="73" cy="63" r="2.600" fill="#fff"/><circle cx="99" cy="63" r="2.600" fill="#fff"/><circle cx="77.500" cy="72" r="1.300" fill="#fff"/><circle cx="103.500" cy="72" r="1.300" fill="#fff"/></g><path d="M67 62q7-7 15-1M94 61q8-6 15 1" fill="none" stroke-width="3.400"/></g>
          ${eyesClosed(75, 101, 67, INK, 7)}
          <g fill="none" stroke="#B8543F" stroke-width="2"><circle cx="75" cy="67" r="11.500"/><circle cx="101" cy="67" r="11.500"/><path d="M86.500 66q1.500-1.500 3 0"/></g>
          <path class="mouth" d="M82 84q6 6 12 0" fill="none" stroke="#B0433C"/>
        </g>
        <path d="M56 62C54 30 70 26 88 26s34 4 32 36q-7-8-9-18-3 7-9 9-2-5-2-9-8 9-24 10 2-3 3-7-12 5-16 15-3 2-7 0z" fill="#5B3764"/>
        <path d="M70 37q8-6 18-6" fill="none" stroke="#9A6CA5" stroke-width="3"/>
        <path d="M56 58q-6 26 2 40 6-12 4-30zM120 58q6 26-2 40-6-12-4-30z" fill="#5B3764"/>
      </g>
    </g></g>`
  },
  chat: {
    nom: 'Moka, le chat',
    svg: `
    <path class="tail" d="M64 186Q26 192 24 160q-1-14 10-16" fill="none" stroke="#E08A3C" stroke-width="13" stroke-linecap="round"/>
    <g class="leg l"><rect x="60" y="178" width="24" height="36" rx="12" fill="#E08A3C"/><rect x="58" y="200" width="28" height="14" rx="7" fill="#FFF3DF"/></g>
    <g class="leg r"><rect x="92" y="178" width="24" height="36" rx="12" fill="#E08A3C"/><rect x="90" y="200" width="28" height="14" rx="7" fill="#FFF3DF"/></g>
    <g class="upper">
      <g class="arm r"><path d="M116 146Q144 158 166 138" fill="none" stroke="#F09C4A" stroke-width="16" stroke-linecap="round"/>${SIGN}<circle cx="170" cy="136" r="10" fill="#FFF3DF"/></g>
      <path d="M88 116c26 0 38 24 38 46 0 20-14 30-38 30s-38-10-38-30c0-22 12-46 38-46z" fill="#F09C4A"/>
      <ellipse cx="88" cy="168" rx="22" ry="22" fill="#FFF3DF"/>
      <g class="arm l"><path d="M60 142Q46 152 44 168" fill="none" stroke="#E08A3C" stroke-width="16" stroke-linecap="round"/><circle cx="44" cy="171" r="9" fill="#FFF3DF"/></g>
      <path d="M56 126q32 18 64 0l2 11q-34 18-68 0z" fill="#3C7DB8"/><path d="M70 138l-5 25 13 3 5-24z" fill="#2F679A"/>
      <g class="head">
        <path d="M34 78 36 26q2-5 7-2l28 22zM142 78l-2-52q-2-5-7-2l-28 22z" fill="#F09C4A"/><path d="M43 56l1-19 16 14zM133 56l-1-19-16 14z" fill="#FFB9A3"/>
        <ellipse cx="88" cy="86" rx="58" ry="45" fill="#F09C4A"/>
        <path d="M80 42h5l-1 16q-2 3-4 0zM91 42h5v16q-2 3-4 0zM103 44l5 2-4 13q-3 2-4-1zM73 44l-5 2 4 13q3 2 4-1z" fill="#C9702A"/>
        <g class="face">
          <ellipse cx="88" cy="104" rx="25" ry="16" fill="#FFF3DF"/>
          <g class="eyes-open"><ellipse cx="64" cy="84" rx="8" ry="10" fill="#33263B"/><ellipse cx="112" cy="84" rx="8" ry="10" fill="#33263B"/><circle cx="61" cy="80" r="3" fill="#fff"/><circle cx="109" cy="80" r="3" fill="#fff"/></g>
          ${eyesClosed(64, 112, 84, '#33263B', 8)}
          <path d="M83 95h10l-5 6z" fill="#D9604C" stroke="#D9604C" stroke-width="2" stroke-linejoin="round"/>
          <path class="mouth" d="M78 105q5 6 10 0 5 6 10 0" fill="none" stroke="#33263B" stroke-width="3" stroke-linecap="round"/>
        </g>
        <path d="M22 88l18 3M22 102l18-3M154 88l-18 3M154 102l-18-3" stroke="#FFF3DF" stroke-width="2.500" stroke-linecap="round"/>
      </g>
    </g>`
  },
  loup: {
    nom: 'Loustic, le loup malin',
    svg: `
    <path class="tail" d="M66 184C40 196 14 182 12 150c10 6 14 4 18-4 12 16 20 26 42 24z" fill="#5C6B8A"/><path class="tail" d="M12 150c10 6 14 4 18-4 5 8 9 13 13 17-12 6-24 2-31-13z" fill="#EEF1F6"/>
    <g class="leg l"><rect x="60" y="176" width="22" height="36" rx="10" fill="#5C6B8A"/><rect x="55" y="200" width="30" height="14" rx="7" fill="#EEF1F6"/></g>
    <g class="leg r"><rect x="94" y="176" width="22" height="36" rx="10" fill="#5C6B8A"/><rect x="91" y="200" width="30" height="14" rx="7" fill="#EEF1F6"/></g>
    <g class="upper">
      <g class="arm r"><path d="M116 142Q144 156 166 138" fill="none" stroke="#C94F3D" stroke-width="16" stroke-linecap="round"/>${SIGN}<circle cx="170" cy="136" r="10" fill="#7B8BAB"/></g>
      <path d="M62 128q26-12 52 0 12 8 12 32v22q0 8-8 8H58q-8 0-8-8v-22q0-24 12-32z" fill="#D95F4B"/>
      <path d="M88 124v66" stroke="#A63E2F" stroke-width="3"/><path d="M60 164h18v14H60zM98 164h18v14H98z" fill="#C04A39"/>
      <path d="M77 134v16M99 134v16" stroke="#FFF3DF" stroke-width="3" stroke-linecap="round"/>
      <g class="arm l"><path d="M60 142Q46 152 44 166" fill="none" stroke="#C94F3D" stroke-width="16" stroke-linecap="round"/><circle cx="43" cy="172" r="10" fill="#7B8BAB"/></g>
      <g class="head">
        <path d="M38 74 30 16q0-5 5-3l34 27zM138 74l8-58q0-5-5-3l-34 27z" fill="#5C6B8A"/><path d="M43 52l-4-26 18 16zM133 52l4-26-18 16z" fill="#F2B8B0"/>
        <path d="M88 34c30 0 48 14 52 38l16 14-14 4 8 14-18 1c-8 13-24 23-44 25-20-2-36-12-44-25l-18-1 8-14-14-4 16-14c4-24 22-38 52-38z" fill="#7B8BAB"/>
        <path d="M82 36h12l-2 24q-4 5-8 0z" fill="#5C6B8A"/>
        <g class="face">
          <path d="M88 82c16-2 34 0 40 12-6 18-22 32-40 34-18-2-34-16-40-34 6-12 24-14 40-12z" fill="#EEF1F6"/>
          <g class="eyes-open"><path d="M52 74q12-5 24 6-2 11-12 11T52 74zM124 74q-12-5-24 6 2 11 12 11t12-17z" fill="#FFF6D8"/><circle cx="66" cy="82" r="5" fill="#2A3048"/><circle cx="110" cy="82" r="5" fill="#2A3048"/><circle cx="64.500" cy="80" r="1.700" fill="#fff"/><circle cx="108.500" cy="80" r="1.700" fill="#fff"/></g>
          ${eyesClosed(64, 112, 82, '#2A3048', 8)}
          <path d="M50 68q12-5 26 5M126 58q-12-4-25 7" fill="none" stroke="#3B4663" stroke-width="5" stroke-linecap="round"/>
          <path d="M79 91q9-4 18 0-1 9-9 11-8-2-9-11z" fill="#2A3048"/>
          <path class="mouth" d="M74 110q18 9 33-6" fill="none" stroke="#2A3048" stroke-width="3.500" stroke-linecap="round"/><path d="M97 111l3.500 6 3-9z" fill="#fff" stroke="#2A3048" stroke-width="1.500" stroke-linejoin="round"/>
        </g>
      </g>
    </g>`
  },
  oiseau: {
    nom: 'Turbo, l’oiseau coureur', vitesse: 230,
    svg: `
    <g class="leg l"><path d="M76 170v28" stroke="#E08A2B" stroke-width="7" stroke-linecap="round"/><path d="M58 205q0-11 12-11h12q5 0 5 6v8H58z" fill="#2F6FD0"/><rect x="56" y="207" width="32" height="7" rx="3.500" fill="#fff"/><path d="M68 199l5 5M74 197l5 5" stroke="#fff" stroke-width="2"/></g>
    <g class="leg r"><path d="M102 170v28" stroke="#E08A2B" stroke-width="7" stroke-linecap="round"/><path d="M118 205q0-11-12-11H96q-5 0-5 6v8h27z" fill="#2F6FD0"/><rect x="90" y="207" width="32" height="7" rx="3.500" fill="#fff"/><path d="M108 199l-5 5M102 197l-5 5" stroke="#fff" stroke-width="2"/></g>
    <g class="upper">
      <path class="tail" d="M50 150 18 138l16 18-20 4 26 12z" fill="#D8452F"/>
      <g class="arm r"><path d="M124 132Q146 150 168 134" fill="none" stroke="#D8452F" stroke-width="17" stroke-linecap="round"/>${SIGN}<path d="M160 128q12-6 20 4-2 12-14 12z" fill="#F0654A"/></g>
      <ellipse cx="88" cy="118" rx="54" ry="60" fill="#F0654A"/>
      <path d="M88 122c22 0 36 12 36 28s-16 28-36 28-36-12-36-28 14-28 36-28z" fill="#FFE3B8"/>
      <g class="arm l"><path d="M44 116q-20 14-18 40 20-2 32-20z" fill="#D8452F"/></g>
      <g class="head">
        <g class="antenna"><path d="M84 60Q74 38 60 40q12 4 14 22zM90 58q0-24-10-32 18 6 18 32zM96 60q8-18 22-18-12 6-14 20z" fill="#D8452F"/></g>
        <path d="M39 90q49-20 98 0l-2-13q-47-20-94 0z" fill="#fff"/><path d="M42 82q46-19 92 0" stroke="#2F6FD0" stroke-width="4" fill="none"/>
        <path d="M41 82 22 74l4 12-12 6 26-2z" fill="#fff"/>
        <g class="face">
          <g class="eyes-open"><ellipse cx="70" cy="104" rx="12" ry="13" fill="#fff"/><ellipse cx="106" cy="104" rx="12" ry="13" fill="#fff"/><circle cx="73" cy="105" r="6.500" fill="#33263B"/><circle cx="103" cy="105" r="6.500" fill="#33263B"/><circle cx="71" cy="102" r="2.200" fill="#fff"/><circle cx="101" cy="102" r="2.200" fill="#fff"/></g>
          ${eyesClosed(70, 106, 104, '#33263B', 9)}
          <path d="M76 116q12-7 24 0-3 7-12 9-9-2-12-9z" fill="#FFB52E"/><path class="mouth" d="M80 121q8 5 16 0-2 9-8 9t-8-9z" fill="#E08A2B"/>
          <ellipse cx="55" cy="117" rx="6" ry="4" fill="#FFB9A3"/><ellipse cx="121" cy="117" rx="6" ry="4" fill="#FFB9A3"/>
        </g>
      </g>
    </g>`
  },
  ver: {
    nom: 'Siroco, le ver des sables',
    svg: `
    <path d="M12 214q8-18 28-18 20-14 48-12 30-2 48 12 20 0 28 18z" fill="#E9C27E"/>
    <g class="upper">
      <path class="tail" d="M140 206q22-2 24-22 1-10 9-12 4 24-9 36-10 8-24 6z" fill="#C98A48"/>
      <g class="arm r"><path d="M124 146Q146 156 168 137" fill="none" stroke="#C98A48" stroke-width="13" stroke-linecap="round"/>${SIGN}<circle cx="170" cy="136" r="9" fill="#DDA562"/></g>
      <g><ellipse cx="88" cy="192" rx="52" ry="20" fill="#C98A48"/><ellipse cx="88" cy="186" rx="50" ry="19" fill="#DDA562"/><ellipse cx="88" cy="172" rx="47" ry="19" fill="#C98A48"/><ellipse cx="88" cy="166" rx="46" ry="18" fill="#DDA562"/><ellipse cx="88" cy="152" rx="44" ry="19" fill="#C98A48"/><ellipse cx="88" cy="146" rx="43" ry="18" fill="#DDA562"/>
      <path d="M66 190q22 9 44 0M68 170q20 8 40 0M70 151q18 7 36 0" fill="none" stroke="#F3D29B" stroke-width="7" stroke-linecap="round"/></g>
      <g class="arm l"><path d="M50 146Q36 154 32 168" fill="none" stroke="#C98A48" stroke-width="13" stroke-linecap="round"/><circle cx="31" cy="172" r="9" fill="#DDA562"/></g>
      <path d="M44 126q44 24 88 0l3 13q-47 25-94 0z" fill="#7A4FA3"/><path d="M58 139l-16 27 17-3 7 10 8-28z" fill="#653D8C"/>
      <g class="head">
        <ellipse cx="88" cy="84" rx="55" ry="52" fill="#DDA562"/>
        <path d="M44 53q44-22 88 0" fill="none" stroke="#C98A48" stroke-width="5" stroke-linecap="round"/>
        <g class="antenna"><path d="M35 66Q88 34 141 66" fill="none" stroke="#5A3A26" stroke-width="9"/><g stroke="#5A3A26" stroke-width="5"><circle cx="66" cy="48" r="17" fill="#7FD0D8"/><circle cx="110" cy="48" r="17" fill="#7FD0D8"/></g><path d="M56 45q4-8 11-8M100 45q4-8 11-8" stroke="#E4FAFB" stroke-width="4" stroke-linecap="round" fill="none"/></g>
        <g class="face">
          <g class="eyes-open"><circle cx="68" cy="84" r="11" fill="#fff"/><circle cx="108" cy="84" r="11" fill="#fff"/><circle cx="70" cy="85" r="6" fill="#33263B"/><circle cx="106" cy="85" r="6" fill="#33263B"/><circle cx="68" cy="82" r="2" fill="#fff"/><circle cx="104" cy="82" r="2" fill="#fff"/></g>
          ${eyesClosed(68, 108, 84, '#33263B', 9)}
          <ellipse cx="50" cy="102" rx="7" ry="4.500" fill="#F08A6B" opacity=".8"/><ellipse cx="126" cy="102" rx="7" ry="4.500" fill="#F08A6B" opacity=".8"/>
          <g class="mouth"><path d="M62 101q26 8 52 0-2 24-26 24t-26-24z" fill="#6B2B2B"/><path d="M75 119q13-9 26 0-5 6-13 6t-13-6z" fill="#F08A7E"/><path d="M78 104h9.500v8q0 2-2 2h-5.500q-2 0-2-2zM88.500 104H98v8q0 2-2 2h-5.500q-2 0-2-2z" fill="#fff"/></g>
        </g>
      </g>
    </g>
    <g class="leg l"><path d="M28 214q4-16 20-15 14-2 22 6 12 0 16 9z" fill="#F3D29B"/></g>
    <g class="leg r"><path d="M84 214q6-12 20-11 10-8 24-3 14 0 20 14z" fill="#F3D29B"/></g>`
  }
};
window.skinSVG = id => `<svg viewBox="0 0 210 220" aria-hidden="true"><g class="rig">${SKINS[id].svg}</g></svg>`;
