// Keksweg zwischen den Gärten: Tippt man ganz links oder ganz rechts auf den Keksweg, läuft Kiki aus dem Bild
// und kommt im Nachbargarten von dieser Seite wieder herein.
// So hängen die Gärten zusammen (wie auf der Karte, drei Reihen; an den Ecken ist der Weg zu Ende):
//   oben:  Tea und Percy – Kiki – Tante Joanna und Alfi
//   Mitte: Shop – Café Krümelchen – Joti
//   unten: Mick – Savas und Nala – Gästehaus
//   dazu rechts ein Weg nach unten: von Tante Joanna zu Joti (Kiki kommt bei Joti von rechts herein und umgekehrt)
//   und links ein Weg nach unten: vom Shop zu Mick (Kiki kommt bei Mick von links herein und umgekehrt).
//   Zwischen Micks Haus und dem Keks-Haus gibt es keinen Weg nach unten: dort ist Micks großer Pool.
//   In der Mitte geht ein Weg zwischen Café und Joti hinunter zwischen Keks-Haus und Gästehaus. Weil Kiki in den
//   Gartenbildern nur nach links oder rechts aus dem Bild laufen kann, steht dafür ein Wegweiser aus Keks
//   (ohne Schrift, nur ein Pfeil): vor dem Café nach unten zu Savas und Nala, bei Savas und Nala nach oben zum Café.
// Einbinden in jedem Garten nach dem Hauptskript:  <script src="../keksweg.js"></script>
(function () {
  const NACHBARN = {
    'tea-garten':        { R: ['kikis-baumhaus', 'L'] },
    'kikis-baumhaus':    { L: ['tea-garten', 'R'], R: ['villa-garten', 'L'] },
    'villa-garten':      { L: ['kikis-baumhaus', 'R'], R: ['lolli-garten', 'R'] },
    'flieder-garten':    { L: ['mick-garten', 'L'], R: ['cafe-garten', 'L'] },
    'cafe-garten':       { L: ['flieder-garten', 'R'], R: ['lolli-garten', 'L'] },
    'lolli-garten':      { L: ['cafe-garten', 'R'], R: ['villa-garten', 'R'] },
    'mick-garten':       { L: ['flieder-garten', 'L'], R: ['keks-garten', 'L'] },
    'keks-garten':       { L: ['mick-garten', 'R'], R: ['regenbogen-garten', 'L'] },
    'regenbogen-garten': { L: ['keks-garten', 'R'] },
  };
  // Wegweiser: x = Mitte, unten = Fuß (Prozent), wohin er führt und von welcher Seite Kiki dort hereinkommt
  const WEGWEISER = {
    'cafe-garten': { x: 75, unten: 84, bild: 'wegweiser-unten', ziel: ['keks-garten', 'R'] },
    'keks-garten': { x: 72, unten: 88.5, bild: 'wegweiser-oben', ziel: ['cafe-garten', 'R'] },
    // Jotis Garten: Wegweiser mit Zielflagge zu Kikis Keksparcours (Laufspiel)
    'lolli-garten': { x: 30, unten: 90, bild: 'wegweiser-parcours', ziel: 'keksparcours', name: { de: 'Zu Kikis Keksparcours', en: 'To Kiki’s Cookie Run', el: 'Στο τρέξιμο της Κίκι' } },
  };
  const hier = location.pathname.split('/').filter(Boolean).pop();
  const N = NACHBARN[hier];
  if (!N) return;

  // Die äußersten Punkte auf der Straße vor dem Garten (links und rechts)
  const strasse = DRAUSSEN.filter((p) => p !== 'tor' && PUNKTE[p]);
  const links = strasse.reduce((a, b) => (PUNKTE[b][0] < PUNKTE[a][0] ? b : a));
  const rechts = strasse.reduce((a, b) => (PUNKTE[b][0] > PUNKTE[a][0] ? b : a));
  // Neue Punkte außerhalb des Bildes, auf derselben Höhe wie die Straße
  PUNKTE.keksRandL = [-7, PUNKTE[links][1]];
  PUNKTE.keksRandR = [107, PUNKTE[rechts][1]];
  WEGE.push([links, 'keksRandL'], [rechts, 'keksRandR']);
  DRAUSSEN.push('keksRandL', 'keksRandR');

  // Tippflächen an den beiden Enden des Kekswegs (nur, wo es weitergeht)
  const TEXT = {
    de: { L: 'Auf dem Keksweg nach links', R: 'Auf dem Keksweg nach rechts' },
    en: { L: 'Along the cookie path to the left', R: 'Along the cookie path to the right' },
    el: { L: 'Στο μπισκοτένιο μονοπάτι προς τα αριστερά', R: 'Στο μπισκοτένιο μονοπάτι προς τα δεξιά' },
  };
  ['L', 'R'].forEach((seite) => {
    if (!N[seite]) return;
    const b = document.createElement('button');
    b.className = 'stelle';
    const sprache = localStorage.getItem('kekswelt-sprache') || 'de';
    b.setAttribute('aria-label', (TEXT[sprache] || TEXT.de)[seite]);
    Object.assign(b.style, { left: seite === 'L' ? '0' : '88%', top: '84%', width: '12%', height: '16%', zIndex: 6 });
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (laeuft) return;
      const [ziel, von] = N[seite];
      gehen('keksRand' + seite, () => { location.href = `../${ziel}/#von${von}`; });
    });
    garten.insertBefore(b, kiki);
  });

  // Wegweiser aufstellen: antippen, Kiki geht hin, der Wegweiser wackelt, dann geht es in den anderen Garten
  const W = WEGWEISER[hier];
  if (W) {
    const sprache = localStorage.getItem('kekswelt-sprache') || 'de';
    const name = (W.name || { de: 'Wegweiser', en: 'Signpost', el: 'Πινακίδα' })[sprache] || 'Wegweiser';
    const b = document.createElement('button');
    b.className = 'stelle'; b.setAttribute('aria-label', name);
    b.innerHTML = `<img src="../bilder/${W.bild}.svg" alt="" style="width:100%;height:100%;display:block">`;
    Object.assign(b.style, { left: (W.x - 3.4) + '%', top: (W.unten - 20) + '%', width: '6.8%', height: '20%', zIndex: Math.round(W.unten), padding: 0,
                             transformOrigin: '50% 100%' });
    // Kiki bleibt auf dem Keksweg direkt vor dem Wegweiser stehen
    const strY = PUNKTE[rechts][1];
    PUNKTE.wegweiser = [W.x, strY];
    WEGE.push(['start', 'wegweiser'], ['wegweiser', rechts]);
    DRAUSSEN.push('wegweiser');
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (laeuft) return;
      gehen('wegweiser', () => {
        b.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-6deg)' }, { transform: 'rotate(5deg)' }, { transform: 'rotate(0)' }], { duration: 700 });
        setTimeout(() => { location.href = typeof W.ziel === "string" ? `../${W.ziel}/` : `../${W.ziel[0]}/#von${W.ziel[1]}`; }, 800);
      });
    });
    garten.insertBefore(b, kiki);
  }

  // Ankommen: Kiki kommt von links oder rechts ins Bild und läuft bis vor das Tor
  const m = location.hash.match(/^#von([LR])$/);
  if (m && PUNKTE['keksRand' + m[1]]) {
    aktuell = 'keksRand' + m[1];
    pos = { x: PUNKTE[aktuell][0], y: PUNKTE[aktuell][1] };
    setzeKiki();
    history.replaceState(null, '', location.pathname);   // beim Neuladen wieder normal vor dem Tor
    setTimeout(() => gehen('start'), 300);
  }
})();
