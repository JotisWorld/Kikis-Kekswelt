// Impressum, Datenschutz, AGB und Widerrufsrecht von Kikis Kekswelt (Tea, 27.12.2026)
// Teas Angaben stehen nur hier, einmal für alle Seiten und alle drei Sprachen.
// Was leer ist (''), erscheint auf der Seite als gelbes Feld. Erst online stellen, wenn nichts mehr gelb ist.
const ANGABEN = {
  name: 'Theopoula Sen',      // Vorname Nachname
  strasse: 'Bergstr. 9',   // Straße und Hausnummer (kein Postfach)
  ort: '35644 Hohenahr',       // PLZ und Ort
  email: 'sen.office.digital@proton.me',
  telefon: '0171 9639724',
  ustid: '',     // nur wenn vorhanden (DE…), sonst leer lassen: dann erscheint die Zeile gar nicht
};
const SHOP = 'https://theopoula88.github.io/kiki-bros-bot/shop/';
const FELD = {
  de: { name: 'Vorname Nachname', strasse: 'Straße Hausnummer', ort: 'PLZ Ort', email: 'E-Mail', telefon: 'Telefon' },
  en: { name: 'First name Last name', strasse: 'Street and number', ort: 'Postcode Town', email: 'Email', telefon: 'Phone' },
  el: { name: 'Όνομα Επώνυμο', strasse: 'Οδός και αριθμός', ort: 'Τ.Κ. Πόλη', email: 'Email', telefon: 'Τηλέφωνο' },
};
const a = (s, k) => ANGABEN[k] || `<em class="gelb">[${FELD[s][k]}]</em>`;
const mail = (s) => ANGABEN.email ? `<a href="mailto:${ANGABEN.email}">${ANGABEN.email}</a>` : a(s, 'email');

const SEITEN = {
  impressum: {
    de: () => `<h1>Impressum</h1>
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>${a('de', 'name')}<br>Kikis Kekswelt<br>${a('de', 'strasse')}<br>${a('de', 'ort')}<br>Deutschland</p>
      <h2>Kontakt</h2><p>E-Mail: ${mail('de')}<br>Telefon: ${a('de', 'telefon')}</p>
      ${ANGABEN.ustid ? `<h2>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG</h2><p>${ANGABEN.ustid}</p>` : ''}
      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2><p>${a('de', 'name')}, Anschrift wie oben</p>
      <h2>Verbraucherstreitbeilegung</h2><p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
      <h2>Bildrechte</h2><p>Die Figuren und Bilder der Kekswelt dürfen nur mit Erlaubnis verwendet werden.</p>`,
    en: () => `<h1>Legal notice</h1>
      <h2>Information according to § 5 DDG (German Digital Services Act)</h2>
      <p>${a('en', 'name')}<br>Kikis Kekswelt<br>${a('en', 'strasse')}<br>${a('en', 'ort')}<br>Germany</p>
      <h2>Contact</h2><p>Email: ${mail('en')}<br>Phone: ${a('en', 'telefon')}</p>
      ${ANGABEN.ustid ? `<h2>VAT identification number according to § 27a UStG</h2><p>${ANGABEN.ustid}</p>` : ''}
      <h2>Responsible for the content according to § 18 (2) MStV</h2><p>${a('en', 'name')}, address as above</p>
      <h2>Consumer dispute resolution</h2><p>We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.</p>
      <h2>Image rights</h2><p>The characters and pictures of the Cookie World may only be used with permission.</p>`,
    el: () => `<h1>Στοιχεία ταυτότητας</h1>
      <h2>Στοιχεία σύμφωνα με την § 5 DDG (γερμανικός νόμος για τις ψηφιακές υπηρεσίες)</h2>
      <p>${a('el', 'name')}<br>Kikis Kekswelt<br>${a('el', 'strasse')}<br>${a('el', 'ort')}<br>Γερμανία</p>
      <h2>Επικοινωνία</h2><p>Email: ${mail('el')}<br>Τηλέφωνο: ${a('el', 'telefon')}</p>
      ${ANGABEN.ustid ? `<h2>ΑΦΜ ΦΠΑ σύμφωνα με την § 27a UStG</h2><p>${ANGABEN.ustid}</p>` : ''}
      <h2>Υπεύθυνη για το περιεχόμενο σύμφωνα με την § 18 παρ. 2 MStV</h2><p>${a('el', 'name')}, διεύθυνση όπως παραπάνω</p>
      <h2>Επίλυση καταναλωτικών διαφορών</h2><p>Δεν είμαστε πρόθυμοι ούτε υποχρεωμένοι να συμμετέχουμε σε διαδικασίες επίλυσης διαφορών ενώπιον φορέα εξωδικαστικής επίλυσης καταναλωτικών διαφορών.</p>
      <h2>Δικαιώματα εικόνων</h2><p>Οι φιγούρες και οι εικόνες του κόσμου των μπισκότων χρησιμοποιούνται μόνο με άδεια.</p>`,
  },
  datenschutz: {
    de: () => `<h1>Datenschutzerklärung</h1>
      <h2>1. Wer ist verantwortlich?</h2><p>${a('de', 'name')}, ${a('de', 'strasse')}, ${a('de', 'ort')}, E-Mail: ${mail('de')}</p>
      <h2>2. Kurz zusammengefasst</h2><ul><li>Keine Anmeldung, keine Namen, keine Formulare. Ausnahme: Würfel Ärger online, siehe Punkt 4.</li><li>Keine Werbung, keine Werbe-Cookies, kein Tracking.</li><li>Der Spielstand bleibt auf deinem Gerät.</li></ul>
      <h2>3. Hosting</h2><p>Die Kekswelt liegt bei GitHub Pages (GitHub Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA). Beim Aufruf verarbeitet GitHub technisch nötige Daten, zum Beispiel IP-Adresse, Datum und Uhrzeit, aufgerufene Seite und Browser. Das ist nötig, um die Seite sicher auszuliefern (Art. 6 Abs. 1 lit. f DSGVO). Dabei können Daten in die USA übertragen werden. GitHub ist nach eigenen Angaben nach dem EU-US Data Privacy Framework zertifiziert. Mehr dazu: <a href="https://docs.github.com/site-policy/privacy-policies/github-privacy-statement">Datenschutzerklärung von GitHub</a>.</p>
      <h2>4. Spielstand auf deinem Gerät</h2><p>Der Browser merkt sich auf deinem Gerät die gewählte Sprache, Ton an oder aus, gesammelte Kekse, Bonbons und Lollis, eingerichtete Sachen und schon geöffnete Spiele. Ein Spiel speichert außerdem seine eigenen Dateien, damit es schneller startet. Diese Daten werden nicht an uns geschickt. Sie sind nötig, damit das Spiel so funktioniert, wie du es möchtest (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst sie jederzeit in den Einstellungen deines Browsers löschen.</p>
      <p><b>Würfel Ärger online:</b> Bei Joti kannst du dieses Spiel auch online spielen, auch mit fremden Personen. Nur wenn du „Online“ wählst, werden deine Spielzüge, eine zufällige Kennung und deine IP-Adresse über den Dienst Supabase (Supabase Inc.) übertragen. Spielst du mit Familie und Freunden, kommt der Vorname dazu, den du selbst eintippst. Die nötige Programmbibliothek lädt der Browser dabei von jsDelivr. Dabei können Daten in Länder außerhalb der EU übertragen werden. Mehr steht im Spiel unter Datenschutz.</p>
      <h2>5. Links zum Shop</h2><p>Die Kekswelt enthält Links zu unserem Shop. Erst wenn du darauf tippst, wird der Shop geöffnet. Dort gilt die Datenschutzerklärung des Shops.</p>
      <h2>6. Kontakt per E-Mail</h2><p>Wenn du uns schreibst, verwenden wir deine Angaben nur, um dir zu antworten (Art. 6 Abs. 1 lit. b oder f DSGVO). Wir löschen sie, wenn sie nicht mehr gebraucht werden und keine gesetzliche Pflicht zum Aufbewahren besteht.</p>
      <h2>7. Deine Rechte</h2><p>Du hast das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21 DSGVO). Schreib uns einfach eine E-Mail. Du kannst dich auch bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel in deinem Bundesland.</p>
      <p class="klein">Stand: Dezember 2026</p>`,
    en: () => `<h1>Privacy policy</h1>
      <h2>1. Who is responsible?</h2><p>${a('en', 'name')}, ${a('en', 'strasse')}, ${a('en', 'ort')}, Germany, email: ${mail('en')}</p>
      <h2>2. In short</h2><ul><li>No sign-in, no names, no forms. Exception: Dice Trouble online, see point 4.</li><li>No advertising, no advertising cookies, no tracking.</li><li>Your game progress stays on your device.</li></ul>
      <h2>3. Hosting</h2><p>The Cookie World is hosted on GitHub Pages (GitHub Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA). When you visit, GitHub processes technically necessary data such as IP address, date and time, page visited and browser. This is needed to deliver the site securely (Art. 6 (1) (f) GDPR). Data may be transferred to the USA. GitHub states that it is certified under the EU-US Data Privacy Framework. More: <a href="https://docs.github.com/site-policy/privacy-policies/github-privacy-statement">GitHub privacy statement</a>.</p>
      <h2>4. Game progress on your device</h2><p>Your browser remembers on your device the chosen language, sound on or off, collected cookies, candies and lollipops, items you have placed and games you have already opened. One game also stores its own files so that it starts faster. This data is not sent to us. It is needed for the game to work the way you want (§ 25 (2) No. 2 TDDDG). You can delete it at any time in your browser settings.</p>
      <p><b>Dice Trouble online:</b> At Joti’s you can also play this game online, also with people you don’t know. Only if you choose “Online” are your moves, a random ID and your IP address sent through the service Supabase (Supabase Inc.). If you play with family and friends, the first name you type in is sent too. Your browser loads the program library for this from jsDelivr. Data may be transferred to countries outside the EU. You will find more in the game under Privacy policy.</p>
      <h2>5. Links to the shop</h2><p>The Cookie World contains links to our shop. The shop only opens when you tap them. The privacy policy of the shop applies there.</p>
      <h2>6. Contact by email</h2><p>If you write to us, we only use your details to answer you (Art. 6 (1) (b) or (f) GDPR). We delete them once they are no longer needed and there is no legal duty to keep them.</p>
      <h2>7. Your rights</h2><p>You have the right to access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction (Art. 18), data portability (Art. 20) and objection (Art. 21 GDPR). Just send us an email. You can also complain to a data protection supervisory authority.</p>
      <p class="klein">Last updated: December 2026</p>`,
    el: () => `<h1>Πολιτική απορρήτου</h1>
      <h2>1. Ποιος είναι υπεύθυνος;</h2><p>${a('el', 'name')}, ${a('el', 'strasse')}, ${a('el', 'ort')}, Γερμανία, email: ${mail('el')}</p>
      <h2>2. Με λίγα λόγια</h2><ul><li>Χωρίς σύνδεση, χωρίς ονόματα, χωρίς φόρμες. Εξαίρεση: «Μπελάς με τα ζάρια» online, βλέπε σημείο 4.</li><li>Χωρίς διαφημίσεις, χωρίς διαφημιστικά cookies, χωρίς παρακολούθηση.</li><li>Η πρόοδος του παιχνιδιού μένει στη συσκευή σου.</li></ul>
      <h2>3. Φιλοξενία</h2><p>Ο κόσμος των μπισκότων φιλοξενείται στο GitHub Pages (GitHub Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA). Κατά την επίσκεψη το GitHub επεξεργάζεται τεχνικά απαραίτητα δεδομένα, π.χ. διεύθυνση IP, ημερομηνία και ώρα, σελίδα και browser. Αυτό χρειάζεται για την ασφαλή λειτουργία της σελίδας (άρθ. 6 παρ. 1 στ. στ ΓΚΠΔ). Μπορεί να μεταφερθούν δεδομένα στις ΗΠΑ. Το GitHub δηλώνει ότι είναι πιστοποιημένο σύμφωνα με το EU-US Data Privacy Framework. Περισσότερα: <a href="https://docs.github.com/site-policy/privacy-policies/github-privacy-statement">Δήλωση απορρήτου του GitHub</a>.</p>
      <h2>4. Πρόοδος του παιχνιδιού στη συσκευή σου</h2><p>Ο browser θυμάται στη συσκευή σου τη γλώσσα, αν ο ήχος είναι ανοιχτός, τα μπισκότα, τις καραμέλες και τα γλειφιτζούρια που μάζεψες, όσα τοποθέτησες και τα παιχνίδια που άνοιξες. Ένα παιχνίδι αποθηκεύει και τα δικά του αρχεία για να ξεκινά πιο γρήγορα. Τα δεδομένα αυτά δεν στέλνονται σε εμάς. Χρειάζονται για να λειτουργεί το παιχνίδι όπως το θέλεις (§ 25 παρ. 2 αρ. 2 TDDDG). Μπορείς να τα διαγράψεις όποτε θέλεις από τις ρυθμίσεις του browser.</p>
      <p><b>«Μπελάς με τα ζάρια» online:</b> Στου Joti μπορείς να παίξεις αυτό το παιχνίδι και online, ακόμα και με άγνωστα άτομα. Μόνο αν επιλέξεις «Online», στέλνονται οι κινήσεις σου, ένα τυχαίο αναγνωριστικό και η διεύθυνση IP σου μέσω της υπηρεσίας Supabase (Supabase Inc.). Όταν παίζεις με οικογένεια και φίλους, στέλνεται και το μικρό όνομα που γράφεις εσύ. Ο browser φορτώνει τότε τη βιβλιοθήκη προγράμματος από το jsDelivr. Μπορεί να διαβιβαστούν δεδομένα σε χώρες εκτός ΕΕ. Περισσότερα θα βρεις μέσα στο παιχνίδι, στην «Προστασία δεδομένων».</p>
      <h2>5. Σύνδεσμοι προς το κατάστημα</h2><p>Υπάρχουν σύνδεσμοι προς το κατάστημά μας. Το κατάστημα ανοίγει μόνο αν τους πατήσεις. Εκεί ισχύει η πολιτική απορρήτου του καταστήματος.</p>
      <h2>6. Επικοινωνία με email</h2><p>Αν μας γράψεις, χρησιμοποιούμε τα στοιχεία σου μόνο για να σου απαντήσουμε (άρθ. 6 παρ. 1 στ. β ή στ ΓΚΠΔ). Τα διαγράφουμε όταν δεν χρειάζονται πια και δεν υπάρχει νόμιμη υποχρέωση διατήρησης.</p>
      <h2>7. Τα δικαιώματά σου</h2><p>Έχεις δικαίωμα πρόσβασης (άρθ. 15), διόρθωσης (άρθ. 16), διαγραφής (άρθ. 17), περιορισμού (άρθ. 18), φορητότητας (άρθ. 20) και εναντίωσης (άρθ. 21 ΓΚΠΔ). Απλώς στείλε μας ένα email. Μπορείς επίσης να υποβάλεις καταγγελία σε αρχή προστασίας δεδομένων.</p>
      <p class="klein">Ενημέρωση: Δεκέμβριος 2026</p>`,
  },
  agb: {
    de: () => `<h1>AGB</h1>
      <h2>1. Worum es geht</h2><p>Kikis Kekswelt ist eine Zugabe von ${a('de', 'name')} (Anschrift im <a href="impressum.html">Impressum</a>). In der Kekswelt selbst wird nichts für echtes Geld verkauft.</p>
      <h2>2. Kekse, Bonbons und Lollis</h2><p>Kekse, Bonbons und Lollis sind reines Spielgeld. Man kann sie nicht kaufen, nicht in echtes Geld umtauschen und nicht auszahlen lassen.</p>
      <h2>3. Nutzung</h2><p>Du darfst die Kekswelt privat spielen. Spiele, Figuren und Bilder dürfen ohne unsere Erlaubnis nicht kopiert, verkauft oder veröffentlicht werden.</p>
      <h2>4. Spielstand</h2><p>Der Spielstand liegt nur auf deinem Gerät. Löschst du die Browser-Daten oder wechselst du das Gerät, ist er weg. Wir können ihn nicht wiederherstellen.</p>
      <h2>5. Haftung</h2><p>Wir haften unbeschränkt bei Vorsatz, grober Fahrlässigkeit und bei Verletzung von Leben, Körper oder Gesundheit. Bei leichter Fahrlässigkeit haften wir nur bei Verletzung wesentlicher Vertragspflichten und begrenzt auf den vorhersehbaren, typischen Schaden. Gesetzliche Rechte bleiben unberührt.</p>
      <h2>6. Einkaufen im Shop</h2><p>Kaufst du etwas in unserem Shop, gelten dafür die <a href="${SHOP}agb.html">AGB des Shops</a>.</p>
      <p class="klein">Stand: Dezember 2026</p>`,
    en: () => `<h1>Terms</h1>
      <h2>1. What this is about</h2><p>Kiki's Cookie World is an extra provided by ${a('en', 'name')} (address in the <a href="impressum.html">legal notice</a>). Nothing is sold for real money inside the Cookie World.</p>
      <h2>2. Cookies, candies and lollipops</h2><p>Cookies, candies and lollipops are play money only. They cannot be bought, exchanged for real money or paid out.</p>
      <h2>3. Use</h2><p>You may play the Cookie World privately. Games, characters and pictures may not be copied, sold or published without our permission.</p>
      <h2>4. Game progress</h2><p>Your progress is stored only on your device. If you delete your browser data or change your device, it is gone. We cannot restore it.</p>
      <h2>5. Liability</h2><p>We are liable without limitation for intent, gross negligence and injury to life, body or health. For slight negligence we are only liable for breach of essential contractual duties and limited to the foreseeable, typical damage. Statutory rights remain unaffected.</p>
      <h2>6. Buying in the shop</h2><p>If you buy something in our shop, the <a href="${SHOP}agb.html">terms of the shop</a> apply.</p>
      <p class="klein">Last updated: December 2026</p>`,
    el: () => `<h1>Όροι χρήσης</h1>
      <h2>1. Περί τίνος πρόκειται</h2><p>Ο κόσμος των μπισκότων της Κίκι είναι ένα δωράκι από: ${a('el', 'name')} (διεύθυνση στα <a href="impressum.html">στοιχεία ταυτότητας</a>). Μέσα στον κόσμο των μπισκότων δεν πωλείται τίποτα με αληθινά χρήματα.</p>
      <h2>2. Μπισκότα, καραμέλες και γλειφιτζούρια</h2><p>Τα μπισκότα, οι καραμέλες και τα γλειφιτζούρια είναι μόνο χρήματα του παιχνιδιού. Δεν αγοράζονται, δεν ανταλλάσσονται με αληθινά χρήματα και δεν εξαργυρώνονται.</p>
      <h2>3. Χρήση</h2><p>Μπορείς να παίζεις ιδιωτικά. Τα παιχνίδια, οι φιγούρες και οι εικόνες δεν επιτρέπεται να αντιγραφούν, να πουληθούν ή να δημοσιευτούν χωρίς την άδειά μας.</p>
      <h2>4. Πρόοδος του παιχνιδιού</h2><p>Η πρόοδος αποθηκεύεται μόνο στη συσκευή σου. Αν διαγράψεις τα δεδομένα του browser ή αλλάξεις συσκευή, χάνεται. Δεν μπορούμε να την επαναφέρουμε.</p>
      <h2>5. Ευθύνη</h2><p>Ευθυνόμαστε απεριόριστα για πρόθεση, βαριά αμέλεια και βλάβη της ζωής, του σώματος ή της υγείας. Για ελαφριά αμέλεια ευθυνόμαστε μόνο για παράβαση ουσιωδών συμβατικών υποχρεώσεων και μέχρι την προβλέψιμη, τυπική ζημία. Τα νόμιμα δικαιώματα δεν θίγονται.</p>
      <h2>6. Αγορές στο κατάστημα</h2><p>Για αγορές στο κατάστημά μας ισχύουν οι <a href="${SHOP}agb.html">όροι του καταστήματος</a>.</p>
      <p class="klein">Ενημέρωση: Δεκέμβριος 2026</p>`,
  },
  widerruf: {
    de: () => `<h1>Widerrufsrecht</h1>
      <h2>In der Kekswelt</h2><p>In der Kekswelt kann man nichts für echtes Geld kaufen oder bestellen. Hier entsteht also kein Kauf, den man widerrufen müsste.</p>
      <h2>Bei Einkäufen im Shop</h2><p>Hast du in unserem Shop etwas gekauft, findest du dort die <a href="${SHOP}widerruf.html">Widerrufsbelehrung</a> mit Fristen und Formular. Dein gesetzliches Widerrufsrecht wird durch die Kekswelt nicht eingeschränkt.</p>
      <h2>Fragen</h2><p>Schreib uns einfach: ${mail('de')}</p>`,
    en: () => `<h1>Right of withdrawal</h1>
      <h2>In the Cookie World</h2><p>Nothing can be bought or ordered for real money inside the Cookie World. So there is no purchase here that you would need to withdraw from.</p>
      <h2>Purchases in the shop</h2><p>If you bought something in our shop, you will find the <a href="${SHOP}widerruf.html">information on the right of withdrawal</a> there, with deadlines and form. The Cookie World does not limit your statutory right of withdrawal.</p>
      <h2>Questions</h2><p>Just write to us: ${mail('en')}</p>`,
    el: () => `<h1>Δικαίωμα υπαναχώρησης</h1>
      <h2>Στον κόσμο των μπισκότων</h2><p>Μέσα στον κόσμο των μπισκότων δεν μπορείς να αγοράσεις ή να παραγγείλεις κάτι με αληθινά χρήματα. Άρα δεν υπάρχει εδώ αγορά από την οποία θα χρειαζόταν να υπαναχωρήσεις.</p>
      <h2>Αγορές στο κατάστημα</h2><p>Αν αγόρασες κάτι στο κατάστημά μας, θα βρεις εκεί τις <a href="${SHOP}widerruf.html">πληροφορίες για το δικαίωμα υπαναχώρησης</a> με προθεσμίες και έντυπο. Ο κόσμος των μπισκότων δεν περιορίζει το νόμιμο δικαίωμά σου.</p>
      <h2>Ερωτήσεις</h2><p>Γράψε μας: ${mail('el')}</p>`,
  },
};
const LEISTE = {
  de: { impressum: 'Impressum', datenschutz: 'Datenschutz', agb: 'AGB', widerruf: 'Widerrufsrecht', karte: 'Zur Karte', verbindlich: '' },
  en: { impressum: 'Legal notice', datenschutz: 'Privacy', agb: 'Terms', widerruf: 'Right of withdrawal', karte: 'To the map', verbindlich: 'This translation is for your convenience. The German version applies.' },
  el: { impressum: 'Στοιχεία ταυτότητας', datenschutz: 'Απόρρητο', agb: 'Όροι χρήσης', widerruf: 'Υπαναχώρηση', karte: 'Στον χάρτη', verbindlich: 'Η μετάφραση υπάρχει για τη διευκόλυνσή σου. Ισχύει η γερμανική έκδοση.' },
};
const stil = document.createElement('style');
stil.textContent = `
  * { box-sizing: border-box; }
  body { margin: 0; padding-bottom: 70px; font-family: "Segoe UI", system-ui, sans-serif; line-height: 1.55; color: #2b2340; min-height: 100vh; background: linear-gradient(180deg, #f5eefc 0%, #e3f6f4 100%); }
  header { display: flex; justify-content: space-between; align-items: center; gap: 10px; max-width: 800px; margin: 0 auto; padding: 14px; }
  .karte { font-weight: 700; text-decoration: none; border-radius: 999px; padding: 9px 16px; background: #7049b8; color: #fff; }
  .sprache { display: flex; gap: 4px; }
  .sprache button { border: 1px solid #ddd0ea; background: #fff; color: inherit; border-radius: 999px; padding: 7px 12px; font: inherit; font-weight: 700; cursor: pointer; }
  .sprache button[aria-pressed="true"] { background: #7049b8; color: #fff; }
  main { max-width: 772px; margin: 0 auto; padding: 18px 22px 26px; background: #fff; border-radius: 18px; box-shadow: 0 8px 26px rgba(112, 73, 184, .18); overflow-wrap: anywhere; }
  h1 { color: #7049b8; margin: .2em 0 .5em; font-size: 1.6rem; } h2 { color: #8a5a22; font-size: 1.05rem; margin: 1.3em 0 .3em; } p { margin: .3em 0; }
  main a { color: #7049b8; } .klein { font-size: .85rem; color: #6b6280; } .gelb { background: #ffe66b; font-style: normal; padding: 0 .25em; border-radius: 4px; }
  .leiste { position: fixed; left: 0; right: 0; bottom: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 2px 6px; padding: 5px 8px; background: #fff; border-top: 2px solid #ddd0ea; }
  .leiste a { padding: 6px 9px; font-size: .88rem; font-weight: 700; color: #7049b8; text-decoration: none; border-radius: 999px; }
  .leiste a:hover, .leiste a:focus-visible, .leiste a[aria-current] { background: #efe6fb; }
  @media (max-width: 830px) { main { margin: 0 12px; } }
`;
document.head.appendChild(stil);
const seite = document.body.dataset.seite;
let sprache = 'de';
try { sprache = localStorage.getItem('kekswelt-sprache') || 'de'; } catch (e) { /* nichts gemerkt */ }
if (!LEISTE[sprache]) sprache = 'de';
function zeigen() {
  const t = LEISTE[sprache];
  document.documentElement.lang = sprache;
  document.title = t[seite] + ' – Kikis Kekswelt';
  document.body.innerHTML = `<header><a class="karte" href="./">${t.karte}</a><div class="sprache">`
    + [['de', 'DE'], ['en', 'EN'], ['el', 'ΕΛ']].map(([k, n]) => `<button data-sprache="${k}" aria-pressed="${k === sprache}">${n}</button>`).join('')
    + `</div></header><main>${t.verbindlich ? `<p class="klein">${t.verbindlich}</p>` : ''}${SEITEN[seite][sprache]()}</main><nav class="leiste">`
    + ['impressum', 'datenschutz', 'agb', 'widerruf'].map((k) => `<a href="${k}.html"${k === seite ? ' aria-current="page"' : ''}>${t[k]}</a>`).join('') + '</nav>';
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-sprache]'); if (!b) return;
  sprache = b.dataset.sprache; try { localStorage.setItem('kekswelt-sprache', sprache); } catch (f) { /* geht auch so */ }
  zeigen();
});
zeigen();
