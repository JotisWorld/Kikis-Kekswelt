// Kikis Kekswelt: Überraschungspuzzle hinter Bilderrahmen – ganz ohne Schrift.
// Zwei Teile antippen, dann tauschen sie die Plätze. Liegt ein Teil richtig, rastet es ein und lässt sich nicht mehr bewegen. Dabei blitzt nur ganz kurz ein grüner Haken auf und verschwindet wieder (Tea, 24.12.2026). Das Auge zeigt, solange man es drückt, das fertige Bild.
// Das Puzzle geht sofort auf. Der runde Knopf unten rechts zeigt 9, 16 oder 36: jeder Tipp wechselt, wie viele Teile es sind (Tea, 25.12.2026).
// KeksPuzzle.bild() gibt jedes Mal ein anderes Familienbild; erst wenn alle dran waren, geht es von vorne los.
// Benutzung: KeksPuzzle.start('../bilder/puzzle/familie.webp', () => { /* gelöst */ });
(function () {
  const STUFEN = [3, 4, 6]; // 3 mal 3 (9), 4 mal 4 (16) oder 6 mal 6 (36) Teile
  let N = STUFEN.find((n) => n * n === +localStorage.getItem('kekswelt-puzzle-teile')) || 3;   // die letzte Wahl bleibt
  const BILDER = ['familie', 'gruppe', 'laptop', 'winterabend', 'erdbeerfest', 'savas-nala', 'kuscheln', 'tante-joanna', 'portrait', 'mond', 'weihnachtskekse', 'eislaufen',
                  'tea-percy', 'mick', 'fahrrad', 'jojo', 'tennis', 'naehen', 'kiki-biskoti-baum', 'kiki-eis', 'familie-lolli', 'skatepark', 'kiki-tomaten'];
  function naechstesBild() {
    let gesehen = []; try { gesehen = JSON.parse(localStorage.getItem('kekswelt-puzzle-gesehen')) || []; } catch (e) { /* dann von vorne */ }
    let frei = BILDER.filter((b) => !gesehen.includes(b));
    if (!frei.length) { gesehen = gesehen.slice(-1); frei = BILDER.filter((b) => !gesehen.includes(b)); }   // nie zweimal hintereinander dasselbe
    const b = frei[Math.floor(Math.random() * frei.length)];
    localStorage.setItem('kekswelt-puzzle-gesehen', JSON.stringify([...gesehen, b])); return `../bilder/puzzle/${b}.webp`;
  }

  const css = `
  .pz-hg { position: fixed; inset: 0; display: none; place-items: center; background: rgba(43, 35, 64, .6); z-index: 400; padding: 16px; }
  .pz-hg.offen { display: grid; }
  .pz-box { position: relative; padding: 14px; background: #fff4de; border: 6px solid #c98a3c; border-radius: 22px;
            box-shadow: inset 0 0 0 3px #fff6e4, 0 14px 30px rgba(0, 0, 0, .3); animation: pz-auf .4s ease-out; }
  .pz-brett { position: relative; display: grid; gap: 3px; border-radius: 10px; overflow: hidden; transition: gap .5s; touch-action: manipulation; }
  .pz-brett.fertig { gap: 0; }
  .pz-teil { border: 0; padding: 0; margin: 0; background-repeat: no-repeat; cursor: pointer; border-radius: 3px;
             transition: transform .15s, filter .15s; -webkit-tap-highlight-color: transparent; }
  .pz-teil:focus-visible { outline: none; }
  .pz-teil.gewaehlt { transform: scale(.9); filter: brightness(1.15); box-shadow: 0 0 0 4px #ffd84a, 0 0 14px #ffd84a; z-index: 2; position: relative; }
  .pz-teil.neu { animation: pz-plopp .3s ease-out; }
  .pz-teil.richtig { position: relative; cursor: default; }
  .pz-teil.richtig.neu::after { opacity: 0; content: ''; position: absolute; right: 6%; bottom: 6%; width: 24%; max-width: 34px; aspect-ratio: 1; border-radius: 50%;
             background: #22b14c url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5' fill='none' stroke='%23fff' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/70% no-repeat;
             box-shadow: 0 0 0 2px #fff, 0 2px 5px rgba(0, 0, 0, .35); }
  .pz-teil.richtig.neu { animation: pz-einrasten .4s ease-out; z-index: 2; }
  .pz-teil.richtig.neu::after { animation: pz-haken 1s ease-out forwards; }
  @keyframes pz-haken { 0% { transform: scale(0); opacity: 1; } 22% { transform: scale(1.3); opacity: 1; } 35%, 70% { transform: scale(1); opacity: 1; } 100% { transform: scale(1); opacity: 0; } }
  @keyframes pz-einrasten { 0% { transform: scale(1.14); box-shadow: 0 0 0 4px #22b14c; } 60% { transform: scale(.97); box-shadow: 0 0 0 4px #22b14c; } 100% { transform: none; box-shadow: 0 0 0 0 transparent; } }
  .pz-brett.fertig .pz-teil { cursor: default; border-radius: 0; }
  .pz-vorlage { position: absolute; inset: 0; background-size: 100% 100%; opacity: 0; transition: opacity .2s; pointer-events: none; z-index: 3; }
  .pz-brett.zeigen .pz-vorlage { opacity: 1; }
  .pz-rund { position: absolute; width: 46px; height: 46px; border-radius: 50%; border: 3px solid #fff; background: #8b5cc4; color: #fff;
             display: grid; place-items: center; cursor: pointer; box-shadow: 0 3px 8px rgba(0, 0, 0, .3); padding: 0; touch-action: none; }
  .pz-rund:focus-visible { outline: 3px solid #ffd84a; }
  .pz-zu { top: -20px; right: -20px; font: 700 26px/1 "Segoe UI", sans-serif; }
  .pz-auge { bottom: -20px; left: -20px; background: #2bb3a3; }
  .pz-zahl { bottom: -22px; right: -22px; width: 54px; height: 54px; background: #f08a24; font: 800 22px/1 "Segoe UI", sans-serif; }
  /* Nach dem Puzzle: großer rosa Knopf zum Spiel dahinter */
  .pz-weiter { left: 50%; bottom: -34px; width: 68px; height: 68px; margin-left: -34px; background: radial-gradient(circle at 35% 30%, #ff9fd0, #e0438f);
               display: none; animation: pz-puls 1.2s ease-in-out infinite; z-index: 6; }
  .pz-weiter.zeigen { display: grid; }
  .pz-weiter svg { width: 28px; height: 28px; margin-left: 5px; pointer-events: none; }
  @keyframes pz-puls { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.12); } }
  .pz-auge svg { width: 26px; height: 26px; pointer-events: none; }
  .pz-funke { position: absolute; width: 22px; height: 22px; background: #ffe15a; pointer-events: none; z-index: 5;
              clip-path: polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%); }
  @keyframes pz-auf { from { transform: scale(.4); opacity: 0; } to { transform: none; opacity: 1; } }
  @keyframes pz-plopp { from { transform: scale(.82); } to { transform: none; } }`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const hg = document.createElement('div'); hg.className = 'pz-hg';
  hg.innerHTML = `<div class="pz-box" role="dialog" aria-modal="true">
      <div class="pz-brett"></div>
      <button class="pz-rund pz-zu" data-aria="zu">×</button>
      <button class="pz-rund pz-weiter"><svg viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0 L10 6 L0 12 Z" fill="#fff"/></svg></button>
      <button class="pz-rund pz-auge" data-aria="bild"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12Z" fill="#fff"/><circle cx="12" cy="12" r="4" fill="#2bb3a3"/><circle cx="12" cy="12" r="1.8" fill="#26304a"/></svg></button>
      <button class="pz-rund pz-zahl"></button>
    </div>`;
  document.body.appendChild(hg);
  const brett = hg.querySelector('.pz-brett');
  const auge = hg.querySelector('.pz-auge');
  const box = hg.querySelector('.pz-box'), zahl = hg.querySelector('.pz-zahl');
  const weiterKnopf = hg.querySelector('.pz-weiter');
  let weiterZiel = '';
  weiterKnopf.addEventListener('click', () => { if (!weiterZiel) return; try { const n = weiterZiel.replace(/^(\.\.\/)+|\/$/g, ''), l = JSON.parse(localStorage.getItem('kekswelt-geoeffnet')) || []; if (!l.includes(n)) { l.push(n); localStorage.setItem('kekswelt-geoeffnet', JSON.stringify(l)); } dispatchEvent(new Event('spiel-geoeffnet')); } catch (e) { /* nur eine Merkhilfe */ } if (window.SpielFenster) { zu(); SpielFenster.oeffnen(weiterZiel); } else location.href = weiterZiel; });
  function weiterZeigen() {
    if (!weiterZiel) return;
    const sp = localStorage.getItem('kekswelt-sprache') || 'de';
    weiterKnopf.setAttribute('aria-label', { de: 'Spiel starten', en: 'Start the game', el: 'Ξεκίνα το παιχνίδι' }[sp] || 'Spiel starten');
    weiterKnopf.classList.add('zeigen');
  }

  let teile = [], erster = -1, url = '', fertigRuf = null, geloest = false, bild = null, runde = 0, spielFrei = false;

  function mischen() {
    teile = Array.from({ length: N * N }, (_, i) => i);
    do { for (let i = teile.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [teile[i], teile[j]] = [teile[j], teile[i]]; } }
    while (teile.some((v, i) => v === i));   // kein Teil liegt schon richtig: jedes muss man selbst legen
  }

  function zeichnen(neu = []) {
    brett.querySelectorAll('.pz-teil').forEach((b) => b.remove());
    teile.forEach((v, i) => {
      const b = document.createElement('button');
      b.className = 'pz-teil' + (i === erster ? ' gewaehlt' : '') + (neu.includes(i) ? ' neu' : '') + (v === i ? ' richtig' : '');
      Object.assign(b.style, { backgroundImage: `url(${url})`, backgroundSize: `${N * 100}% ${N * 100}%`,
        backgroundPosition: `${(v % N) * 100 / (N - 1)}% ${Math.floor(v / N) * 100 / (N - 1)}%` });
      b.addEventListener('click', () => antippen(i));
      brett.appendChild(b);
    });
  }

  function antippen(i) {
    if (geloest) return;
    if (teile[i] === i) return;                      // eingerastet: bleibt, wo es ist
    if (erster < 0) { erster = i; zeichnen(); return; }
    if (erster === i) { erster = -1; zeichnen(); return; }
    [teile[erster], teile[i]] = [teile[i], teile[erster]];
    const neu = [erster, i]; erster = -1; zeichnen(neu);
    if (teile.every((v, k) => v === k)) geschafft();
  }

  function geschafft() {
    geloest = true;
    setTimeout(() => brett.classList.add('fertig'), 150);
    // Funken sprühen aus dem Bild
    for (let k = 0; k < 26; k++) {
      const f = document.createElement('div'); f.className = 'pz-funke';
      f.style.left = (10 + Math.random() * 80) + '%'; f.style.top = (10 + Math.random() * 80) + '%';
      box.appendChild(f);
      const w = Math.random() * Math.PI * 2, d = 60 + Math.random() * 140, g = .5 + Math.random() * .9;
      f.animate([{ transform: `scale(0) rotate(0)`, opacity: 1 },
                 { transform: `translate(${Math.cos(w) * d * .5}px, ${Math.sin(w) * d * .5}px) scale(${g}) rotate(90deg)`, opacity: 1, offset: .4 },
                 { transform: `translate(${Math.cos(w) * d}px, ${Math.sin(w) * d}px) scale(0) rotate(180deg)`, opacity: 0 }],
                { duration: 1200 + Math.random() * 600, delay: 250 + Math.random() * 400, easing: 'ease-out', fill: 'forwards' })
        .onfinish = () => f.remove();
    }
    brett.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }], { duration: 600, delay: 300 });
    spielFrei = true; if (fertigRuf) fertigRuf();
    const r = runde; setTimeout(() => { if (r === runde) weiterZeigen(); }, 1600);
  }

  // weiter: Adresse eines Spiels, das nach dem gelösten Puzzle mit dem rosa Knopf startet (optional)
  function start(bildUrl, fertig, schonGeloest = false, weiter = '') {
    url = bildUrl; fertigRuf = fertig; erster = -1; geloest = false; spielFrei = schonGeloest;   // schonGeloest: der rosa Knopf zum Spiel ist gleich da
    weiterZiel = weiter;     const meine = ++runde, img = new Image();
    img.onload = () => {
      if (meine !== runde) return;
      bild = img; vorlage.style.backgroundImage = `url(${url})`;
      brettZeigen();
      hg.classList.add('offen');
    };
    img.src = bildUrl;
  }

  function brettZeigen() {
    const seite = bild.naturalWidth / bild.naturalHeight, viele = N > 4;   // viele Teile: das Bild wird größer, damit man sie gut trifft
    const breite = Math.min(viele ? 640 : 460, window.innerWidth - 92, window.innerHeight * (viele ? .72 : .68) * seite);
    Object.assign(brett.style, { width: breite + 'px', aspectRatio: `${bild.naturalWidth} / ${bild.naturalHeight}`,
      gridTemplateColumns: `repeat(${N}, 1fr)`, gridTemplateRows: `repeat(${N}, 1fr)` });
    brett.classList.remove('fertig', 'zeigen'); weiterKnopf.classList.remove('zeigen'); if (spielFrei) weiterZeigen();
    mischen(); zeichnen();
    zahl.textContent = N * N;
    zahl.setAttribute('aria-label', `${N * N} ${{ de: 'Teile, antippen zum Wechseln', en: 'pieces, tap to change', el: 'κομμάτια, πάτα για αλλαγή' }[localStorage.getItem('kekswelt-sprache')] || 'Teile, antippen zum Wechseln'}`);
  }

  // Ein Knopf: 9, 16, 36, 9 … dasselbe Bild wird neu gemischt
  zahl.addEventListener('click', () => {
    N = STUFEN[(STUFEN.indexOf(N) + 1) % STUFEN.length]; localStorage.setItem('kekswelt-puzzle-teile', N * N);
    runde++; erster = -1; geloest = false; brettZeigen();
  });
  const vorlage = document.createElement('div'); vorlage.className = 'pz-vorlage'; brett.appendChild(vorlage);

  // Auge: solange gedrückt, das fertige Bild zeigen
  const zeigen = (an) => brett.classList.toggle('zeigen', an);
  auge.addEventListener('pointerdown', (e) => { e.preventDefault(); zeigen(true); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((t) => auge.addEventListener(t, () => zeigen(false)));
  auge.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') zeigen(true); });
  auge.addEventListener('keyup', () => zeigen(false));

  function zu() { hg.classList.remove('offen'); brett.classList.remove('zeigen'); }
  hg.querySelector('.pz-zu').addEventListener('click', zu);
  hg.addEventListener('click', (e) => { if (e.target === hg) zu(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') zu(); });

  window.KeksPuzzle = { start, zu, bild: naechstesBild };
})();
// Kein Browser-Menü (Bild herunterladen, kopieren, teilen) bei langem Drücken oder Rechtsklick (Tea, 28.12.2026)
(function () {
  const stil = document.createElement('style');
  stil.textContent = 'img, canvas, a, button { -webkit-touch-callout: none; } img { -webkit-user-select: none; user-select: none; -webkit-user-drag: none; }';
  document.head.appendChild(stil);
  addEventListener('contextmenu', (e) => { if (!(e.target.closest && e.target.closest('input, textarea'))) e.preventDefault(); });
})();
