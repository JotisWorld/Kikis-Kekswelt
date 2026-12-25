// Werfen mit der eigenen Hand (Spieler-Sicht, Tea 25.12.2026): Hand, Eimer, fliegende Wasserbomben, Spritzer und Tropfen am Bildschirm.
// Gemeinsam für die Wasserbomben-Spiele ab Spiel 3. Benutzung: siehe spiel-3.html
//   const B = Werfen(K, { landen(b) {…}, sonder: 'seife' });   B.tipp(x, y)  B.schritt(dt)  B.vorneMalen() …
function Werfen(K, { landen, sonder = 'gold', jede = 6 }) {
  const { g, W } = K, HAND = { x: 1130, y: 748 }, EIMER = { x: 1370, y: 905 }, BUNT = ['#ff5fae', '#2f8ee0', '#ff9a1f', '#9a6bf0', '#1fb5a8'];
  let schlange, bomben, tropfen, ringe, glas, wuerfe, inHand, handZiel, letzterWurf;
  function naechste() { const gold = wuerfe % jede === jede - 1; inHand = { gold, farbe: gold ? (sonder === 'seife' ? '#ffd3ec' : '#ffc21a') : BUNT[wuerfe % 5] }; }
  function neu() { schlange = []; bomben = []; tropfen = []; ringe = []; glas = []; wuerfe = 0; letzterWurf = -9; handZiel = { x: 700, y: 600 }; naechste(); }
  neu();
  const platsch = (laut = 1) => { K.rauschen(.3, 900, .55 * laut); K.klang(420, .12, 'sine', .12 * laut, 140); };
  function tipp(x, y) { if (schlange.length < 25) schlange.push({ x, y: Math.min(870, y) }); }   // kein Tipp geht verloren
  function werfen({ x, y }) {
    letzterWurf = K.zeit; handZiel = { x, y }; bomben.push({ zx: x, zy: y, t: 0, flug: .62, bogen: 150, rEnde: 38, farbe: inHand.farbe, gold: inHand.gold, dreh: (Math.random() - .5) * 5 });
    K.klang(inHand.gold ? 220 : 300, .22, 'triangle', .1, inHand.gold ? 880 : 620); K.rauschen(.16, 1800, .12); wuerfe++; naechste();
  }
  function spritzen(x, y, n, farbe, kraft = 1, bunt = false) {   // bunt: nur Farbe, kein Wasser
    for (let i = 0; i < n; i++) { const w = Math.random() * 6.3, v = (120 + Math.random() * 340) * kraft; tropfen.push({ x, y, vx: Math.cos(w) * v, vy: Math.sin(w) * v - 180 * kraft, r: (4 + Math.random() * 9) * Math.min(1.2, kraft + .2), t: .8, f: (bunt || i % 3 === 0) && farbe ? farbe : i % 2 ? '#8fd6ff' : '#dff4ff' }); }
    if (n > 5) ringe.push({ x, y, t: 0, k: kraft });
  }
  function nassesGlas(x, y, n, breit) { for (let i = 0; i < n; i++) glas.push({ x: x + (Math.random() - .5) * breit, y: y + (Math.random() - .5) * breit * .5, r: 9 + Math.random() * 24, v: 20 + Math.random() * 130, t: 1.4 + Math.random() * 1.1 }); }
  function schritt(dt) {
    if (schlange.length && K.zeit - letzterWurf > (schlange.length > 1 ? .15 : .24)) werfen(schlange.shift());
    for (let i = bomben.length - 1; i >= 0; i--) { const b = bomben[i]; b.t += dt; if (b.t >= b.flug) { bomben.splice(i, 1); landen(b); } }
    for (let i = tropfen.length - 1; i >= 0; i--) { const q = tropfen[i]; q.vy += 900 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.t -= dt; if (q.t <= 0) tropfen.splice(i, 1); }
    for (let i = ringe.length - 1; i >= 0; i--) if ((ringe[i].t += dt * 1.8) > 1) ringe.splice(i, 1);
    for (let i = glas.length - 1; i >= 0; i--) { const q = glas[i]; q.t -= dt; q.y += q.v * dt; q.v += 60 * dt; if (q.t <= 0) glas.splice(i, 1); }
  }
  // ---------- Zeichnen ----------
  function tropfenForm(x, y, r) { g.beginPath(); g.moveTo(x, y - r * 1.5); g.bezierCurveTo(x + r * .4, y - r * .8, x + r, y - r * .2, x + r, y + r * .25); g.arc(x, y + r * .25, r, 0, Math.PI); g.bezierCurveTo(x - r, y - r * .2, x - r * .4, y - r * .8, x, y - r * 1.5); g.closePath(); }
  function bombeMalen(x, y, r, farbe, dreh, wob) {
    g.save(); g.translate(x, y); g.rotate(dreh); g.scale(1 + wob, 1 - wob); const v = g.createRadialGradient(-r * .35, -r * .3, 2, 0, 0, r * 1.15); v.addColorStop(0, '#fff'); v.addColorStop(.3, farbe); v.addColorStop(1, farbe);
    g.fillStyle = v; g.beginPath(); g.moveTo(0, -r * 1.25); g.bezierCurveTo(r * .5, -r * 1.05, r, -r * .4, r, r * .1); g.arc(0, r * .1, r, 0, Math.PI); g.bezierCurveTo(-r, -r * .4, -r * .5, -r * 1.05, 0, -r * 1.25); g.fill(); g.beginPath(); g.moveTo(0, -r * 1.2); g.lineTo(-r * .22, -r * 1.5); g.lineTo(r * .22, -r * 1.5); g.closePath(); g.fillStyle = farbe; g.fill();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = r * .1; g.beginPath(); g.arc(0, r * .1, r * .72, .4, 1.5); g.stroke(); g.restore();
  }
  function stern(x, y, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const w = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(w) * q, y + Math.sin(w) * q); } g.closePath(); g.fill(); }
  function schatten(x, y, r, a) { g.fillStyle = `rgba(20,60,15,${a})`; g.beginPath(); g.ellipse(x, y, r, r * .32, 0, 0, 7); g.fill(); }
  function funkeln(x, y, r) { g.fillStyle = '#fff6c2'; for (let i = 0; i < 4; i++) { const w = K.zeit * 1.6 + i * 1.57; stern(x + Math.cos(w) * r * 1.3, y + Math.sin(w) * r * 1.2, 8 + Math.sin(K.zeit * 7 + i * 2) * 4); } }
  function finger(punkte, dick) {   // Finger mit Umriss
    for (const [f, d] of [['#b5764c', dick + 7], ['#f6c9a0', dick]]) { g.strokeStyle = f; g.lineWidth = d; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(...punkte[0]); g.quadraticCurveTo(...punkte[1], ...punkte[2]); g.stroke(); }
  }
  function eimerMalen() {
    const { x, y } = EIMER; schatten(x, y - 8, 150, .25);
    [[-62, 0], [62, 2], [-22, -20], [26, -16], [0, 6]].forEach(([a, b], i) => bombeMalen(x + a, y - 158 + b, 40, BUNT[(i + wuerfe) % 5], (i - 2) * .25, Math.sin(K.zeit * 2 + i) * .02));
    const v = g.createLinearGradient(x - 120, 0, x + 120, 0); v.addColorStop(0, '#e0438f'); v.addColorStop(.35, '#ff8cc6'); v.addColorStop(1, '#c93680'); g.fillStyle = v; g.beginPath(); g.moveTo(x - 122, y - 145); g.quadraticCurveTo(x, y - 112, x + 122, y - 145); g.lineTo(x + 96, y + 10); g.lineTo(x - 96, y + 10); g.closePath(); g.fill();
    g.strokeStyle = '#ffd1e8'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 122, y - 145); g.quadraticCurveTo(x, y - 112, x + 122, y - 145); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.85)'; tropfenForm(x, y - 58, 24); g.fill();
  }
  function handMalen() {   // die eigene Hand: ausholen, werfen, neue Bombe aus dem Eimer holen
    const w = K.zeit - letzterWurf, wirft = w < .13, holt = w < .42; let dx = Math.sin(K.zeit * 1.7) * 5, dy = Math.sin(K.zeit * 2.3) * 6, dreh = 0;
    if (wirft) { const u = Math.sin(w / .13 * Math.PI / 2); dx = (handZiel.x - HAND.x) * .1 * u; dy = -95 * u; dreh = (handZiel.x - HAND.x) / 1600 * .7 * u; }
    else if (holt) { const u = (w - .13) / .29; dx = Math.sin(u * Math.PI) * 130 + (handZiel.x - HAND.x) * .1 * (1 - u); dy = -95 * (1 - u) ** 2 + Math.sin(u * Math.PI) * 170; dreh = Math.sin(u * Math.PI) * .25; }
    const voll = w > .27, r = inHand.gold ? 98 : 74, tief = inHand.gold ? 22 : 0;
    g.save(); g.translate(HAND.x + dx, HAND.y + dy); g.rotate(dreh);
    g.fillStyle = '#f6c9a0'; g.strokeStyle = '#b5764c'; g.lineWidth = 4; g.beginPath(); g.moveTo(-34, 90); g.lineTo(-44, 320); g.lineTo(58, 320); g.lineTo(38, 90); g.closePath(); g.fill(); g.stroke();
    if (voll) { finger([[28, 96], [92, 62], [80, 2]], 27); finger([[12, 96], [66, 40], [62, -26]], 26); } else { finger([[-14, 70], [-24, 20], [-30, -22]], 26); finger([[8, 66], [6, 10], [4, -36]], 27); finger([[26, 70], [36, 22], [40, -22]], 26); finger([[38, 84], [62, 50], [72, 14]], 23); }
    g.fillStyle = '#f6c9a0'; g.strokeStyle = '#b5764c'; g.lineWidth = 4; g.beginPath(); g.ellipse(2, 92, 52, 44, 0, 0, 7); g.fill(); g.stroke();
    if (voll) { bombeMalen(0, -tief, r, inHand.farbe, 0, Math.sin(K.zeit * 5) * .04 + Math.max(0, .5 - w) * Math.sin(w * 40) * .2); if (inHand.gold) funkeln(0, -tief, r); }
    finger([[-30, 100], [-74, 74], [-62, 28]], 28); if (voll) { finger([[24, 106], [56, 88], [54, 52]], 25); finger([[2, 110], [26, 98], [22, 62]], 25); }
    g.fillStyle = '#2bb3b1'; g.beginPath(); g.moveTo(-54, 168); g.quadraticCurveTo(4, 150, 60, 168); g.lineTo(78, 330); g.lineTo(-66, 330); g.closePath(); g.fill(); g.fillStyle = '#1f9a98'; g.beginPath(); g.roundRect(-60, 152, 126, 26, 13); g.fill(); g.restore();
  }
  function glasMalen() {   // Tropfen, die über den Bildschirm laufen
    glas.forEach((q) => { g.globalAlpha = Math.min(1, q.t * 1.6) * .75; g.fillStyle = 'rgba(190,232,255,.35)'; g.beginPath(); g.roundRect(q.x - q.r * .35, q.y - q.r * 3.2, q.r * .7, q.r * 3.2, q.r * .35); g.fill(); g.fillStyle = 'rgba(140,210,255,.8)'; tropfenForm(q.x, q.y, q.r); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(q.x - q.r * .35, q.y, q.r * .16, q.r * .34, .3, 0, 7); g.fill(); }); g.globalAlpha = 1;
  }
  function flugMalen(b) {   // aus der eigenen Hand nach vorne: erst groß, dann kleiner
    const u = b.t / b.flug, tief = u * (1.9 - .9 * u), x = HAND.x + (b.zx - HAND.x) * u, y = HAND.y - 70 + (b.zy - HAND.y + 70) * tief - b.bogen * 4 * u * (1 - u), r = (74 + (b.rEnde - 74) * tief) * (b.gold ? 1.35 : 1);
    bombeMalen(x, y, r, b.farbe, b.dreh * u, Math.sin(b.t * 26) * .13); if (b.gold) funkeln(x, y, r);
  }
  function wasserMalen() {
    ringe.forEach((r) => { g.globalAlpha = 1 - r.t; g.strokeStyle = '#dff4ff'; g.lineWidth = 9 * (1 - r.t) + 1; g.beginPath(); g.ellipse(r.x, r.y, (25 + r.t * 130) * r.k, (22 + r.t * 110) * r.k, 0, 0, 7); g.stroke(); }); g.globalAlpha = 1;
    tropfen.forEach((q) => { g.globalAlpha = Math.min(1, q.t * 2.5); g.fillStyle = q.f; g.beginPath(); g.arc(q.x, q.y, q.r, 0, 7); g.fill(); }); g.globalAlpha = 1;
    bomben.slice().sort((a, b) => b.t - a.t).forEach(flugMalen);
  }
  return { tipp, schritt, neu, spritzen, nassesGlas, platsch, wasserMalen, handMalen, eimerMalen, glasMalen, bombeMalen, tropfenForm, stern, schatten, leeren() { schlange = []; }, get wuerfe() { return wuerfe; }, get wartet() { return schlange.length + bomben.length; } };
}
