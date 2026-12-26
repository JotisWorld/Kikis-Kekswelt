// Regel von Tea (25.12.2026): In jedem Spiel gibt es Knöpfe 1, 2, 3 …, damit man eine Runde überspringen kann.
// Für Spiele ohne spielkern.js (dort steckt dasselbe als K.runden drin). Benutzung am Ende der Seite:
//   RundenKnoepfe({ anzahl: 3, oben: '11.2%', aktiv: () => runde, fertig: (i) => i < runde, gehe: (i) => … })
function RundenKnoepfe({ anzahl, oben = '11.2%', aktiv, fertig, gehe }) {
  document.head.insertAdjacentHTML('beforeend', `<style>
  .runden { position: absolute; left: 1.5%; top: ${oben}; z-index: 2; display: flex; gap: clamp(3px, .5vw, 7px); padding: clamp(2px, .4vw, 5px); border-radius: 999px; background: rgba(255, 255, 255, .88); }
  .runden button { width: clamp(30px, 4vw, 54px); aspect-ratio: 1; border-radius: 50%; border: 3px solid #cfc3e6; background: #fff; color: #7049b8; font: 800 clamp(.85rem, 1.7vw, 1.45rem) "Segoe UI", system-ui, sans-serif; padding: 0; cursor: pointer; line-height: 1; }
  .runden button.fertig { background: #ffc928; border-color: #e59a14; color: #6b3d00; } .runden button[aria-current="true"] { background: #7049b8; border-color: #7049b8; color: #fff; }</style>`);
  const box = document.createElement('div'); box.className = 'runden'; document.getElementById('buehne').appendChild(box); box.addEventListener('pointerdown', (e) => e.stopPropagation());
  for (let i = 0; i < anzahl; i++) { const b = document.createElement('button'); b.textContent = i + 1; b.addEventListener('click', () => { gehe(i); b.blur(); zeigen(); }); box.appendChild(b); }
  function zeigen() { const wort = { de: 'Spiel', en: 'Game', el: 'Παιχνίδι' }[localStorage.getItem('kekswelt-sprache')] || 'Spiel', a = aktiv(); [...box.children].forEach((b, i) => { b.classList.toggle('fertig', !!fertig(i)); b.setAttribute('aria-current', i === a); b.setAttribute('aria-label', wort + ' ' + (i + 1)); }); }
  zeigen(); setInterval(zeigen, 250);
}
