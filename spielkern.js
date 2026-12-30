// Spielkern der Kekswelt (24.12.2026): was jedes neue Spiel haben MUSS (Regel von Tea), steckt hier fertig drin:
// Überschrift, die drei Sprachen, „Zur Karte“, „Zurück ins Zimmer“, Ton-Knopf, Zähler für Kekse, Bonbons und Lollis,
// zeigende Hand, Konfetti und am Ende die Knöpfe „zurück“ und „nochmal“. Vollbild kommt aus vollbild.js (am Ende der Seite einbinden).
// Benutzung: siehe basketball/index.html
function SpielKern(o) {
  const T = {
    de: { zurueck: 'Zurück ins Zimmer', karte: 'Zur Karte', sprache: 'Sprache', nochmal: 'Nochmal spielen', ton: 'Ton' },
    en: { zurueck: 'Back to the room', karte: 'To the map', sprache: 'Language', nochmal: 'Play again', ton: 'Sound' },
    el: { zurueck: 'Πίσω στο δωμάτιο', karte: 'Στον χάρτη', sprache: 'Γλώσσα', nochmal: 'Παίξε ξανά', ton: 'Ήχος' } };
  const stil = document.createElement('style');
  stil.textContent = `
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "Segoe UI", system-ui, sans-serif; color: #2b2340; min-height: 100vh; background: linear-gradient(180deg, #f5eefc 0%, #e3f6f4 100%); }
  header { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 10px 14px; }
  header img { width: 48px; height: 48px; border-radius: 50%; border: 3px solid #2bb3b1; object-fit: cover; object-position: 50% 30%; background: #fff; }
  h1 { margin: 0; font-size: 1.4rem; color: #7049b8; }
  .rechts { margin-left: auto; display: flex; gap: 6px; align-items: center; flex-wrap: wrap; } .sprache { display: flex; gap: 4px; }
  .sprache button { border: 1px solid #ddd0ea; background: #fff; border-radius: 999px; padding: 5px 10px; font: inherit; font-weight: 700; cursor: pointer; }
  .sprache button[aria-pressed="true"] { background: #7049b8; color: #fff; border-color: #7049b8; }
  .knopf { font-weight: 700; font-size: .9rem; text-decoration: none; border-radius: 999px; padding: 7px 14px; background: #2bb3b1; color: #fff; } .knopf.karte { background: #7049b8; }
  .aussen { padding: 4px 14px 18px; }
  .buehne { position: relative; width: 100%; max-width: min(1250px, max(420px, calc((100vh - 100px) * 16 / 9))); margin: 0 auto; aspect-ratio: 16 / 9; border-radius: 18px; overflow: hidden;
            box-shadow: 0 0 0 4px #fff, 0 8px 26px rgba(112, 73, 184, .25); touch-action: none; user-select: none; -webkit-user-select: none; background: center / cover no-repeat; }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: pointer; }
  .ton { position: absolute; left: 1.2%; bottom: 2%; z-index: 2; width: clamp(34px, 5vw, 66px); aspect-ratio: 1; border-radius: 50%; border: 3px solid #fff; background: rgba(255, 255, 255, .8); cursor: pointer; padding: 0; display: grid; place-items: center; box-shadow: 0 3px 8px rgba(0, 0, 0, .25); }
  .ton svg { width: 72%; pointer-events: none; } .ton[aria-pressed="false"] .an, .ton[aria-pressed="true"] .aus { display: none; }
  .ende { position: absolute; top: 84%; transform: translate(-50%, -50%); width: 11%; aspect-ratio: 1; border-radius: 50%; border: 5px solid #fff; padding: 0; z-index: 3; cursor: pointer; display: none; place-items: center; box-shadow: 0 6px 18px rgba(0, 0, 0, .35); }
  .ende.da { display: grid; } .ende svg { width: 60%; pointer-events: none; }
  .runden { position: absolute; left: 1.5%; top: 11.2%; z-index: 2; display: flex; gap: clamp(3px, .5vw, 7px); padding: clamp(2px, .4vw, 5px); border-radius: 999px; background: rgba(255, 255, 255, .88); }
  .runden button { width: clamp(30px, 4vw, 54px); aspect-ratio: 1; border-radius: 50%; border: 3px solid #cfc3e6; background: #fff; color: #7049b8; font: 800 clamp(.85rem, 1.7vw, 1.45rem) "Segoe UI", system-ui, sans-serif; padding: 0; cursor: pointer; line-height: 1; }
  .runden button.fertig { background: #ffc928; border-color: #e59a14; color: #6b3d00; } .runden button[aria-current="true"] { background: #7049b8; border-color: #7049b8; color: #fff; }
  #heim { left: 41%; background: radial-gradient(circle at 35% 30%, #6fe0dc, #1f9a98); } #nochmal { left: 59%; background: radial-gradient(circle at 35% 30%, #ff9fd0, #e0438f); }
  @media (max-height: 480px) { header { padding: 3px 12px; } header img { width: 28px; height: 28px; border-width: 2px; } h1 { font-size: 1rem; } .sprache button { padding: 2px 8px; font-size: .8rem; }
    .knopf { padding: 4px 10px; font-size: .8rem; } .aussen { padding: 2px 10px 4px; } .buehne { max-width: calc((100vh - 48px) * 16 / 9); max-width: calc((100dvh - 48px) * 16 / 9); border-radius: 12px; } }
  :focus-visible { outline: 4px solid #ffd84a; outline-offset: 2px; }`;
  document.head.appendChild(stil);
  document.body.insertAdjacentHTML('afterbegin', `
<header><img src="${o.bild}" alt=""><h1 id="titel"></h1><div class="rechts">
  <div class="sprache" role="group" id="sprachgruppe"><button data-sprache="de">DE</button><button data-sprache="en">EN</button><button data-sprache="el">ΕΛ</button></div>
  <a class="knopf karte" id="karte" href="../#${o.haus}"></a><a class="knopf" id="zurueck" href="../haus/#${o.haus}"></a></div></header>
<div class="aussen"><div class="buehne" id="buehne"><canvas id="leinwand" role="img" tabindex="0"></canvas>
  <button class="ton" id="ton"><svg viewBox="0 0 24 24"><path d="M3 9 h4 l5 -4 v14 l-5 -4 h-4Z" fill="#7049b8"/><path class="an" d="M15 9 q2.5 3 0 6 M18 6.5 q4.5 5.5 0 11" stroke="#7049b8" stroke-width="2" fill="none" stroke-linecap="round"/><path class="aus" d="M15.5 9 l6 6 M21.5 9 l-6 6" stroke="#e0438f" stroke-width="2.4" stroke-linecap="round"/></svg></button>
  <button class="ende" id="heim"><svg viewBox="0 0 24 24"><path d="M11 5 L4 12 L11 19 M4.5 12 H20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  <button class="ende" id="nochmal"><svg viewBox="0 0 24 24"><path d="M19 12 a7 7 0 1 1 -2.2 -5.1" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M20 2.5 v6 h-6Z" fill="#fff"/></svg></button>
</div></div>`);
  const $ = (id) => document.getElementById(id), W = 1600, H = 900, leinwand = $('leinwand'), g = leinwand.getContext('2d', { alpha: false });
  $('buehne').style.backgroundImage = `url(${o.hinten})`;

  { const ordner = location.pathname.split('/').slice(-2)[0], l = (() => { try { return JSON.parse(localStorage.getItem('kekswelt-geoeffnet')) || []; } catch (e) { return []; } })(); if (!l.includes(ordner)) { l.push(ordner); localStorage.setItem('kekswelt-geoeffnet', JSON.stringify(l)); } }   // geöffnete Spiele stehen im Zimmer auf der Kommode (Tea, 26.12.2026)

  // ---------- Sprache ----------
  let sprache = localStorage.getItem('kekswelt-sprache') || 'de';
  function texte() {
    const t = T[sprache]; document.documentElement.lang = sprache; document.title = o.titel[sprache] + ' · Kikis Kekswelt';
    $('titel').textContent = o.titel[sprache]; $('zurueck').textContent = t.zurueck; $('karte').textContent = t.karte;
    [['sprachgruppe', t.sprache], ['leinwand', o.spiel[sprache]], ['ton', t.ton], ['heim', t.zurueck], ['nochmal', t.nochmal]].forEach(([i, s]) => $(i).setAttribute('aria-label', s));
    document.querySelectorAll('[data-sprache]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.sprache === sprache));
  }
  $('sprachgruppe').addEventListener('click', (e) => { const b = e.target.closest('[data-sprache]'); if (b) { sprache = b.dataset.sprache; localStorage.setItem('kekswelt-sprache', sprache); texte(); } });
  texte();

  // ---------- Töne (selbst erzeugt) ----------
  let ton = null, tonDa = localStorage.getItem('kekswelt-ton') !== 'aus';
  const tonAn = () => { if (!ton) { try { ton = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ton = null; } } if (ton && ton.state === 'suspended') ton.resume(); };
  function klang(freq, dauer, art = 'sine', laut = .15, bis = null, start = 0) {
    if (!ton || !tonDa) return;
    const t = ton.currentTime + start, s = ton.createOscillator(), l = ton.createGain(); s.type = art; s.frequency.setValueAtTime(freq, t); if (bis) s.frequency.exponentialRampToValueAtTime(bis, t + dauer);
    l.gain.setValueAtTime(laut, t); l.gain.exponentialRampToValueAtTime(.001, t + dauer); s.connect(l).connect(ton.destination); s.start(t); s.stop(t + dauer + .02);
  }
  function rauschen(dauer, freq, laut = .4) {
    if (!ton || !tonDa) return;
    const n = Math.floor(ton.sampleRate * dauer), p = ton.createBuffer(1, n, ton.sampleRate), d = p.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    const q = ton.createBufferSource(), f = ton.createBiquadFilter(), l = ton.createGain(); q.buffer = p; f.type = 'bandpass'; f.frequency.value = freq; l.gain.value = laut; q.connect(f).connect(l).connect(ton.destination); q.start();
  }
  const fanfare = () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => klang(f, .3, 'triangle', .13, null, i * .11));
  $('ton').setAttribute('aria-pressed', tonDa);
  $('ton').addEventListener('click', () => { tonDa = !tonDa; localStorage.setItem('kekswelt-ton', tonDa ? 'an' : 'aus'); $('ton').setAttribute('aria-pressed', tonDa); tonAn(); klang(880, .15); });

  // ---------- Größe ----------
  let massstab = 1;
// Leicht für kleine Laptops (26.12.2026): das Hintergrundbild wird einmal passend verkleinert, große Flächen werden bei langsamen Rechnern etwas gröber gemalt.
  let feiner = +(localStorage.getItem('kekswelt-feiner') || 1);
  function groesse() { const r = $('buehne').getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), voll = Math.round(r.width * d), b = Math.max(1, Math.round(Math.max(Math.min(voll, 900), voll * feiner))), h = Math.max(1, Math.round(b * r.height / (r.width || 1))); if (leinwand.width !== b || leinwand.height !== h) { leinwand.width = b; leinwand.height = h; hinten.alt = ''; ebenen.clear(); tuecher.clear(); } massstab = b / W; }
  const hinten = { alt: '', url: '', bild: null, tuch: document.createElement('canvas') }, ebenen = new Map();
  function hintenMalen() {
    const url = $('buehne').style.backgroundImage; if (url !== hinten.url) { hinten.url = url; hinten.bild = new Image(); hinten.bild.src = url.slice(4, -1).replace(/["']/g, ''); hinten.alt = ''; }
    const q = hinten.bild, t = hinten.tuch, da = q && q.complete && q.naturalWidth > 0; if (!da) { g.fillStyle = '#d9ecf5'; g.fillRect(0, 0, leinwand.width, leinwand.height); return; }
    if (!hinten.alt) { hinten.alt = 'ja'; ebenen.clear(); t.width = leinwand.width; t.height = leinwand.height; const c = t.getContext('2d', { alpha: false }), f = Math.max(t.width / q.naturalWidth, t.height / q.naturalHeight), w = q.naturalWidth * f, h = q.naturalHeight * f; c.imageSmoothingQuality = 'high'; c.drawImage(q, (t.width - w) / 2, (t.height - h) / 2, w, h); }
    g.drawImage(t, 0, 0);
  }
  // großes gemaltes Bild (1600 breit oder mehr) einmal passend verkleinern und dann 1:1 hinlegen: viel schneller als jedes Mal verkleinern
  const tuecher = new Map();
  function tuch(q, x = 0, y0 = 0, y1 = H) {
    const k = massstab, o = Math.floor(y0 * k); let t = tuecher.get(q); if (!t) { t = document.createElement('canvas'); t.width = Math.ceil(q.width * k); t.height = Math.ceil(y1 * k) - o; const c = t.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(q, 0, -o, q.width * k, q.height * k); if (tuecher.size > 6) tuecher.clear(); tuecher.set(q, t); }
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(t, Math.round(x * k), o); g.restore();
  }
  // Ebene, die nicht in jedem Bild neu gemalt wird (Hintergrund und Mitte): K.ebene('name', () => malen, .08) muss als Erstes in malen stehen
  function ebene(name, malen, abstand = .08) {
    let e = ebenen.get(name); if (!e) { ebenen.clear(); e = { tuch: document.createElement('canvas'), zeit: -9 }; e.tuch.width = leinwand.width; e.tuch.height = leinwand.height; e.c = e.tuch.getContext('2d', { alpha: false }); ebenen.set(name, e); }
    if (Math.abs(K.zeit - e.zeit) >= abstand) { e.zeit = K.zeit; malen(); e.c.drawImage(leinwand, 0, 0); } else { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(e.tuch, 0, 0); g.restore(); }
  }
  addEventListener('resize', groesse); groesse();

  // ---------- Süßes: Kekse, Bonbons, Lollis (die Währung der Kekswelt) ----------
  if (localStorage.getItem('kekswelt-waehrung-stand') !== '3') { localStorage.setItem('kekswelt-bonbons', 0); localStorage.setItem('kekswelt-lollis', 0); localStorage.setItem('kekswelt-waehrung-stand', '3'); }
  const FACH = { keks: 'kekswelt-kekse', bonbon: 'kekswelt-bonbons', lolli: 'kekswelt-lollis' }, HOECHSTENS = { keks: 999, bonbon: Infinity, lolli: Infinity }, lesen = (a) => Math.min(HOECHSTENS[a], +(localStorage.getItem(FACH[a]) || 0));   // bei 999 Keksen ist Schluss (Tea, 30.12.2026)
  const ORT = { keks: { x: 1124, y: 52 }, bonbon: { x: 1296, y: 52 }, lolli: { x: 1452, y: 52 } }, zahl = {}, huepf = {}, suesses = [];
  for (const a in FACH) { zahl[a] = lesen(a); huepf[a] = 0; }
  function raus(x, y, art) {   // gleich gespeichert, auch wenn man sofort weggeht
    localStorage.setItem(FACH[art], Math.min(HOECHSTENS[art], lesen(art) + 1));
    suesses.push({ x, y, art, vx: (Math.random() - .5) * 260, vy: -300 - Math.random() * 120, t: 0, dreh: Math.random() * 6 });
  }
  function bonbon(x, y, s, f, d = 0) {
    g.save(); g.translate(x, y); g.rotate(d); g.scale(s, s); g.fillStyle = f; g.beginPath(); g.moveTo(-14, 0); g.lineTo(-26, -10); g.lineTo(-26, 10); g.closePath(); g.moveTo(14, 0); g.lineTo(26, -10); g.lineTo(26, 10); g.closePath(); g.fill();
    g.beginPath(); g.arc(0, 0, 15, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 9, -Math.PI * .9, -Math.PI * .1); g.stroke(); g.restore();
  }
  function lolli(x, y, s, d = 0) {
    g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#fff'; g.fillRect(-2.5, 8, 5, 30); const f = ['#ff6fb8', '#fff', '#2bb3b1', '#fff'];
    for (let k = 0; k < 8; k++) { g.beginPath(); g.moveTo(0, -6); g.arc(0, -6, 18, k * Math.PI / 4 + d, (k + 1) * Math.PI / 4 + d); g.closePath(); g.fillStyle = f[k % 4]; g.fill(); }
    g.strokeStyle = '#ff6fb8'; g.lineWidth = 2; g.beginPath(); g.arc(0, -6, 18, 0, 7); g.stroke(); g.restore();
  }
  function keks(x, y, s, d = 0) {
    g.save(); g.translate(x, y); g.rotate(d); g.scale(s, s); g.fillStyle = '#e2a85f'; g.strokeStyle = '#b5762f'; g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, 21, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#5b3420'; [[-8, -8], [7, -10], [11, 5], [-3, 3], [-11, 8], [3, 13]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 3.6, 0, 7); g.fill(); }); g.restore();
  }
  const suess = (k, s) => k.art === 'keks' ? keks(k.x, k.y, s, k.dreh) : k.art === 'lolli' ? lolli(k.x, k.y, s, k.dreh) : bonbon(k.x, k.y, s, '#ff6fb8', k.dreh);

  // ---------- Konfetti, Hand, Anzeige ----------
  const konfetti = [], FARBEN = ['#ff6fb8', '#ffd23f', '#2bb3b1', '#9a6bf0', '#ff8a5c', '#7ad97a', '#ffffff', '#2f8ee0'];
  function konfettiRegen(x, y, n, kraft = 1) {
    for (let i = 0; i < n && konfetti.length < 500; i++) { const w = Math.random() * 6.3, v = (60 + Math.random() * 260) * kraft; konfetti.push({ x, y, vx: Math.cos(w) * v, vy: Math.sin(w) * v - 120 * kraft, rot: Math.random() * 6, vr: (Math.random() - .5) * 12, farbe: FARBEN[i % 8], b: 7 + Math.random() * 7, h: 4 + Math.random() * 4, leben: 2.5 + Math.random() * 1.5 }); }
  }
  function hand(x, y) {   // zeigt, wohin man tippen kann
    const d = (Math.sin(K.zeit * 5) + 1) * 13; g.save(); g.translate(x + 6 + d * .5, y + 6 + d); g.rotate(-.35); g.lineJoin = 'round'; g.fillStyle = '#fff'; g.strokeStyle = '#2b2340'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(11, -14, 22, 0); g.lineTo(22, 46); g.lineTo(62, 56); g.quadraticCurveTo(80, 62, 76, 82); g.lineTo(66, 118); g.lineTo(14, 118); g.lineTo(-18, 78); g.quadraticCurveTo(-22, 62, -4, 66); g.lineTo(0, 70); g.closePath(); g.fill(); g.stroke();
    g.lineWidth = 4; g.beginPath(); g.moveTo(38, 52); g.lineTo(38, 72); g.moveTo(54, 56); g.lineTo(54, 74); g.stroke(); g.restore();
  }
  function pille(x, y, b) { g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.roundRect(x, y, b, 68, 34); g.fill(); }
  function zaehler() {
    pille(1086, 18, 490); keks(ORT.keks.x, ORT.keks.y, 1.05 + huepf.keks * .35); bonbon(ORT.bonbon.x, ORT.bonbon.y, 1.05 + huepf.bonbon * .35, '#ff6fb8'); lolli(ORT.lolli.x, ORT.lolli.y + 4, .95 + huepf.lolli * .35);
    g.font = '800 38px "Segoe UI", system-ui, sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#7049b8'; for (const a in ORT) g.fillText(zahl[a], ORT[a].x + 34, 54);
  }

  // ---------- Ablauf ----------
  let letzte = performance.now(), schrittF, malenF; const messung = [];
  function runde(jetzt) {
    const roh = Math.max(0, Math.min(.2, (jetzt - letzte) / 1000)), dt = Math.min(.05, roh);   // nie negativ: sonst blieb ein Spiel manchmal gleich beim Öffnen stehen (26.12.2026)
    letzte = jetzt; const teile = Math.max(1, Math.ceil(roh / .034)); for (let q = 0; q < teile; q++) { K.zeit += roh / teile; schrittF(roh / teile); }   // auch auf langsamen Laptops in echter Geschwindigkeit
    if (roh > 0 && roh < .2) { messung.push(roh); if (messung.length >= 30) { const m = messung.sort((a, b) => a - b)[15]; messung.length = 0; if (m > .024 && feiner > .55) { feiner = Math.round((feiner - .15) * 100) / 100; localStorage.setItem('kekswelt-feiner', feiner); groesse(); } } }
    for (let i = suesses.length - 1; i >= 0; i--) {
      const k = suesses[i]; k.t += dt; k.dreh += dt * 5;
      if (k.t < .7) { k.vy += 800 * dt; k.x += k.vx * dt; k.y += k.vy * dt; continue; }
      const z = ORT[k.art], f = Math.min(1, dt * 7); k.x += (z.x - k.x) * f; k.y += (z.y - k.y) * f;
      if (Math.hypot(z.x - k.x, z.y - k.y) < 14) { suesses.splice(i, 1); zahl[k.art] = Math.min(HOECHSTENS[k.art], zahl[k.art] + 1); huepf[k.art] = 1; klang(1568, .1, 'sine', .07); }
    }
    for (const a in huepf) huepf[a] = Math.max(0, huepf[a] - dt * 4);
    for (let i = konfetti.length - 1; i >= 0; i--) { const k = konfetti[i]; k.vx *= .985; k.vy = Math.min(k.vy + 380 * dt, 170); k.x += (k.vx + Math.sin(K.zeit * 4 + i) * 30) * dt; k.y += k.vy * dt; k.rot += k.vr * dt; k.leben -= dt; if (k.leben <= 0 || k.y > H + 20) konfetti.splice(i, 1); }
    g.setTransform(1, 0, 0, 1, 0, 0); hintenMalen(); g.setTransform(massstab, 0, 0, massstab, 0, 0); malenF(); zaehler(); suesses.forEach((k) => suess(k, k.art === 'keks' ? 1.1 : 1.5));
    rundenZeigen(); konfetti.forEach((k) => { g.save(); g.translate(k.x, k.y); g.rotate(k.rot); g.globalAlpha = Math.min(1, k.leben); g.fillStyle = k.farbe; g.fillRect(-k.b / 2, -k.h / 2, k.b, k.h); g.restore(); });
    requestAnimationFrame(runde);
  }
  $('heim').addEventListener('click', () => { location.href = $('zurueck').href; });
  // Regel von Tea (25.12.2026): In jedem Spiel gibt es Knöpfe 1, 2, 3 …, mit denen man direkt zu einer Runde springt und keine zweimal spielen muss.
  //   K.runden({ anzahl: () => 3, aktiv: () => runde, fertig: (i) => i < runde, gehe: (i) => … })
  let rundenF = null, rundenAlt = '', rundenBox = null;
  function rundenZeigen() {
    if (!rundenF) return; const n = rundenF.anzahl(), a = rundenF.aktiv(), f = Array.from({ length: n }, (_, i) => !!rundenF.fertig(i)), jetzt = [n, a, f, sprache].join(); if (jetzt === rundenAlt) return; rundenAlt = jetzt;
    if (!rundenBox) { rundenBox = document.createElement('div'); rundenBox.className = 'runden'; $('buehne').appendChild(rundenBox); }
    while (rundenBox.children.length > n) rundenBox.lastChild.remove(); while (rundenBox.children.length < n) { const i = rundenBox.children.length, b = document.createElement('button'); b.textContent = i + 1; b.addEventListener('click', () => { tonAn(); K.ende(false); klang(520, .12, 'triangle', .1, 780); rundenF.gehe(i); b.blur(); }); rundenBox.appendChild(b); }
    [...rundenBox.children].forEach((b, i) => { b.classList.toggle('fertig', f[i]); b.setAttribute('aria-current', i === a); b.setAttribute('aria-label', { de: 'Spiel', en: 'Game', el: 'Παιχνίδι' }[sprache] + ' ' + (i + 1)); });
  }
  const K = { ebene, tuch, runden(r) { rundenF = r; }, g, W, H, zeit: 0, klang, rauschen, fanfare, raus, keks, bonbon, lolli, konfetti: konfettiRegen, hand, pille, unterwegs: () => suesses.length,
    bild(url) { const b = new Image(); b.src = url; b.da = () => b.complete && b.naturalWidth > 0; return b; },
    ende(an) { ['heim', 'nochmal'].forEach((n) => $(n).classList.toggle('da', an)); },
    start({ schritt, malen, tipp, nochmal }) {
      schrittF = schritt; malenF = malen;
      leinwand.addEventListener('pointerdown', (e) => { const r = leinwand.getBoundingClientRect(); tonAn(); tipp((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H); });
      addEventListener('keydown', (e) => { if (e.code === 'Space' && !e.target.closest('button, a')) { e.preventDefault(); tonAn(); tipp(W / 2, H * .4, true); } });
      $('nochmal').addEventListener('click', () => { tonAn(); K.ende(false); nochmal(); klang(880, .2, 'triangle', .1); });
      requestAnimationFrame(runde);
    } };
  return K;
}
