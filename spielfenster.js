// Spiele von Teas Webseite (jetzt als Kopie im Ordner spiele/) öffnen sich in einem großen Fenster über der Kekswelt.
// Oben rechts ist ein runder rosa Knopf mit einem Kreuz: er schließt das Spiel, und man ist wieder im Zimmer.
// Die anderen Spiele der Kekswelt (Adresse beginnt mit ../) öffnen sich weiter als eigene Seite, die haben einen Zurück-Knopf.
// Benutzung: SpielFenster.oeffnen(adresse)
(function () {
  const stil = document.createElement('style');
  stil.textContent = `
  .sf-hg { position: fixed; inset: 0; z-index: 900; background: rgba(43, 35, 64, .7); display: none; padding: 12px; }
  .sf-hg.offen { display: block; }
  .sf-hg iframe { width: 100%; height: 100%; border: 0; border-radius: 18px; background: #fff; box-shadow: 0 0 0 4px #fff, 0 10px 30px rgba(0, 0, 0, .4); }
  .sf-zu { position: absolute; top: 4px; right: 4px; width: 64px; height: 64px; border-radius: 50%; border: 4px solid #fff; cursor: pointer;
           background: radial-gradient(circle at 35% 30%, #ff9fd0, #e0438f); box-shadow: 0 4px 12px rgba(0, 0, 0, .35); display: grid; place-items: center; padding: 0; }
  .sf-zu svg { width: 46%; height: 46%; pointer-events: none; }
  .sf-zu:focus-visible { outline: 4px solid #ffd84a; }`;
  document.head.appendChild(stil);

  const hg = document.createElement('div'); hg.className = 'sf-hg'; hg.setAttribute('role', 'dialog'); hg.setAttribute('aria-modal', 'true');
  hg.innerHTML = '<iframe allow="autoplay; fullscreen"></iframe><button class="sf-zu"><svg viewBox="0 0 10 10" aria-hidden="true">'
    + '<path d="M1.5 1.5 L8.5 8.5 M8.5 1.5 L1.5 8.5" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg></button>';
  document.body.appendChild(hg);
  const rahmen = hg.querySelector('iframe'), zu = hg.querySelector('.sf-zu');

  const TEXT = { de: ['Spiel schließen und zurück ins Zimmer', 'Spiel'], en: ['Close the game and go back to the room', 'Game'], el: ['Κλείσε το παιχνίδι και γύρνα στο δωμάτιο', 'Παιχνίδι'] };
  function schliessen() { hg.classList.remove('offen'); rahmen.src = 'about:blank'; document.body.style.overflow = ''; }
  zu.addEventListener('click', schliessen);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && hg.classList.contains('offen')) schliessen(); });

  window.SpielFenster = {
    oeffnen(adresse) {
      if (!/^https?:|^\.\.\/spiele\//.test(adresse)) { location.href = adresse; return; }
      const t = TEXT[localStorage.getItem('kekswelt-sprache')] || TEXT.de;
      zu.setAttribute('aria-label', t[0]); rahmen.title = t[1];
      rahmen.src = adresse; hg.classList.add('offen'); document.body.style.overflow = 'hidden'; zu.focus();
    },
    schliessen,
  };
})();
