// Leiste ganz unten auf der Karte: Impressum, Datenschutz, AGB, Widerrufsrecht (Tea, 27.12.2026)
(function () {
  const TEXT = {
    de: ['Impressum', 'Datenschutz', 'AGB', 'Widerrufsrecht'],
    en: ['Legal notice', 'Privacy', 'Terms', 'Right of withdrawal'],
    el: ['Στοιχεία ταυτότητας', 'Απόρρητο', 'Όροι χρήσης', 'Υπαναχώρηση'],
  };
  const stil = document.createElement('style');
  stil.textContent = `
  body { padding-bottom: 46px; }
  .leiste { position: fixed; left: 0; right: 0; bottom: 0; z-index: 10; display: flex; flex-wrap: wrap; justify-content: center; gap: 2px 6px; padding: 5px 8px; background: #fff; border-top: 2px solid #ddd0ea; }
  .leiste a { padding: 6px 9px; font-size: .88rem; font-weight: 700; color: #7049b8; text-decoration: none; border-radius: 999px; }
  .leiste a:hover, .leiste a:focus-visible { background: #efe6fb; }`;
  document.head.appendChild(stil);
  const leiste = document.createElement('nav');
  leiste.className = 'leiste';
  leiste.innerHTML = ['impressum', 'datenschutz', 'agb', 'widerruf'].map((s) => `<a href="${s}.html"></a>`).join('');
  document.body.appendChild(leiste);
  const texte = () => {
    const t = TEXT[document.documentElement.lang] || TEXT.de;
    leiste.querySelectorAll('a').forEach((a, i) => { a.textContent = t[i]; });
  };
  texte();
  new MutationObserver(texte).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
// Kein Browser-Menü (Bild herunterladen, kopieren, teilen) bei langem Drücken oder Rechtsklick (Tea, 28.12.2026)
(function () {
  const stil = document.createElement('style');
  stil.textContent = 'img, canvas, a, button { -webkit-touch-callout: none; } img { -webkit-user-select: none; user-select: none; -webkit-user-drag: none; }';
  document.head.appendChild(stil);
  addEventListener('contextmenu', (e) => { if (!(e.target.closest && e.target.closest('input, textarea'))) e.preventDefault(); });
})();
