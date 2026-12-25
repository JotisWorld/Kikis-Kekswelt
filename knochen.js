// Vergrabene Keksknochen für die Gärten der Kekswelt
// Jeden Tag sind drei kleine Erdhubbel im Gras, aus denen ein Keksknochen herausguckt.
// Antippen: Kiki geht hin, es buddelt, Erde fliegt, der Knochen springt heraus und fliegt in sein Fach oben links.
// Sind alle drei gefunden, kommt aus dem letzten Loch ein Lolli (Währung der Kekswelt, 'kekswelt-lollis').
// Keine Schrift, kein Tier im Bild, man kann nicht verlieren. Gemerkt wird nur in diesem Browser.
// Aufruf im Garten:  keksknochen({ id: 'tea', garten, kiki, gehen, verstecke: [{ x, y, ziel }, ...] })
(function () {
  const NAME = { de: 'Keksknochen im Erdhubbel', en: 'Cookie bone in a little mound', el: 'Μπισκοτένιο κόκαλο στο χώμα' };
  const FAECHER = { de: 'Gefundene Keksknochen', en: 'Cookie bones found', el: 'Κόκαλα που βρήκες' };
  const sprache = () => localStorage.getItem('kekswelt-sprache') || 'de';

  const KNOCHEN_FORM = 'M9 7 C8 3 2 3 2.5 7.5 C-1.5 8.5 -.5 14.5 3.5 14 C4.5 18 10 17 10 13.5 L30 13.5 C30 17 35.5 18 36.5 14 C40.5 14.5 41.5 8.5 37.5 7.5 C38 3 32 3 31 7 Z';
  const knochenInhalt = `<path d="${KNOCHEN_FORM}" fill="#f0c27b" stroke="#94602c" stroke-width="1.3" stroke-linejoin="round"/>`
    + '<path d="M5 6.2 Q7 5 8.6 7.8 M11 9 H29" stroke="#fff3d6" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".9"/>'
    + '<circle cx="14" cy="11.4" r="1.1" fill="#5a3518"/><circle cx="20.5" cy="10.6" r="1.2" fill="#5a3518"/><circle cx="26.5" cy="11.6" r="1.1" fill="#5a3518"/><circle cx="5.5" cy="11" r="1" fill="#5a3518"/><circle cx="35" cy="10.4" r="1" fill="#5a3518"/>';
  const KNOCHEN = `<svg viewBox="-1.5 1 43 18">${knochenInhalt}</svg>`;
  const HUBBEL = `<svg viewBox="0 0 60 50">
    <ellipse cx="30" cy="43" rx="28" ry="5.5" fill="rgba(0,0,0,.22)"/>
    <ellipse class="loch" cx="30" cy="38" rx="17" ry="5" fill="#3b2110" opacity="0"/>
    <g class="guckt"><g transform="translate(17 37) rotate(-58) scale(1.18)">${knochenInhalt}</g></g>
    <g class="erde"><path d="M3 43 C5 34 13 35 17 30 C21 24 38 23 43 30 C48 34 55 35 57 43 C45 48 15 48 3 43Z" fill="#a06a3c" stroke="#5c3518" stroke-width="1.4"/>
    <path d="M14 37 C20 31 27 29 34 30" stroke="#b57a48" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <circle cx="22" cy="40" r="2" fill="#6d4122"/><circle cx="35" cy="37" r="1.7" fill="#6d4122"/><circle cx="44" cy="41" r="2.1" fill="#6d4122"/><circle cx="29" cy="43" r="1.4" fill="#b57a48"/><circle cx="12" cy="42" r="1.4" fill="#b57a48"/></g>
    <path d="M2 46 L5 36 L8 45 L11 39 L13 46Z M46 46 L49 38 L52 45 L56 37 L58 46Z" fill="#4faa35" stroke="#2f7a22" stroke-width=".8"/></svg>`;
  const LOLLI = '<svg viewBox="0 0 40 70"><rect x="18" y="34" width="4" height="34" rx="2" fill="#fff" stroke="#d9c7e6" stroke-width=".8"/><circle cx="20" cy="20" r="18" fill="#ff6fb8" stroke="#fff" stroke-width="2"/>'
    + '<path d="M20 20 C20 14 28 14 28 21 C28 30 13 30 12 20 C11 9 27 5 32 14" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round"/></svg>';

  // gleiche Zufallszahlen für denselben Tag und Garten
  function zufall(text) {
    let h = 2166136261;
    for (const c of text) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; };
  }

  const stil = document.createElement('style');
  stil.textContent = `
    .hubbel { position: absolute; width: 6.6%; aspect-ratio: 60 / 50; transform: translate(-50%, -88%); border: 0; padding: 0; background: none; cursor: pointer; z-index: 5; }
    .hubbel::after { content: ""; position: absolute; inset: -45% -22% -18%; }   /* größere Tippfläche für Kinderfinger */
    .hubbel svg { width: 100%; height: 100%; display: block; overflow: visible; }
    .hubbel:focus-visible { outline: 3px dashed #fff; outline-offset: 2px; border-radius: 12px; }
    .hubbel .guckt { transform-box: fill-box; transform-origin: 40% 100%; animation: knochen-gucken 4s ease-in-out infinite; }
    .hubbel.buddelt { cursor: default; }
    .hubbel.buddelt .guckt { animation: none; }
    .hubbel.leer { pointer-events: none; }
    .hubbel.leer .guckt { display: none; }
    .hubbel.leer .loch { opacity: 1; }
    .hubbel.leer .erde { transform: translateY(13px) scaleY(.68); }
    @keyframes knochen-gucken { 0%, 70%, 100% { transform: rotate(0); } 76% { transform: rotate(-9deg); } 82% { transform: rotate(8deg); } 88% { transform: rotate(-5deg); } 94% { transform: rotate(3deg); } }
    .knochen-faecher { position: absolute; left: 1.2%; top: 9%; z-index: 160; display: flex; gap: .5cqw; background: rgba(255, 255, 255, .88); border-radius: 99px;
                       padding: .55cqw .9cqw; box-shadow: 0 2px 8px rgba(43, 35, 64, .25); pointer-events: none; }
    .knochen-faecher span { width: 3.9cqw; display: block; filter: grayscale(1) opacity(.45); }
    .knochen-faecher span.da { filter: none; }
    .knochen-faecher svg { width: 100%; display: block; }
    .erdklumpen { position: absolute; aspect-ratio: 1; border-radius: 45% 55% 50% 50%; background: #7d4b28; box-shadow: inset .1cqw .1cqw 0 #b57a48; pointer-events: none; z-index: 151; }
    .flug-knochen { position: absolute; transform: translate(-50%, -50%); pointer-events: none; z-index: 170; }
    .flug-knochen svg { width: 100%; display: block; filter: drop-shadow(0 .2cqw .25cqw rgba(0, 0, 0, .35)); }
  `;
  document.head.appendChild(stil);

  window.keksknochen = function ({ id, garten, kiki, gehen, verstecke }) {
    gehen = (...a) => window.gehen(...a);   // immer das aktuelle Laufen benutzen (laufen.js)
    const d = new Date(), heute = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    const schluessel = `kekswelt-knochen-${id}-${heute}`;
    let gefunden;
    try { gefunden = new Set(JSON.parse(localStorage.getItem(schluessel) || '[]')); } catch (e) { gefunden = new Set(); }

    const faecher = document.createElement('div');
    faecher.className = 'knochen-faecher'; faecher.setAttribute('role', 'status');
    faecher.innerHTML = `<span>${KNOCHEN}</span>`.repeat(3);
    garten.appendChild(faecher);
    [...faecher.children].forEach((f, i) => f.classList.toggle('da', i < gefunden.size));

    const z = zufall('knochen' + id + heute);
    const auswahl = verstecke.map((v, i) => ({ v, i, r: z() })).sort((a, b) => a.r - b.r).slice(0, 3);
    const hubbel = auswahl.map(({ v, i }, n) => {
      const b = document.createElement('button');
      b.className = 'hubbel'; b.innerHTML = HUBBEL;
      Object.assign(b.style, { left: v.x + '%', top: v.y + '%' });
      if (v.breite) b.style.width = v.breite + '%';
      b.querySelector('.guckt').style.animationDelay = (n * 1.2) + 's';
      if (gefunden.has(i)) { b.classList.add('leer'); b.tabIndex = -1; }
      b.addEventListener('click', () => { if (!b.classList.contains('buddelt')) gehen(v.ziel, () => buddeln(b, v, i)); });
      garten.insertBefore(b, kiki);
      return b;
    });

    function beschriften() {
      const s = sprache();
      hubbel.forEach((b) => b.setAttribute('aria-label', NAME[s]));
      faecher.setAttribute('aria-label', `${FAECHER[s]}: ${gefunden.size} / 3`);
    }
    beschriften();
    document.addEventListener('click', (e) => { if (e.target.closest('[data-sprache]')) setTimeout(beschriften, 0); });

    function erde(x, y) {
      for (let n = 0; n < 9; n++) {
        const k = document.createElement('div'); k.className = 'erdklumpen';
        Object.assign(k.style, { left: x + '%', top: (y - 2) + '%', width: (.5 + Math.random() * .8) + '%' });
        garten.appendChild(k);
        const dx = (Math.random() - .5) * 13, hoch = 4 + Math.random() * 6;
        k.animate([{ transform: 'translate(-50%, -50%)', opacity: 1 }, { transform: `translate(${dx * .55}cqw, -${hoch}cqw) rotate(160deg)`, opacity: 1, offset: .45, easing: 'ease-in' },
                   { transform: `translate(${dx}cqw, 1.5cqw) rotate(320deg)`, opacity: 0 }], { duration: 750 + Math.random() * 250, easing: 'ease-out', fill: 'forwards' });
        setTimeout(() => k.remove(), 1050);
      }
    }
    function funkeln(x, y, anzahl) {
      for (let n = 0; n < anzahl; n++) {
        const s = document.createElement('div'); s.className = 'funke';
        Object.assign(s.style, { left: (x + (Math.random() - .5) * 9) + '%', top: (y + (Math.random() - .5) * 11) + '%' });
        garten.appendChild(s);
        const verz = Math.random() * 700;
        s.animate([{ transform: 'translate(-50%, -50%) scale(0)', opacity: 0 }, { transform: 'translate(-50%, -50%) scale(1.5) rotate(45deg)', opacity: 1, offset: .5 },
                   { transform: 'translate(-50%, -50%) scale(0) rotate(90deg)', opacity: 0 }], { duration: 800, delay: verz, fill: 'both' });
        setTimeout(() => s.remove(), verz + 850);
      }
    }
    function fliegen(inhalt, breite, von, hoch, nach, fertig) {
      const f = document.createElement('div'); f.className = 'flug-knochen'; f.innerHTML = inhalt; f.style.width = breite + '%';
      garten.appendChild(f);
      f.animate([{ left: von[0] + '%', top: von[1] + '%', transform: 'translate(-50%, -50%) scale(.4) rotate(-60deg)' },
                 { left: hoch[0] + '%', top: hoch[1] + '%', transform: 'translate(-50%, -50%) scale(1.3) rotate(-8deg)', offset: .3, easing: 'ease-in-out' },
                 { left: hoch[0] + '%', top: (hoch[1] + 1) + '%', transform: 'translate(-50%, -50%) scale(1.25) rotate(8deg)', offset: .6, easing: 'ease-in-out' },
                 { left: nach[0] + '%', top: nach[1] + '%', transform: 'translate(-50%, -50%) scale(.5) rotate(0)' }], { duration: 2100, easing: 'ease-out', fill: 'both' });
      setTimeout(() => { f.remove(); fertig(); }, 2100);
    }
    const mitte = (el) => {
      const g = garten.getBoundingClientRect(), r = el.getBoundingClientRect();
      return [(r.left + r.width / 2 - g.left) / g.width * 100, (r.top + r.height / 2 - g.top) / g.height * 100];
    };

    function buddeln(b, v, i) {
      if (b.classList.contains('buddelt') || gefunden.has(i)) return;
      b.classList.add('buddelt');
      const nr = gefunden.size;           // Fach für diesen Knochen
      gefunden.add(i);
      localStorage.setItem(schluessel, JSON.stringify([...gefunden]));   // gleich merken, auch wenn man sofort weggeht
      const alle = gefunden.size === 3;
      if (alle) {
        // gleiche Regel wie in den Spielen: Zähler der Währung einmal auf den neuen Stand bringen
        if (localStorage.getItem('kekswelt-waehrung-stand') !== '3') {
          localStorage.setItem('kekswelt-bonbons', 0); localStorage.setItem('kekswelt-lollis', 0); localStorage.setItem('kekswelt-waehrung-stand', '3');
        }
        localStorage.setItem('kekswelt-lollis', Number(localStorage.getItem('kekswelt-lollis') || 0) + 1);
      }
      kiki.classList.toggle('links', v.x < parseFloat(kiki.style.left));
      b.firstElementChild.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-5deg)' }, { transform: 'rotate(5deg)' }, { transform: 'rotate(0)' }], { duration: 220, iterations: 5 });
      [0, 350, 700].forEach((t) => setTimeout(() => erde(v.x, v.y), t));
      setTimeout(() => {
        b.classList.add('leer'); b.tabIndex = -1;
        funkeln(v.x, v.y - 14, 8);
        const fach = faecher.children[nr];
        fliegen(KNOCHEN, 6.5, [v.x, v.y - 3], [v.x, v.y - 15], mitte(fach), () => {
          fach.classList.add('da');
          fach.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.4)' }, { transform: 'scale(1)' }], { duration: 320 });
          beschriften();
          if (alle) lolli(v);
        });
      }, 1150);
    }
    function lolli(v) {
      erde(v.x, v.y); funkeln(v.x, v.y - 18, 18);
      fliegen(LOLLI, 5, [v.x, v.y - 4], [v.x, v.y - 22], mitte(faecher), () => {
        faecher.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }], { duration: 400 });
      });
    }
  };
})();
