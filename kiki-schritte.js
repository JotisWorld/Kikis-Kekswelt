// Kiki läuft mit echten Schritten: acht Bilder wechseln schnell hintereinander, solange Kiki die Klasse "laeuft" hat.
// Normal geht Kiki ruhig. Hat sie zusätzlich die Klasse "rennt", läuft sie schnell (zum Beispiel später bei etwas Besonderem).
// Steht sie, sind die Beine fast zusammen.
// Kiki gibt es in zwei Kleidungen (Avatar): mit Jeans oder mit Rock. Gewählt wird in Kikis Zimmer (verstecktes Extra hinter
// dem Rahmen mit Kiki im Pulli); die Wahl wird gemerkt (localStorage 'kekswelt-avatar') und gilt auf allen Seiten.
// Einbinden auf jeder Seite mit Kiki, nach dem Kiki-Element:  <script src="../kiki-schritte.js"></script>
(function () {
  const kiki = document.getElementById('kiki');
  const bild = kiki && kiki.querySelector('img');
  if (!bild) return;
  const ordner = bild.getAttribute('src').replace(/kiki-laeuft\.webp$/, '');
  const reihe = (o) => [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ordner + o + '/schritt-' + n + '.webp');
  const AVATARE = {
    jeans: { gehen: reihe('kiki-gehen'), rennen: reihe('kiki-schritte') },
    rock:  { gehen: reihe('kiki2-gehen'), rennen: reihe('kiki2-rennen') },
  };
  let avatar = AVATARE[localStorage.getItem('kekswelt-avatar')] ? localStorage.getItem('kekswelt-avatar') : 'jeans';
  const vorladen = (a) => [...AVATARE[a].gehen, ...AVATARE[a].rennen].forEach((b) => { new Image().src = b; });
  // erst nachladen, wenn die Seite fertig ist, damit nicht zu viel gleichzeitig angefragt wird
  if (document.readyState === 'complete') vorladen(avatar); else addEventListener('load', () => vorladen(avatar));
  const stehen = () => AVATARE[avatar].gehen[2];

  // Die Schrittbilder sind breiter als das alte Bild (weiter Schritt): gleich hoch, mittig darüber
  const BREIT = (371 / 419) / (234 / 420) * 100;
  Object.assign(bild.style, { width: BREIT + '%', maxWidth: 'none', marginLeft: (-(BREIT - 100) / 2) + '%' });
  // Kiki erst zeigen, wenn das Bild in der gewählten Kleidung geladen ist (sonst blitzt kurz die andere Kleidung auf)
  const zeigen = () => { bild.style.visibility = 'visible'; };
  bild.addEventListener('load', zeigen, { once: true });
  setTimeout(zeigen, 2000);
  bild.src = stehen();
  if (bild.complete && bild.naturalWidth && bild.src.endsWith(stehen().replace(/^\.\.\//, ''))) zeigen();

  // Statt Hüpfen nur ein leichtes Auf und Ab zu jedem Schritt
  const stil = document.createElement('style');
  stil.textContent = '.kiki.laeuft img { animation: kikiSchritt .2s ease-in-out infinite alternate !important; }'
    + '.kiki.laeuft.links img { animation-name: kikiSchrittLinks !important; }'
    + '@keyframes kikiSchritt { from { transform: translateY(0); } to { transform: translateY(-1.5%); } }'
    + '@keyframes kikiSchrittLinks { from { transform: scaleX(-1) translateY(0); } to { transform: scaleX(-1) translateY(-1.5%); } }';
  document.head.appendChild(stil);

  let nr = 0, uhr = null, art = '';
  function pruefen(neuStarten) {
    const laeuft = kiki.classList.contains('laeuft');
    const neu = kiki.classList.contains('rennt') ? 'rennen' : 'gehen';
    if (laeuft && (!uhr || neu !== art || neuStarten)) {
      clearInterval(uhr); art = neu;
      uhr = setInterval(() => { const b = AVATARE[avatar][art]; nr = (nr + 1) % b.length; bild.src = b[nr]; }, art === 'rennen' ? 90 : 125);
    } else if (!laeuft) {
      clearInterval(uhr); uhr = null; art = ''; nr = 0; bild.src = stehen();
    }
  }
  new MutationObserver(() => pruefen()).observe(kiki, { attributes: true, attributeFilter: ['class'] });
  pruefen();

  // Für Kikis Zimmer: Kleidung wechseln
  window.kikiAvatar = {
    AVATARE,
    aktuell: () => avatar,
    setzen(a) {
      if (!AVATARE[a]) return;
      avatar = a; localStorage.setItem('kekswelt-avatar', a); vorladen(a); pruefen(true);
    },
  };
})();
