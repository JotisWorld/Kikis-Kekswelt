// Türschild am Gartenzaun: dasselbe Schild wie auf der Karte, nur größer (Tea, 25.12.2026)
// Namen, Farbe und Platz stehen in HAEUSER. Das Haus kommt aus dem Ordnernamen des Gartens.
// platz = [Mitte links/rechts, Mitte oben/unten] in Prozent des Gartenbildes
(() => {
  const HAEUSER = {
    'tea-garten':        { platz: [20.5, 75.5], farbe: '#c0392b', de: 'Tea und Percy', en: 'Tea and Percy', el: 'Τέα και Πέρσι' },
    'kikis-baumhaus':    { platz: [22, 80.5], farbe: '#e84a8a', de: 'Kiki und Biskoti', en: 'Kiki and Biskoti', el: 'Κίκι και Μπισκότι' },
    'villa-garten':      { platz: [26, 76.5], farbe: '#1c9fc4', de: 'Joanna und Alfi', en: 'Joanna and Alfi', el: 'Τζοάνα και Άλφι' },
    'flieder-garten':    { platz: [27, 73.5], farbe: '#8e5bd0', de: 'Shop', en: 'Shop', el: 'Μαγαζί' },
    'cafe-garten':       { platz: [22, 70], farbe: '#d63447', de: 'Café Krümelchen', en: 'Crumbs Café', el: 'Καφέ Ψιχουλάκι' },
    'lolli-garten':      { platz: [74, 73.5], farbe: '#17a99a', de: 'Joti', en: 'Joti', el: 'Τζότι' },
    'mick-garten':       { platz: [26, 77], farbe: '#e8649c', de: 'Mick und Rio', en: 'Mick and Rio', el: 'Μικ και Ρίο' },
    'keks-garten':       { platz: [26, 78], farbe: '#d9922a', de: 'Savas und Nala', en: 'Savas and Nala', el: 'Σάββας και Νάλα' },
    'regenbogen-garten': { platz: [27, 77.5], farbe: '#7d7be0', de: 'Gästehaus', en: 'Guest House', el: 'Ξενώνας' },
  };
  const haus = HAEUSER[location.pathname.split('/').filter((t) => t && !t.includes('.')).pop()], garten = document.getElementById('garten');
  if (!haus || !garten) return;
  const stil = document.createElement('style');
  stil.textContent = `
  .tuerschild { position: absolute; z-index: 3; transform: translate(-50%, -50%); pointer-events: none; white-space: nowrap; text-align: center;
                padding: .2em .95em .26em; font: italic 700 2.7cqw/1.15 Georgia, "Palatino Linotype", "Times New Roman", serif; color: #5a2a3c;
                background: linear-gradient(180deg, #ffffff 0%, #fff6ea 55%, #fde6cf 100%); border: .1em solid var(--f); border-radius: 1em;
                box-shadow: 0 .34em .3em -.1em rgba(40, 15, 30, .55); isolation: isolate; }
  .tuerschild::before { content: ""; position: absolute; inset: -.34em -.36em; z-index: -1; border-radius: 1.3em;
                background: radial-gradient(circle closest-side, #fff 88%, transparent 96%) 0 0 / .46em .46em round; }
  .tuerschild::after { content: ""; position: absolute; inset: .07em .1em; border: .05em solid var(--f); border-radius: 1em; opacity: .45; }
  .tuerschild svg { position: absolute; top: 50%; width: .92em; height: .92em; margin-top: -.46em; overflow: visible; }
  .tuerschild svg:first-of-type { left: -.5em; } .tuerschild svg:last-of-type { right: -.5em; }`;
  document.head.appendChild(stil);
  const bluete = '<svg viewBox="-12 -12 24 24" aria-hidden="true"><g fill="currentColor" stroke="#fff" stroke-width="1.3">'
    + [0, 72, 144, 216, 288].map((w) => `<circle cx="0" cy="-6" r="4.9" transform="rotate(${w})"/>`).join('') + '</g><circle r="3.4" fill="#ffd84a" stroke="#fff" stroke-width=".8"/></svg>';
  const schild = document.createElement('div');
  schild.className = 'tuerschild'; schild.style.setProperty('--f', haus.farbe);
  Object.assign(schild.style, { left: haus.platz[0] + '%', top: haus.platz[1] + '%' });
  schild.innerHTML = `<span></span><b style="color:${haus.farbe}">${bluete}${bluete}</b>`;
  const text = () => { schild.firstChild.textContent = haus[localStorage.getItem('kekswelt-sprache')] || haus.de; };
  text(); garten.appendChild(schild);
  document.querySelector('.sprache').addEventListener('click', () => setTimeout(text));
})();
