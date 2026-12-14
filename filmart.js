/* World Movie Atlas: drawings for entries with no free picture, picked from what the entry is. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    clap: h => `<rect x="62" y="62" width="96" height="58" rx="5" fill="#1a1205" stroke="hsl(${h} 50% 60%)" stroke-width="3"/><path d="M62 48l92-20 4 18-92 20z" fill="#fbf5f2" stroke="#1a1205" stroke-width="2"/><path d="M76 45l10 15M98 40l10 15M120 35l10 15" stroke="#1a1205" stroke-width="7"/><path d="M100 80v24l20-12z" fill="hsl(${h} 70% 55%)"/>`,
    reel: h => `<circle cx="110" cy="74" r="44" fill="hsl(${h} 15% 30%)" stroke="hsl(${h} 40% 65%)" stroke-width="4"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${110 + 24 * Math.cos(a * Math.PI / 180)}" cy="${74 + 24 * Math.sin(a * Math.PI / 180)}" r="10" fill="#120c0c"/>`).join("")}<circle cx="110" cy="74" r="6" fill="#f5c518"/>`,
    toy: h => `<circle cx="110" cy="62" r="26" fill="hsl(${h} 70% 60%)" stroke="#1a1205" stroke-width="3"/><circle cx="100" cy="58" r="4" fill="#1a1205"/><circle cx="120" cy="58" r="4" fill="#1a1205"/><path d="M98 72q12 10 24 0" stroke="#1a1205" stroke-width="3" fill="none"/><rect x="88" y="88" width="44" height="36" rx="10" fill="hsl(${(h + 60) % 360} 60% 50%)" stroke="#1a1205" stroke-width="3"/>`,
    mask: h => `<path d="M70 50q40-20 80 0q0 40-40 60q-40-20-40-60z" fill="hsl(${h} 60% 50%)" stroke="#1a1205" stroke-width="3"/><path d="M88 68q6-6 12 0M120 68q6-6 12 0" stroke="#1a1205" stroke-width="4" fill="none"/><path d="M96 88q14 10 28 0" stroke="#1a1205" stroke-width="4" fill="none"/>`,
    studio: h => `<rect x="62" y="56" width="96" height="62" fill="hsl(${h} 25% 30%)" stroke="hsl(${h} 40% 65%)" stroke-width="3"/><path d="M62 56l48-26 48 26z" fill="hsl(${h} 35% 40%)" stroke="hsl(${h} 40% 65%)" stroke-width="3"/><rect x="98" y="86" width="24" height="32" fill="#f5c518"/>`,
    tent: h => `<path d="M60 116l50-80 50 80z" fill="hsl(${h} 70% 50%)" stroke="#1a1205" stroke-width="3"/><path d="M110 36v80M85 116l25-40 25 40" stroke="#fbf5f2" stroke-width="3" fill="none"/><path d="M110 36l16-8v12z" fill="#f5c518"/>`,
    trophy: h => `<path d="M84 30h52v24q0 26-26 30q-26-4-26-30z" fill="#f5c518" stroke="#8a6a10" stroke-width="3"/><rect x="104" y="84" width="12" height="18" fill="#8a6a10"/><rect x="88" y="102" width="44" height="14" rx="3" fill="hsl(${h} 50% 40%)"/>`,
    star: h => `<polygon points="110,26 122,60 158,60 129,81 140,116 110,95 80,116 91,81 62,60 98,60" fill="#f5c518" stroke="#8a6a10" stroke-width="3" stroke-linejoin="round"/>`,
    camera: h => `<rect x="64" y="64" width="72" height="48" rx="6" fill="hsl(${h} 20% 30%)" stroke="hsl(${h} 40% 65%)" stroke-width="3"/><circle cx="82" cy="50" r="16" fill="none" stroke="hsl(${h} 40% 65%)" stroke-width="4"/><circle cx="116" cy="50" r="16" fill="none" stroke="hsl(${h} 40% 65%)" stroke-width="4"/><path d="M136 80l24-12v40l-24-12z" fill="hsl(${h} 40% 55%)"/>`,
    note: h => `<path d="M96 104V44l44-10v60" stroke="hsl(${h} 60% 65%)" stroke-width="6" fill="none"/><ellipse cx="86" cy="106" rx="14" ry="10" fill="hsl(${h} 60% 65%)"/><ellipse cx="130" cy="96" rx="14" ry="10" fill="hsl(${h} 60% 65%)"/>`,
    pen: h => `<path d="M80 120l8-30 50-50 22 22-50 50z" fill="hsl(${h} 60% 55%)" stroke="#1a1205" stroke-width="3" stroke-linejoin="round"/>`
  };
  function pick(k) { return ({ film: "clap", animated: "toy", series: "reel", character: "mask", genre: "reel", studio: "studio", festival: "tent", award: "trophy", actor: "star", director: "camera", writer: "pen", composer: "note", crew: "camera" })[k] || "clap"; }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#fbf5f2" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.FilmArt = { draw, E };
})();