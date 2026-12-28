// Kikis Laufen in allen Gärten der Kekswelt (24.12.2026)
// - Man tippt irgendwohin (Steinplatten, Wiese, Keksweg), und Kiki läuft dorthin, so nah es auf den Wegen geht.
// - Tippt man, während Kiki läuft, dreht sie sofort um und geht zum neuen Ziel. Kein Tipp wird mehr verschluckt.
// - Tippt man von draußen in den Garten, geht das Tor auf und sie läuft hinein. Zur Karte geht es übers Tor oder den Knopf oben.
// - Der Garten passt immer ganz ins Fenster.
// Wird nach dem Garten und vor keksweg.js geladen. Benutzt PUNKTE, WEGE, DRAUSSEN, aktuell, pos, laeuft, torOffen aus dem Garten.
(function () {
  const TEMPO = 19;   // Prozent der Bildbreite pro Sekunde
  const stil = document.createElement('style');
  stil.textContent = '@media (min-width: 480px) { .garten { min-width: 0 !important; } }';
  document.head.appendChild(stil);

  let wartend = null, vomTor = false, torLauf = false;

  // ---------- Freie Punkte: dort, wo man hintippt ----------
  const FREI = {};   // Name -> Wegstück [a, b], auf dem der Punkt liegt
  let nr = 0;
  const strasse = () => DRAUSSEN.filter((p) => p !== 'tor' && !p.startsWith('keksRand') && !FREI[p] && PUNKTE[p]);
  const istGerade = () => strasse().every((p) => PUNKTE[p][1] === PUNKTE.start[1]);
  function entfernen(k) {
    for (let i = WEGE.length - 1; i >= 0; i--) if (WEGE[i][0] === k || WEGE[i][1] === k) WEGE.splice(i, 1);
    const d = DRAUSSEN.indexOf(k); if (d >= 0) DRAUSSEN.splice(d, 1);
    delete FREI[k]; delete PUNKTE[k];
  }
  function freierPunkt(x, y, stueck, draussen) {
    Object.keys(FREI).forEach((k) => { if (k !== aktuell) entfernen(k); });
    const k = 'frei' + (++nr);
    const nachbarn = draussen && istGerade() ? strasse() : stueck;
    PUNKTE[k] = [x, y];
    nachbarn.forEach((n) => WEGE.push([k, n]));
    // steht Kiki auf demselben Wegstück, geht sie direkt hinüber
    if (FREI[aktuell] && FREI[aktuell].slice().sort().join() === stueck.slice().sort().join()
        || FREI[aktuell] && draussen && istGerade() && DRAUSSEN.includes(aktuell)) WEGE.push([k, aktuell]);
    FREI[k] = stueck;
    if (draussen) DRAUSSEN.push(k);
    return k;
  }
  // nächster Punkt auf den Wegen (draußen: Keksweg, drinnen: Gartenwege)
  function naechsteStelle(x, y, draussen) {
    let best = null;
    WEGE.forEach(([a, b, art]) => {
      if (FREI[a] || FREI[b] || a === 'tor' || b === 'tor' || a.startsWith('keksRand') || b.startsWith('keksRand')) return;
      if (DRAUSSEN.includes(a) !== draussen || DRAUSSEN.includes(b) !== draussen) return;
      const [ax, ay] = PUNKTE[a], [bx, by] = PUNKTE[b], dx = bx - ax, dy = (by - ay) * 2 / 3;
      const l = dx * dx + dy * dy;
      let f = l ? ((x - ax) * dx + (y - ay) * 2 / 3 * dy) / l : 0;
      f = Math.max(0, Math.min(1, f));
      if (art === 'h') f = Math.round(f);   // über Hüpfsteine nur ganz, nicht dazwischen stehen bleiben
      const px = ax + (bx - ax) * f, py = ay + (by - ay) * f, d = Math.hypot(px - x, (py - y) * 2 / 3);
      if (!best || d < best.d - 1e-6) best = { d, x: px, y: py, a, b, f };
    });
    return best;
  }
  function laufZu(x, y, draussen) {
    if (laeuft) { wartend = () => laufZu(x, y, draussen); return; }
    const s = naechsteStelle(x, y, draussen);
    if (!s) return;
    if (s.f < .02 || s.f > .98) { gehen(s.f < .5 ? s.a : s.b); return; }
    gehen(freierPunkt(s.x, s.y, [s.a, s.b], draussen));
  }

  // ---------- Laufen ----------
  window.gehen = function (ziel, fertig) {
    if (laeuft) { wartend = () => window.gehen(ziel, fertig); return; }
    torLauf = vomTor; vomTor = false;
    if (typeof blaseWeg === 'function') blaseWeg();
    // Liegt das Ziel auf der anderen Seite des Tors, geht das Tor erst auf
    if (!torOffen && DRAUSSEN.includes(aktuell) !== DRAUSSEN.includes(ziel)) {
      const merker = torLauf;
      if (typeof torAuf === 'function') torAuf(); else { tor.classList.add('offen'); torOffen = true; }
      laeuft = true;
      setTimeout(() => { laeuft = false; vomTor = merker; if (wartend) weiter(); else window.gehen(ziel, fertig); }, 700);
      return;
    }
    const weg = wegSuchen(aktuell, ziel);
    laeuft = true;
    kiki.classList.add('laeuft');
    let i = 0, von = aktuell;
    const huepft = (a, b) => typeof istHuepfer === 'function' && istHuepfer(a, b);
    function anhalten(wo) { laeuft = false; kiki.classList.remove('laeuft'); aktuell = wo; }
    function weiter2(wo) { anhalten(wo); weiter(); }
    function naechster() {
      if (wartend) { weiter2(von); return; }
      if (i >= weg.length) { anhalten(ziel); if (fertig) fertig(); return; }
      const nach = weg[i], start = { x: pos.x, y: pos.y }, [zx, zy] = PUNKTE[nach], hops = huepft(von, nach);
      if (zx < start.x - .1) kiki.classList.add('links'); else if (zx > start.x + .1) kiki.classList.remove('links');
      const dauer = hops ? 650 : Math.hypot(zx - start.x, (zy - start.y) * 2 / 3) / TEMPO * 1000;
      const umkehrbar = !hops && von !== 'tor' && nach !== 'tor' && !von.startsWith('keksRand') && !nach.startsWith('keksRand')
        && DRAUSSEN.includes(von) === DRAUSSEN.includes(nach);
      if (hops) kiki.classList.remove('laeuft');
      let t0 = null, tLetzt = 0;
      function schritt(t) {
        if (t0 === null) t0 = t; else if (t - tLetzt > 70) t0 += t - tLetzt - 70;   // stockt das Bild, läuft Kiki danach von derselben Stelle sichtbar weiter statt zu springen (Tea, 25.12.2026)
        tLetzt = t;
        const f = dauer > 0 ? Math.min(1, (t - t0) / dauer) : 1;
        pos.x = start.x + (zx - start.x) * f; pos.y = start.y + (zy - start.y) * f;
        setzeKiki();
        if (hops) kiki.style.top = (pos.y - Math.sin(f * Math.PI) * 6) + '%';
        // Keksdose am Weg: Kiki bleibt stehen, holt die Kekse heraus und läuft dann weiter (keksdosen.js)
        const pause = window.doseAmWeg && (!hops || f === 1) ? window.doseAmWeg(pos.x, pos.y, f === 1 && i === weg.length - 1) : 0;
        if (pause) {
          kiki.classList.remove('laeuft');
          setTimeout(() => { if (!hops) kiki.classList.toggle('links', zx < start.x - .1); kiki.classList.add('laeuft'); t0 = tLetzt = performance.now(); t0 -= f * dauer; requestAnimationFrame(schritt); }, pause);
          return;
        }
        if (f < 1 && wartend && umkehrbar) {
          // neues Ziel: Kiki bleibt genau hier stehen und geht von hier aus weiter
          const stueck = FREI[von] || FREI[nach] || [von, nach], draussen = DRAUSSEN.includes(von);
          const k = freierPunkt(pos.x, pos.y, stueck, draussen);
          weiter2(k); return;
        }
        if (f < 1) requestAnimationFrame(schritt);
        else {
          if (hops) { if (typeof welle === 'function') welle(zx, zy + .5); kiki.classList.add('laeuft'); }
          von = nach; i++; naechster();
        }
      }
      requestAnimationFrame(schritt);
    }
    naechster();
  };
  function weiter() { const w = wartend; wartend = null; if (w) w(); }

  // ---------- Tor: mehrmals tippen schickt Kiki nicht hin und her ----------
  const altesTor = window.torTippen;
  window.torTippen = function () {
    if (laeuft) { if (!torLauf) wartend = window.torTippen; return; }
    vomTor = true; altesTor();
  };

  // ---------- Tippen auf Weg, Wiese und Steinplatten ----------
  garten.addEventListener('click', (e) => {
    const knopf = e.target.closest('button, a');
    const istWeg = knopf && knopf.dataset.stelle === 'weg';
    if (knopf && !istWeg) return;
    e.stopPropagation();
    const r = garten.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
    const draussen = istWeg || y > PUNKTE.tor[1] - 3;
    laufZu(draussen ? Math.max(4, Math.min(96, x)) : x, y, draussen);
  }, true);
})();
// Kein Browser-Menü (Bild herunterladen, kopieren, teilen) bei langem Drücken oder Rechtsklick (Tea, 28.12.2026)
(function () {
  const stil = document.createElement('style');
  stil.textContent = 'img, canvas, a, button { -webkit-touch-callout: none; } img { -webkit-user-select: none; user-select: none; -webkit-user-drag: none; }';
  document.head.appendChild(stil);
  addEventListener('contextmenu', (e) => { if (!(e.target.closest && e.target.closest('input, textarea'))) e.preventDefault(); });
})();
