// AI NOTICE: Read AGENTS.md before making any changes.
// === Module: src/telemetry.js ===
function gaugeSvg(id, c1, c2) {
  /* 220° arc, open at the bottom; dash length is a fraction of ARC_LEN */
  const d = 'M49.79 152.83 A96 96 0 1 1 230.21 152.83';
  return `
<svg viewBox="32 10 216 158" class="gsvg" aria-hidden="true">
  <defs><linearGradient id="${id}" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
  <path d="${d}" fill="none" stroke="#dbe3f0" stroke-width="22" stroke-linecap="round"/>
  <path data-r="${id}Arc" d="${d}" fill="none" stroke="url(#${id})" stroke-width="22" stroke-linecap="round" stroke-dasharray="0 1000"/>
</svg>`;
}

function fanSvg() {
  const blade = '<path d="M0 -4 C 4 -24, 22 -28, 30 -16 C 31 -6, 15 -3, 6 -1 Z"/>';
  const blades = [0, 1, 2, 3, 4].map(n => `<g transform="rotate(${n * 72})">${blade}</g>`).join('');
  return `
<svg viewBox="-55 -55 110 110" class="fansvg" aria-hidden="true">
  <defs>
    <radialGradient id="gFanWell" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#122a54"/>
      <stop offset="75%" stop-color="#08142a"/>
      <stop offset="100%" stop-color="#030814"/>
    </radialGradient>
    <filter id="fFanGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <circle r="50" fill="url(#gFanWell)"/>
  <circle r="50" fill="none" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
  <circle r="46" fill="none" stroke="#0091ff" stroke-width="3" opacity="0.85" filter="url(#fFanGlow)"/>
  <circle r="41" fill="none" stroke="#00d4ff" stroke-width="1.8" stroke-dasharray="4 6" opacity="0.5"/>
  <g class="fanrot" data-r="fanRot" fill="#3ea1ff">
    ${blades}
    <circle r="7" fill="#cfe6ff" stroke="#1d78ff" stroke-width="1"/>
    <circle r="2.5" fill="#0f2c63"/>
  </g>
</svg>`;
}
