// Vollbild für die Spiele der Kekswelt (24.12.2026)
// - Runder lila Knopf: Vollbild an und aus. Am Handy geht das Spiel beim ersten Antippen von selbst ins Vollbild und dreht sich quer (wo das Handy es erlaubt).
// - Runder türkiser Knopf mit Pfeil: zurück ins Zimmer. Er erscheint nur, wenn die Kopfzeile verschwunden ist.
// - Hat ein Spiel schon einen eigenen Vollbild-Knopf (.gross), kommt nur der Zurück-Knopf dazu.
// - iPhones können kein echtes Vollbild: dort füllt das Spiel die ganze Seite.
// Aufruf am Ende des Spiels:  <script src="../vollbild.js" data-platz="right: 1.2%; bottom: 2%"></script>
(function () {
  const html = document.documentElement, buehne = document.getElementById('buehne'), zurueck = document.getElementById('zurueck'), kopf = document.querySelector('header');
  const platz = document.currentScript.dataset.platz || 'right: 1.2%; bottom: 2%', eigener = !!buehne.querySelector('.gross');
  const stil = document.createElement('style');
  stil.textContent = `
    .vb-leiste { position: absolute; ${platz}; display: flex; gap: .8vw; z-index: 5; }
    .vb-leiste button { width: clamp(34px, 5vw, 66px); aspect-ratio: 1; border-radius: 50%; border: 3px solid #fff; padding: 0; cursor: pointer; display: grid; place-items: center; box-shadow: 0 3px 8px rgba(0, 0, 0, .3); }
    .vb-leiste svg { width: 60%; height: 60%; pointer-events: none; }
    .vb-voll { background: #7049b8; } .vb-zurueck { background: #2bb3b1; } .vb-zurueck[hidden] { display: none !important; }
    .vb-voll .zu, html.vollbild .vb-voll .auf { display: none; } html.vollbild .vb-voll .zu { display: block; }
    .vb-leiste button:focus-visible { outline: 4px solid #ffd84a; outline-offset: 2px; }`
    + (eigener ? '' : `
    html.vollbild, html.vollbild body { background: #2b2340; overflow: hidden; }
    html.vollbild header { display: none; }
    html.vollbild .aussen { position: fixed; inset: 0; padding: 0; margin: 0; overflow: hidden; display: grid; place-items: center; z-index: 10; background: #2b2340; }
    html.vollbild .buehne { width: min(100vw, calc(100vh * 16 / 9)); width: min(100vw, calc(100dvh * 16 / 9)); min-width: 0; max-width: none; margin: 0; border-radius: 0; box-shadow: none; }`);
  document.head.appendChild(stil);

  const TEXT = { de: 'Vollbild', en: 'Full screen', el: 'Πλήρης οθόνη' };
  const leiste = document.createElement('div'); leiste.className = 'vb-leiste';
  const raus = document.createElement('button'); raus.className = 'vb-zurueck'; raus.hidden = true;
  raus.innerHTML = '<svg viewBox="0 0 24 24"><path d="M11 5 L4 12 L11 19 M4.5 12 H20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  leiste.appendChild(raus);
  let voll = null;
  if (!eigener) {
    voll = document.createElement('button'); voll.className = 'vb-voll';
    voll.innerHTML = '<svg viewBox="0 0 24 24" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path class="auf" d="M4 9 V4 H9 M15 4 H20 V9 M20 15 V20 H15 M9 20 H4 V15"/><path class="zu" d="M9 4 V9 H4 M20 9 H15 V4 M15 20 V15 H20 M4 15 H9 V20"/></svg>';
    leiste.appendChild(voll);
  }
  buehne.appendChild(leiste);
  leiste.addEventListener('pointerdown', (e) => e.stopPropagation());   // ein Tipp auf die Knöpfe ist kein Spielzug

  function beschriften() {
    raus.setAttribute('aria-label', zurueck.textContent);
    if (voll) voll.setAttribute('aria-label', TEXT[localStorage.getItem('kekswelt-sprache')] || TEXT.de);
  }
  beschriften();
  document.addEventListener('click', (e) => { if (e.target.closest('[data-sprache]')) setTimeout(beschriften, 0); });

  const istVoll = () => html.classList.contains('vollbild');
  function setzen(an) { html.classList.toggle('vollbild', an); pruefen(); [60, 400].forEach((t) => setTimeout(pruefen, t)); }
  function pruefen() { raus.hidden = !!kopf && getComputedStyle(kopf).display !== 'none'; dispatchEvent(new Event('resize')); }
  function machen(an) {
    if (!an) {
      if (document.fullscreenElement) { try { screen.orientation.unlock(); } catch (e) { /* geht nicht überall */ } document.exitFullscreen().catch(() => {}); }
      setzen(false); return;
    }
    setzen(true);
    if (html.requestFullscreen) html.requestFullscreen({ navigationUI: 'hide' }).then(() => {
      if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
    }).catch(() => {});   // ohne echtes Vollbild füllt das Spiel die Seite
    else if (html.webkitRequestFullscreen) html.webkitRequestFullscreen();
  }
  raus.addEventListener('click', (e) => {
    e.stopPropagation(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    location.href = zurueck.href;
  });
  new MutationObserver(() => setTimeout(() => { raus.hidden = getComputedStyle(kopf).display !== 'none'; }, 0)).observe(html, { attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', () => { raus.hidden = getComputedStyle(kopf).display !== 'none'; });
  raus.hidden = getComputedStyle(kopf).display !== 'none';
  if (eigener) return;

  voll.addEventListener('click', (e) => { e.stopPropagation(); machen(!istVoll()); });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && istVoll()) setzen(false); else pruefen(); });
  // Handy: beim ersten Antippen von selbst groß (danach entscheidet das Kind mit dem Knopf)
  const handy = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 600;
  if (handy) buehne.addEventListener('click', (e) => { if (!istVoll() && !e.target.closest('.vb-leiste')) machen(true); }, { once: true });
})();
// Kein Browser-Menü (Bild herunterladen, kopieren, teilen) bei langem Drücken oder Rechtsklick (Tea, 28.12.2026)
(function () {
  const stil = document.createElement('style');
  stil.textContent = 'img, canvas, a, button { -webkit-touch-callout: none; } img { -webkit-user-select: none; user-select: none; -webkit-user-drag: none; }';
  document.head.appendChild(stil);
  addEventListener('contextmenu', (e) => { if (!(e.target.closest && e.target.closest('input, textarea'))) e.preventDefault(); });
})();
