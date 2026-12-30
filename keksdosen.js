// Keksdosen-Suche für die Gärten der Kekswelt
// In jedem Garten liegen jeden Tag drei Keksdosen an anderen Verstecken.
// Jede Dose ist voll (nie leer): 2 bis 5 Kekse, ab und zu eine goldene Dose mit 10 Keksen.
// Kein Keksregen am Ende (Tea mag das nicht).
// Die Kekse zählen über alle Gärten zusammen und bleiben im Browser gespeichert.
// Aufruf im Garten:  keksdosen({ id: 'villa', garten, kiki, gehen, verstecke: [{ x, y, ziel }, ...] })
(function () {
  const NAME = { de: 'Keksdose', en: 'Cookie tin', el: 'Κουτί με μπισκότα' };
  const ZAEHLER = { de: 'Gesammelte Kekse', en: 'Cookies collected', el: 'Μπισκότα που μάζεψες' };
  const sprache = () => localStorage.getItem('kekswelt-sprache') || 'de';

  const DOSE = (gold) => {
    const [h, d, r] = gold ? ['#ffd54a', '#e0a800', '#fff3b0'] : ['#5b8def', '#2f5fc4', '#ffd1e6'];
    return `<svg viewBox="0 0 40 34" class="dose-bild">
      <ellipse cx="20" cy="30" rx="16" ry="3.5" fill="rgba(0,0,0,.22)"/>
      <path d="M5 13 V27 Q20 33 35 27 V13" fill="${h}" stroke="${d}" stroke-width="1.4"/>
      <path d="M5 20 Q20 26 35 20" stroke="${r}" stroke-width="2.4" fill="none"/>
      <g class="deckel"><ellipse cx="20" cy="12" rx="16.5" ry="5.5" fill="${h}" stroke="${d}" stroke-width="1.4"/>
      <circle cx="20" cy="11.5" r="4" fill="#d9a05b" stroke="#8a5a2b" stroke-width=".8"/>
      <circle cx="18.6" cy="10.6" r=".8" fill="#5a3518"/><circle cx="21.4" cy="12.2" r=".8" fill="#5a3518"/></g></svg>`;
  };
  const KEKS = '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.6" fill="#e2a85f" stroke="#9a6331" stroke-width="1"/>'
    + '<circle cx="7" cy="7.5" r="1.4" fill="#5a3518"/><circle cx="12.5" cy="6.5" r="1.2" fill="#5a3518"/><circle cx="11" cy="12" r="1.5" fill="#5a3518"/><circle cx="6.5" cy="12.5" r="1" fill="#5a3518"/></svg>';

  // gleiche Zufallszahlen für denselben Tag und Garten
  function zufall(text) {
    let h = 2166136261;
    for (const c of text) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; };
  }

  const stil = document.createElement('style');
  stil.textContent = `
    .keksdose { position: absolute; width: 3.6%; aspect-ratio: 40 / 34; transform: translate(-50%, -85%); border: 0; padding: 0; background: none;
                cursor: pointer; z-index: 5; animation: dose-wackeln 3.2s ease-in-out infinite; }
    .keksdose .dose-bild { width: 100%; height: 100%; display: block; overflow: visible; filter: drop-shadow(0 0 2px #fff); }
    .keksdose .deckel { transition: transform .35s cubic-bezier(.3, 1.6, .5, 1); transform-origin: 34px 12px; }
    .keksdose.offen { animation: none; cursor: default; }
    .keksdose.offen .deckel { transform: translate(4px, -7px) rotate(28deg); }
    /* Blätter und Blüten vor der Dose: ein Stück vom Gartenbild selbst, oben weich auslaufend */
    .dose-versteck { position: absolute; overflow: hidden; pointer-events: none; z-index: 6;
                     -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 55%); mask-image: linear-gradient(to bottom, transparent 0, #000 55%); }
    .dose-versteck img { position: absolute; max-width: none; display: block; }
    .keksdose.weg { transition: opacity .8s .9s; opacity: 0; pointer-events: none; }
    @keyframes dose-wackeln { 0%, 82%, 100% { transform: translate(-50%, -85%) rotate(0); } 86% { transform: translate(-50%, -85%) rotate(-9deg); }
                              90% { transform: translate(-50%, -85%) rotate(8deg); } 94% { transform: translate(-50%, -85%) rotate(-4deg); } }
    .keks-zaehler { position: absolute; left: 1.2%; top: 2%; z-index: 160; display: flex; align-items: center; gap: .5cqw;
                    background: rgba(255, 255, 255, .88); border-radius: 99px; padding: .4cqw 1.2cqw .4cqw .6cqw; box-shadow: 0 2px 8px rgba(43, 35, 64, .25);
                    font: 800 2.1cqw/1 system-ui, sans-serif; color: #7a4a1d; pointer-events: none; }
    .kz-s { display: flex; align-items: center; gap: .4cqw; margin-left: .5cqw; } .kz-s b { font-weight: inherit; }
    .keks-zaehler svg { width: 2.8cqw; height: 2.8cqw; }
    .flug-keks { position: absolute; width: 2.2%; aspect-ratio: 1; transform: translate(-50%, -50%); pointer-events: none; z-index: 170; }
  `;
  document.head.appendChild(stil);

  window.keksdosen = function ({ id, garten, kiki, gehen, verstecke }) {
    gehen = (...a) => window.gehen(...a);   // immer das aktuelle Laufen benutzen (laufen.js)
    if (!garten.style.containerType) garten.style.containerType = 'inline-size';
    const heute = new Date().toISOString().slice(0, 10);
    const schluessel = `kekswelt-dosen-${id}-${heute}`;
    const geoeffnet = new Set(JSON.parse(localStorage.getItem(schluessel) || '[]'));
    const lesen = (f) => Math.min(f === 'kekse' ? 999 : Infinity, Math.max(0, Number(localStorage.getItem('kekswelt-' + f) || 0)));   // bei 999 Keksen ist Schluss (Tea, 30.12.2026)
    let kekse = lesen('kekse'), fliegen = 0;

    // Zähler oben links: Kekse, Bonbons und Lollis, wie in den Zimmern und Spielen (Tea, 30.12.2026)
    const zaehler = document.createElement('div');
    zaehler.className = 'keks-zaehler'; zaehler.setAttribute('role', 'status');
    zaehler.innerHTML = KEKS + '<span>' + kekse + '</span>' + `<span class="kz-s"><svg viewBox="0 0 40 40"><g fill="#ff6fb8" stroke="#c23a86" stroke-width="2"><path d="M12 20 2 11v18zM28 20l10-9v18z"/><circle cx="20" cy="20" r="10"/></g><path d="M14 16q6-4 11 1" stroke="#fff" stroke-width="2.4" fill="none"/></svg><b></b></span><span class="kz-s"><svg viewBox="0 0 40 40"><path d="M20 22v17" stroke="#b08a5a" stroke-width="3.4"/><circle cx="20" cy="15" r="13" fill="#fff" stroke="#c23a86" stroke-width="2"/><path d="M20 15m0-9a9 9 0 0 1 9 9M20 15m0 9a9 9 0 0 1-9-9M20 15a4.5 4.5 0 0 1 0-9M20 15a4.5 4.5 0 0 1 0 9" stroke="#ff4d9d" stroke-width="3.4" fill="none"/></svg><b></b></span>`;
    const zahl = zaehler.querySelector('span');
    const auffrischen = () => { if (!fliegen) { kekse = lesen('kekse'); zahl.textContent = kekse; } const b = zaehler.querySelectorAll('b'); b[0].textContent = lesen('bonbons'); b[1].textContent = lesen('lollis'); };
    auffrischen(); garten.appendChild(zaehler);
    addEventListener('pageshow', auffrischen); document.addEventListener('click', () => setTimeout(auffrischen, 60));   // auch nach dem Umtauschen stimmt die Zahl

    // drei Verstecke für heute, eine Dose kann golden sein
    const z = zufall(id + heute);
    const auswahl = verstecke.map((v, i) => ({ v, i, r: z() })).sort((a, b) => a.r - b.r).slice(0, 3);
    const goldNr = z() < 0.35 ? Math.floor(z() * 3) : -1;
    const dosen = auswahl.map(({ v, i }, n) => {
      const gold = n === goldNr;
      const anzahl = gold ? 10 : 2 + Math.floor(z() * 4);   // immer mindestens 2 Kekse
      const b = document.createElement('button');
      b.className = 'keksdose'; b.innerHTML = DOSE(gold);
      Object.assign(b.style, { left: v.x + '%', top: v.y + '%', animationDelay: (n * 1.1) + 's' });
      if (gold) b.style.width = '4%';
      if (geoeffnet.has(i)) b.style.display = 'none';
      b.addEventListener('click', () => {
        if (b.classList.contains('offen')) return;
        gehen(v.ziel, () => oeffnen(b, v, i, anzahl, gold));
      });
      b.oeffne = () => oeffnen(b, v, i, anzahl, gold);
      garten.insertBefore(b, kiki);
      if (!geoeffnet.has(i)) verstecken(v, parseFloat(b.style.width) || 3.6);
      return b;
    });

    // Kommt Kiki beim Laufen an einer Dose vorbei, bleibt sie stehen und macht sie auf (Tea, 25.12.2026).
    // Wird bei jedem Schritt aus laufen.js gefragt; Antwort: so lange (in Millisekunden) bleibt Kiki stehen, 0 = weiterlaufen.
    const NAH = 4.5;   // Prozent der Bildbreite
    window.doseAmWeg = function (x, y, amZiel) {
      for (let n = 0; n < dosen.length; n++) {
        const b = dosen[n], { v, i } = auswahl[n];
        if (b.classList.contains('offen') || geoeffnet.has(i)) continue;
        const d = Math.hypot(v.x - x, (v.y - y) * 2 / 3), vorher = b.abstand;
        b.abstand = d;
        if (d > NAH || !(amZiel || vorher !== undefined && d > vorher)) continue;   // erst an der nächsten Stelle anhalten
        b.oeffne(); return 1500;
      }
      return 0;
    };

    // Die untere Hälfte der Dose verschwindet hinter Blättern: dafür wird genau dieses Stück
    // des Gartenbilds noch einmal vor die Dose gelegt. Man sieht nur Deckel und Rand.
    function verstecken(v, w) {
      const bild = garten.querySelector('img');
      if (!bild) return;
      const seite = garten.clientWidth / garten.clientHeight || 1.5;
      const h = w * 34 / 40 * seite;                 // Höhe der Dose in Prozent der Gartenhöhe
      const l = v.x - w * .8, o = v.y - h * .5, br = w * 1.6, ho = h * .5 + h * .3;
      const d = document.createElement('div');
      d.className = 'dose-versteck';
      Object.assign(d.style, { left: l + '%', top: o + '%', width: br + '%', height: ho + '%' });
      const img = document.createElement('img');
      img.src = bild.src; img.alt = '';
      Object.assign(img.style, { width: (100 / br * 100) + '%', height: (100 / ho * 100) + '%', left: (-l / br * 100) + '%', top: (-o / ho * 100) + '%' });
      d.appendChild(img);
      garten.insertBefore(d, kiki);
      v.versteck = d;
    }

    function beschriften() {
      const s = sprache();
      dosen.forEach((b) => b.setAttribute('aria-label', NAME[s]));
      zaehler.setAttribute('aria-label', ZAEHLER[s] + ': ' + kekse + ', ' + { de: 'Bonbons', en: 'Sweets', el: 'Καραμέλες' }[s] + ': ' + lesen('bonbons') + ', ' + { de: 'Lollis', en: 'Lollipops', el: 'Γλειφιτζούρια' }[s] + ': ' + lesen('lollis'));
    }
    beschriften();
    document.addEventListener('click', (e) => { if (e.target.closest('[data-sprache]')) setTimeout(beschriften, 0); });

    function oeffnen(b, v, i, anzahl, gold) {
      if (b.classList.contains('offen')) return;
      b.classList.add('offen');
      kiki.classList.toggle('links', v.x < parseFloat(kiki.style.left));
      geoeffnet.add(i);
      localStorage.setItem(schluessel, JSON.stringify([...geoeffnet]));
      if (!fliegen) kekse = lesen('kekse');
      localStorage.setItem('kekswelt-kekse', Math.min(999, lesen('kekse') + anzahl)); fliegen += anzahl;   // gleich gespeichert, damit kein Keks verloren geht, auch wenn man sofort weggeht
      const g = garten.getBoundingClientRect(), zr = zaehler.getBoundingClientRect();
      const zx = (zr.left - g.left + zr.height * .55) / g.width * 100, zy = (zr.top - g.top + zr.height / 2) / g.height * 100;
      for (let k = 0; k < anzahl; k++) {
        const kk = document.createElement('div');
        kk.className = 'flug-keks'; kk.innerHTML = KEKS;
        garten.appendChild(kk);
        const hx = v.x + (k - (anzahl - 1) / 2) * 2.2, hy = v.y - 12 - Math.random() * 5;
        const verz = 250 + k * 170;
        kk.animate([{ left: v.x + '%', top: (v.y - 2) + '%', transform: 'translate(-50%, -50%) scale(.3)' },
                    { left: hx + '%', top: hy + '%', transform: 'translate(-50%, -50%) scale(1.25) rotate(180deg)', offset: .35 },
                    { left: hx + '%', top: (hy + 1) + '%', transform: 'translate(-50%, -50%) scale(1.15) rotate(220deg)', offset: .5 },
                    { left: zx + '%', top: zy + '%', transform: 'translate(-50%, -50%) scale(.7) rotate(540deg)' }],
                   { duration: 1500, delay: verz, easing: 'ease-in-out', fill: 'both' });
        setTimeout(() => {
          kk.remove();
          kekse = Math.min(999, kekse + 1); fliegen--; zahl.textContent = kekse;
          zaehler.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 260 });
          beschriften();
        }, verz + 1500);
      }
      if (gold) glitzer(v.x, v.y - 3);
      if (v.versteck) v.versteck.remove();   // Kiki holt die Dose aus dem Busch
      setTimeout(() => b.classList.add('weg'), 400);
    }

    function glitzer(x, y) {
      for (let n = 0; n < 12; n++) {
        const s = document.createElement('div');
        s.className = 'funke';
        s.style.left = (x + (Math.random() - .5) * 9) + '%'; s.style.top = (y + (Math.random() - .5) * 10) + '%';
        garten.appendChild(s);
        const d = Math.random() * 900;
        s.animate([{ transform: 'translate(-50%, -50%) scale(0)', opacity: 0 }, { transform: 'translate(-50%, -50%) scale(1.4) rotate(45deg)', opacity: 1, offset: .5 },
                   { transform: 'translate(-50%, -50%) scale(0) rotate(90deg)', opacity: 0 }], { duration: 800, delay: d, fill: 'both' });
        setTimeout(() => s.remove(), d + 850);
      }
    }

  };
})();
