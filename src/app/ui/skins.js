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
  }
};
window.skinSVG = id => `<svg viewBox="0 0 210 220" aria-hidden="true"><g class="rig">${SKINS[id].svg}</g></svg>`;
