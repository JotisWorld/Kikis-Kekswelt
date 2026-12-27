// Knöpfe „Spiel 1“, „Spiel 2“ … oben neben der Überschrift: alle Wasserbomben-Spiele gehören zusammen (Tea, 25.12.2026).
// Neues Spiel: hier in SPIELE eintragen, dann erscheint der Knopf in allen Spielen. Einbinden vor vollbild.js:  <script src="spiele.js"></script>
(function () {
  const SPIELE = ['index.html', 'spiel-2.html', 'spiel-3.html', 'spiel-4.html', 'spiel-5.html', 'spiel-6.html'], WORT = { de: 'Spiel', en: 'Game', el: 'Παιχνίδι' };
  const datei = location.pathname.split('/').pop() || 'index.html', gruppe = document.createElement('div'); gruppe.className = 'spielreihe'; gruppe.style.cssText = 'display:flex;gap:6px';
  // Handy quer: alles in einer Zeile, nur die Zahlen
  document.head.insertAdjacentHTML('beforeend', '<style>@media (min-height: 481px) { .spielreihe { flex-wrap: wrap; } } @media (max-height: 480px) { .knopf .wort { display: none; } header { flex-wrap: nowrap !important; gap: 6px !important; } header .rechts { flex-wrap: nowrap !important; } h1 { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; } .knopf { white-space: nowrap; } }</style>');
  SPIELE.forEach((s) => {
    const a = document.createElement('a'); a.className = 'knopf'; a.href = s;
    if (s === datei) { a.setAttribute('aria-current', 'page'); a.style.background = '#e0438f'; } else a.style.cssText = 'background:#fff;color:#a02468;box-shadow:inset 0 0 0 2px #e0438f';
    gruppe.appendChild(a);
  });
  document.getElementById('titel').after(gruppe);
  const texte = () => [...gruppe.children].forEach((a, i) => { const w = WORT[localStorage.getItem('kekswelt-sprache')] || WORT.de; a.innerHTML = `<span class="wort">${w} </span>${i + 1}`; a.setAttribute('aria-label', w + ' ' + (i + 1)); });
  document.getElementById('sprachgruppe').addEventListener('click', () => setTimeout(texte, 0)); texte();
})();
