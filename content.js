const q = (page, prompt, options, correct, reason) => ({ page, prompt, options, correct, reason });
const input = (page, prompt, answer, reason) => ({ page, prompt, answer, reason });
const modules = [
  {
    id: 'bewerbung', title: 'Bewerbungshilfen im Internet', card: 'Die Bewerbung', topic: 'Schreiben · AS 3', pages: [1,2,3], type: 'Schreiben', time: 8,
    desc: 'Von der Bewerbungsmappe bis zum Vorstellungsgespräch.',
    lead: 'Wann bewirbst du dich, was gehört in deine Bewerbungsmappe und was solltest du vor dem Abschicken prüfen?',
    visual: 'Der Ablauf des Bewerbungsverfahrens',
    steps: [
      ['Bewerbung','Anschreiben, Lebenslauf und Zeugnisse','Verfasse das Anschreiben für jedes Unternehmen individuell. Bewerben kannst du dich per E-Mail, per Post oder online.'],
      ['Einstellungstest','Möglicher Zwischenschritt','Manche Betriebe laden dich nach der Bewerbung zu einem Einstellungstest ein.'],
      ['Vorstellungsgespräch','Persönliches Kennenlernen','Auf die Bewerbung und gegebenenfalls den Einstellungstest folgt das Vorstellungsgespräch.']
    ],
    notes: [
      ['Bewerbungszeitpunkt','Möglichst ein Jahr vor Ausbildungsbeginn bewerben. Die meisten dualen Ausbildungen beginnen im August oder September.',1],
      ['Warum ist eine gute Rechtschreibung wichtig?','Prüfe Rechtschreibung, Grammatik und Zeichensetzung. Eine Software erkennt manche Fehler im Kontext nicht, etwa in „Wir Fliegen in den Urlaub“. Richtig ist „Wir fliegen in den Urlaub“.',2],
      ['Typische Rechtschreibfehler in der Bewerbung','Substantive und Eigennamen schreibt man groß, ebenso substantivierte Verben und Adjektive. Vergleiche „Ich spreche fließend Englisch“ und „die englische Sprache“.',3]
    ],
    quiz: [
      q(1,'Was gehört in die Bewerbungsmappe?',['Anschreiben, Lebenslauf und Zeugnisse','Nur Anschreiben und Zeugnisse','Anschreiben und Ergebnis des Einstellungstests'],0,'Das Arbeitsblatt nennt Anschreiben, Lebenslauf und Zeugnisse.'),
      q(1,'Wann solltest du dich möglichst bewerben?',['Nach Ausbildungsbeginn','Etwa ein Jahr vor Ausbildungsbeginn','Immer erst im zweiten Schulhalbjahr'],1,'Viele Unternehmen suchen ihre Auszubildenden ein Jahr vor dem Start.'),
      q(1,'Welche Bewerbungsformen nennt das Arbeitsblatt?',['Nur per Post','Per Post und persönlich','Per E-Mail, per Post oder online'],2,'Alle drei Wege kommen im Infotext vor.'),
      q(2,'Welche Form stimmt?',['Wir Fliegen in den Urlaub.','Wir fliegen in den Urlaub.'],1,'„fliegen“ ist in diesem Satz ein Verb.'),
      q(3,'Welche Form stimmt?',['Ich spreche fließend englisch.','Ich spreche fließend Englisch.'],1,'Die Sprachbezeichnung steht hier als Substantiv.'),
      q(3,'Welche Form der Anrede passt in den Satz? „Beiliegend sende ich ___ meine Bewerbungsunterlagen.“',['ihnen','Ihnen'],1,'Die höfliche Anrede „Ihnen“ wird großgeschrieben.')
    ],
  },
  {
    id: 'anrede', title: 'Anredepronomen: Anrede im Brief und in einer E-Mail', card: 'Anredepronomen', topic: 'Grammatik · AS 7', pages: [7,8,9,10,11,12,14], type: 'Grammatik', time: 14,
    desc: '„Sie“, „sie“ oder „sie“? Erkenne, wer gemeint ist.',
    lead: 'Die Schreibweise hängt davon ab, ob du jemanden höflich ansprichst oder über jemanden oder etwas sprichst.',
    visual: 'Sie, sie oder sie?',
    steps: [
      ['3. Person Singular','Sie fährt ein blaues Auto.','Am Satzanfang steht „Sie“ groß. „fährt“ zeigt hier den Singular. Im Satzinneren steht „sie“ klein.'],
      ['3. Person Plural','Sie fahren mit der S-Bahn nach München.','Hier wird über mehrere Personen gesprochen. „sie“ als Personalpronomen steht im Satzinneren klein. Je nach Kontext kann am Satzanfang auch eine höfliche Anrede gemeint sein.'],
      ['Höflichkeitsform','Können Sie mich bitte zum Arzt fahren?','Wer jemanden höflich direkt anspricht, schreibt „Sie“, „Ihnen“, „Ihr“ und die zugehörigen Formen groß.']
    ],
    notes: [
      ['Die Kleinschreibung der Anrede im persönlichen Brief/ Email','Das Blatt übt bei vertrauten Personen die Kleinschreibung, zum Beispiel „du“, „dir“, „deine“ und „euch“.',8],
      ['Der Unterschied zwischen Anrede-, Personal- und Possessivpronomen','„Bitte parken Sie Ihr Auto woanders!“ ist eine Anrede. In „Tina nickte und sie parkte ihr Auto woanders“ ist „sie“ ein Personalpronomen. „ihr“ drückt Besitz aus.',11],
      ['Tabelle zu den Personalpronomen im Nominativ, Akkusativ und Dativ','Die interaktive Tabelle übernimmt die Formen aus dem Arbeitsblatt. Die vollständige Tabelle der Possessivartikel steht ebenfalls auf der Originalseite.',14]
    ],
    quiz: [
      q(7,'„Sie singt ein Lied.“ Was zeigt „singt“?',['3. Person Singular','3. Person Plural','Höflichkeitsform'],0,'„singt“ zeigt, dass von einer Person die Rede ist.'),
      q(7,'„Ich verstehe Sie nicht, bitte sprechen Sie langsamer!“',['3. Person Singular','3. Person Plural','Höflichkeitsform'],2,'Hier wird eine Person direkt höflich angesprochen.'),
      q(8,'„Frau Stiel, ich habe ___ leider vergessen!“ Gemeint sind die Hausaufgaben.',['sie','Sie'],0,'„sie“ bezieht sich auf die Hausaufgaben.'),
      input(9,'„Ich habe ___ ja schon öfter gefragt, wie dein Praktikum damals war.“','dich','„dich“ ist eine persönliche Anredeform.'),
      input(10,'„Ich wollte ___ gerne ein kurzes Update zu meinem Praktikum geben!“','Ihnen','Die höfliche Form „Ihnen“ wird großgeschrieben.'),
      input(11,'„Sobald unsere Buchhalterin wiederkommt, erhalten Sie ___ Lohn, Herr Schuster.“','Ihren','Der Possessivartikel gehört hier zur höflichen Anrede.'),
      q(12,'„Liebe Gäste, bitte werfen Sie Ihre Zigarettenkippen nicht auf den Boden, ___ gehören in den Müll!“',['sie','Sie'],0,'„sie“ bezieht sich auf die Zigarettenkippen. „Sie“ würde die Gäste direkt ansprechen.'),
      q(14,'Welche Dativform gehört zu „du“?',['dich','dir','Ihnen'],1,'Die Formen lauten „du“, „dich“, „dir“.')
    ],
  },
  {
    id: 'test', title: 'Der Einstellungstest', card: 'Der Einstellungstest', topic: 'Bewerbung · AS 3', pages: [18,19,20,21], type: 'Schreiben', time: 15,
    desc: 'Trainiere Rechtschreibung und Sprachverständnis.',
    lead: 'Wie prüfen Betriebe die Eignung von Bewerberinnen und Bewerbern? Lerne die Aufgabentypen kennen und probiere sie unter Zeitdruck aus.',
    visual: 'Aufgabentypen im Einstellungstest',
    steps: [
      ['Multiple-Choice','Richtige Schreibweise erkennen','Du markierst aus mehreren Vorschlägen die richtige Schreibweise. Auf S. 20 sind dafür fünf Minuten vorgesehen.'],
      ['Fehler erkennen','Rechtschreibfehler korrigieren','Schreibe die richtige Form. Wörter, die bereits richtig sind, müssen nicht korrigiert werden. Auf S. 21 sind dafür zehn Minuten vorgesehen.'],
      ['Satzgrammatik','Sprachverständnis prüfen','Bestimme etwa den Artikel, den Akkusativ oder die Wortart. Die Beispiele stehen auf S. 21.']
    ],
    notes: [
      ['Der Einstellungstest als Auswahlinstrument','Die Tests sollen Kompetenzprofile liefern und die Eignung vergleichbar machen. Die Aufgaben werden passend zum Beruf ausgewählt.',18],
      ['Die Aussagekraft von Einstellungstests','Sozialkompetenz und emotionale Intelligenz lassen sich laut Infotext im Gespräch oder Assessment Center besser beurteilen. Ein Test ist eine Momentaufnahme.',19],
      ['Vorbereitung auf den Einstellungstest','Die Lösungen zu S. 19 nennen Ratgeber, Materialien der Agentur für Arbeit und Online-Tests.',19],
      ['Nachschlagen hilft','„Frisör“ und „Friseur“ sind möglich. „Foto“ wird mit f, „Pharmaindustrie“ mit ph geschrieben. Bei Unsicherheit hilft ein Wörterbuch.',20]
    ],
    quiz: [
      q(18,'Wozu dienen standardisierte Einstellungstests?',['Die Unterlagen zu ersetzen','Kompetenzprofile zu gewinnen und Eignung zu vergleichen','Sozialkompetenz vollständig zu beurteilen'],1,'Der Infotext beschreibt die Tests als Auswahlinstrument zum objektiven Vergleich.'),
      q(19,'Was lässt sich schriftlich schlecht abprüfen?',['Rechtschreibung','Grundrechenarten','Sozialkompetenz und emotionale Intelligenz'],2,'Der Infotext nennt diese Kompetenzen als Grenzen schriftlicher Tests.')
    ],
  },
  {
    id: 'anschreiben', title: 'Wie schreibe ich ein Anschreiben?', card: 'Das Anschreiben', topic: 'Schreiben · AS 3', pages: [4,5,6], type: 'Schreiben', time: 12,
    desc: 'Entdecke den Aufbau eines Bewerbungsschreibens.',
    lead: 'Das Arbeitsblatt beschreibt das Bewerbungsschreiben als „halbprivaten Brief“. Erkunde am Brief, wo die Bausteine im Unterrichtsmuster stehen.',
    visual: 'Aufbau Anschreiben',
    steps: [
      ['Absender und Datum','Zeile 5','Die Kontaktdaten des Absenders stehen links. Ort und Datum stehen rechts.'],
      ['Empfänger','Zeile 15, links','Hier stehen die Kontaktdaten des Unternehmens.'],
      ['Betreff','Zeile 24','Der Betreff gibt das Thema kurz an. In der Vorlage steht weder das Wort „Betreff“ noch ein abschließender Punkt.'],
      ['Anrede','Sehr geehrter Herr Dr. Beier,','Nach zwei Leerzeilen folgt die Anrede mit Komma. Eine Leerzeile danach beginnt der Haupttext klein.'],
      ['Haupttext','Vier Bausteine aus S. 06','Informationsquelle und Bewerbungssatz, schulische Informationen, praktische Erfahrungen und persönliche Stärken sowie die Bitte um ein Vorstellungsgespräch.'],
      ['Grußformel und Anlagen','Freundliche Grüße','Die Grußformel steht ohne Komma. Danach folgen Unterschrift und Anlagenvermerk. Lebenslauf und Zeugnisse beilegen.']
    ],
    notes: [
      ['Was soll in den Haupttext des Anschreibens hinein?','Stelle dich vor und gehe auf die Einladung zu einem Vorstellungsgespräch ein. Das Arbeitsblatt unterscheidet einen sachlichen Stil mit Standardformulierungen und einen individuelleren Stil.',4],
      ['Ist es okay, eine Vorlage oder KI für mein Anschreiben zu verwenden?','Vorlagen können beim Strukturieren helfen. Formuliere den Inhalt persönlich und passe ihn an das Unternehmen an.',4]
    ],
    quiz: [
      q(5,'Wo beginnt der Empfängerblock?',['Zeile 5, links','Zeile 15, links','Zeile 24, rechts'],1,'Im Unterrichtsmuster steht der Empfängerblock ab Zeile 15 links.'),
      q(5,'Warum steht im Muster hinter dem Betreff kein Punkt?',['Weil er kein vollständiger Satz ist','Weil er mit einem Komma endet','Weil der Haupttext folgt'],0,'Der Betreff fasst das Thema in Kurzform zusammen.'),
      q(6,'Welcher Baustein steht im Muster unmittelbar vor der Grußformel?',['Der Anlagenvermerk','Die Bitte um ein Vorstellungsgespräch','Der Empfänger'],1,'Die Bitte um ein Vorstellungsgespräch schließt den Haupttext ab.')
    ],
    writing: { prompt: 'Verfasse ein Anschreiben anhand des Aufbaus auf S. 04 und des Beispiels auf S. 06.', criteria: ['Absender, Ort und Datum sowie Empfänger stehen im Briefkopf.', 'Betreff und persönliche Anrede stehen vor dem Haupttext.', 'Der Haupttext nennt die Informationsquelle, die schulische Laufbahn sowie Erfahrungen und Stärken.', 'Du bittest um ein Vorstellungsgespräch und ergänzt Grußformel, Unterschrift und Anlagen.'], sample: 'Das vollständige Muster „Aufbau Anschreiben“ findest du auf S. 06.' }
  },
  {
    id: 'lebenslauf', title: 'Der Lebenslauf', card: 'Der Lebenslauf', topic: 'Schreiben · AS 3', pages: [15,16,17], type: 'Schreiben', time: 10,
    desc: 'Ordne deine Stationen und entwickle deinen Lebenslauf.',
    lead: 'Der Lebenslauf zeigt Schulbildung, praktische Erfahrungen, Kenntnisse und Fähigkeiten auf einen Blick.',
    visual: 'Was gehört in meinen Lebenslauf?',
    steps: [
      ['Persönliche Daten','Name und Kontaktdaten','Name, Adresse, Telefonnummer und E-Mail. Geburtsdatum und Geburtsort sind laut S. 16 freiwillig. Ein Foto ist laut S. 17 freiwillig.'],
      ['Schulbildung','Schulischer Werdegang','Führe deine Schulen auf. Wenn du noch zur Schule gehst, nenne deinen voraussichtlichen Abschluss.'],
      ['Praktische Erfahrungen','Praktika, Nebenjobs und weitere Erfahrungen','Nenne zum Beispiel ein Schülerpraktikum oder eine ehrenamtliche Tätigkeit.'],
      ['Kenntnisse und Fähigkeiten','Sprachkenntnisse, IT-Kenntnisse und Weiteres','Auch passende Hobbys können deine Eignung zeigen. Der Lebenslauf endet mit Datum und Unterschrift.']
    ],
    notes: [
      ['Unterschied chronologisch und antichronologisch','Chronologisch beginnt mit der ältesten Station. Antichronologisch beginnt mit der aktuellsten Station. Verwende die gewählte Reihenfolge einheitlich.',17]
    ],
    quiz: [
      q(15,'Unter welcher Rubrik steht das Schülerpraktikum?',['Persönliche Daten','Praktische Erfahrungen','Sprachkenntnisse'],1,'Praktika stehen im Muster unter „Praktische Erfahrungen“.'),
      q(16,'Was schließt den Lebenslauf ab?',['Datum und Unterschrift','Die Überschrift','Das Anschreiben'],0,'Das Arbeitsblatt nennt Datum und Unterschrift als Abschluss.'),
      q(17,'Welche Station steht antichronologisch zuerst?',['Die älteste','Die aktuellste'],1,'Antichronologisch geht es von der Gegenwart rückwärts.')
    ],
    writing: { prompt: 'Verfasse eine Zusammenfassung zu „Der Lebenslauf“ oder notiere eine Mindmap in Stichpunkten (S. 16).', criteria: ['Die Rubriken aus dem Arbeitsblatt sind enthalten.','Du erklärst chronologisch und antichronologisch.','Du nennst das freiwillige Foto sowie Datum und Unterschrift.'], sample: 'Der Lebenslauf enthält persönliche Daten, Schulbildung, praktische Erfahrungen, Kenntnisse, Fähigkeiten und ggf. Hobbys. Er endet mit Datum und Unterschrift. Die Stationen sollen einheitlich chronologisch oder antichronologisch geordnet sein. Ein Foto ist freiwillig; Hobbys sollten zur Stelle passen.' }
  },
  {
    id: 'email', title: 'Eine E-Mail beantworten', card: 'Eine E-Mail beantworten', topic: 'Büromanagement', pages: [13], type: 'Schreiben', time: 8,
    desc: 'Beantworte eine geschäftliche Nachricht zum Liefertermin.',
    lead: 'Spörer Büromöbel kann vier Büroregale nicht fristgerecht liefern. Antworte als Frau Markwart am gleichen Tag und gehe auf das Rabatt-Angebot ein.',
    visual: 'Von der Nachricht zur Antwort',
    steps: [
      ['Nachricht lesen','Ihre Bestellung vom 14. April 20__','Vier Büroregale sollten bis zum 30. Mai geliefert werden. Wegen eines Maschinenausfalls kann der Termin nicht eingehalten werden.'],
      ['Angebot prüfen','16. Juni und 20 % Preisnachlass','Spörer Büromöbel schlägt den neuen Liefertermin mit Preisnachlass vor. Ein Rücktritt wäre ebenfalls möglich.'],
      ['Antwort schreiben','Liefertermin und Rabatt bestätigen lassen','Die Musterlösung nimmt das Angebot an und bittet um Bestätigung des Liefertermins und des reduzierten Preises.']
    ],
    notes: [['Eine E-Mail beantworten','Schreibe die Antwort am 05. Mai. Achte auf Betreff, höfliche Anrede und Grußformel.',13]],
    quiz: [
      q(13,'Wie hoch ist der angebotene Preisnachlass?',['10 %','20 %','30 %'],1,'Spörer Büromöbel bietet 20 % Preisnachlass.'),
      q(13,'Was bittet die Musterantwort zu bestätigen?',['Den ursprünglichen Termin und den vollen Preis','Die Lieferadresse','Den neuen Liefertermin und den reduzierten Preis'],2,'Die Musterlösung bittet ausdrücklich um beides.')
    ],
    writing: { prompt: 'Schreibe die Antwort an Frau Sandmaier am 05. Mai 20__. Gehe auf das Rabatt-Angebot ein.', criteria: ['Die Nachricht hat einen passenden Betreff und eine höfliche Anrede.', 'Du nennst vier Büroregale, den 16. Juni und den Preisnachlass von 20 %.', 'Du bittest um Bestätigung von Termin und reduziertem Preis.', 'Du schließt die E-Mail mit Grußformel und Namen ab.'], sample: 'Sehr geehrte Frau Sandmaier,\n\nvielen Dank für Ihre Nachricht. Wir akzeptieren Ihr Angebot, die vier Büroregale bis spätestens zum 16. Juni mit einem Preisnachlass von 20 % zu liefern. Bitte bestätigen Sie uns den neuen Liefertermin und den reduzierten Preis.\n\nFreundliche Grüße\nLisa Markwart' }
  },
  {
    id: 'das', title: 'das oder dass.... ?', card: 'Das oder dass?', topic: 'Grammatik · AS 7', pages: [22,23,24,25], type: 'Grammatik', time: 14,
    desc: 'Bestimme die Wortart und wende die Ersatzprobe an.',
    lead: 'Es gibt drei Wortarten für „das“ und eine für „dass“. Prüfe, welche Aufgabe das Wort im Satz übernimmt.',
    visual: 'Verwendung von „das“ oder „dass“',
    steps: [
      ['Artikel','Das Praktikum hat mir wirklich gut gefallen.','„Das“ steht beim Nomen „Praktikum“. Die Ersatzprobe mit „dieses“ funktioniert.'],
      ['Demonstrativpronomen','Das hat mein Freund gesagt – ich nicht.','„Das“ weist auf etwas hin. Die Ersatzprobe mit „dieses“ funktioniert.'],
      ['Relativpronomen','Mein Handy, das ich neu gekauft habe, ist schon kaputt.','„das“ bezieht sich auf „Handy“. Es lässt sich durch „welches“ ersetzen.'],
      ['Konjunktion','Glaubst du wirklich, dass sie es schafft?','„dass“ leitet einen Nebensatz ein. Die Ersatzprobe mit „dieses“, „jenes“ oder „welches“ funktioniert hier nicht.']
    ],
    notes: [
      ['Richtig oder falsch?','Hinter einem Komma kann „das“ stehen. Ein dass-Satz kann auch vor dem Hauptsatz stehen und am Satzanfang beginnen.',22],
      ['Verwendung von „das“ oder „dass“','Man schreibt „dass“, wenn man nicht „dieses“, „jenes“ oder „welches“ einsetzen kann.',24],
      ['M 15 „Das“ oder „dass“','Die Abkürzungen lauten Artikel (A), Demonstrativpronomen (DP), Konjunktion (K) und Relativpronomen (RP).',25]
    ],
    quiz: [
      q(22,'„Mein Handy, das ich neu gekauft habe, ist schon kaputt.“ Welche Wortart ist „das“?',['Artikel','Demonstrativpronomen','Relativpronomen','Konjunktion'],2,'„das“ bezieht sich auf „Handy“ und lässt sich durch „welches“ ersetzen.'),
      q(22,'Wahr oder falsch? „Dass-Sätze stehen immer hinter einem Komma.“',['Richtig','Falsch'],1,'Ein dass-Satz kann auch am Satzanfang stehen.'),
      q(22,'Welche Wortart leitet einen dass-Satz ein?',['Artikel','Demonstrativpronomen','Relativpronomen','Konjunktion'],3,'„dass“ ist eine Konjunktion.'),
      input(23,'„Jedes Problem, ___ auftritt, sollte gemeinsam angegangen und gelöst werden.“','das','Relativpronomen. „welches“ passt in die Lücke.'),
      input(24,'„Das ist der Grund dafür, ___ die Nachfrage nach guten Baristas zunimmt.“','dass','Die Konjunktion leitet einen Nebensatz ein.'),
      q(25,'„Das bedeutet: Je mehr sinnvolle Details es gibt, desto besser.“ Welche Wortart ist „Das“?',['Artikel','Demonstrativpronomen','Konjunktion','Relativpronomen'],1,'„Das“ verweist auf den vorhergehenden Satz.')
    ],
  }
];
const spelling = [
  [['Antibiotikum','Antipiotikum','Antiebiotika','Antibioticka'],0],
  [['Konstrukzion','Konstrucktion','Konstruktion','Construction'],2],
  [['Journalistmus','Jurnalismus','Juornalismus','Journalismus'],3],
  [['ofiziell','offizziel','offiziell','offitiell'],2],
  [['Endschlossenheit','Entschlossenheit','Entschlossenheid','Entschlosenheit'],1],
  [['Fänomen','Phenomen','Phänomeen','Phänommen'],4,'Phänomen']
].map(([options,correct,word], i) => q(20, (i+1) + '. Welche Schreibweise stimmt?', [...options,'Keine Antwort ist richtig.'], correct, 'Die richtige Schreibweise lautet „' + (word || options[correct]) + '“.'));
const correction = [
 ['Kaffeernte','Kaffeeernte'],['pedantig','pedantisch'],['proggressiv','progressiv'],['Gallerie','Galerie'],['Ereigniss','Ereignis'],['Kommissar',''],['Kompromis','Kompromiss'],['Binennachfrage','Binnennachfrage'],['Quentchen','Quäntchen'],['Industri','Industrie'],['Maschiene','Maschine'],['in Bezug auf',''],['Komunikation','Kommunikation'],['Standart','Standard'],['Backterium','Bakterium'],['legitim',''],['konsekuent','konsequent'],['sich todlachen','sich totlachen'],['Reflechs','Reflex'],['Stehgreif','Stegreif']
].map(([word,answer], i)=> input(21, (i+41) + '. „' + word + '“', answer, answer ? 'Die richtige Form lautet „' + answer + '“.' : '„' + word + '“ ist bereits richtig.'));
const sentence = [
 q(21,'Frage 16 · Welches Wort ist ein Artikel?',['was','dem','es','mit','über'],1,'„dem“ ist ein Artikel.'),
 q(21,'Frage 17 · Welches Wort steht im Akkusativ?',['des Wassers','dem Baum','den Pflanzen','den Ball','der Tante'],3,'„den Ball“ steht im Akkusativ.'),
 q(21,'Frage 18 · Welches Wort ist kein Pronomen?',['ich','uns','sein','er','in'],4,'„in“ ist eine Präposition.')
];
const exams = [
 {id:'schreibweise', title:'Richtige Schreibweise erkennen', desc:'Wähle die richtige Schreibweise aus.', duration:300, items:spelling},
 {id:'fehler', title:'Fehler erkennen', desc:'Korrigiere das Wort. Lass das Feld bei bereits richtiger Schreibweise leer.', duration:600, items:correction},
 {id:'satz', title:'Satzgrammatik', desc:'Bestimme Artikel, Akkusativ oder Wortart.', duration:0, items:sentence}
];
const pronouns = [
 ['1. Person Singular','ich','mich','mir'],['2. Person Singular','du','dich','dir'],['3. Person Singular – maskulin','er','ihn','ihm'],['3. Person Singular – feminin','sie','sie','ihr'],['3. Person Singular – neutral','es','es','ihm'],['1. Person Plural','wir','uns','uns'],['2. Person Plural','ihr','euch','euch'],['3. Person Plural','sie','sie','ihnen'],['Höflichkeitsform','Sie','Sie','Ihnen']
];
const flashes = [
 ['Welche drei Teile gehören zur Bewerbung?','Anschreiben, Lebenslauf und Zeugnisse.',1,'Bewerbung'],
 ['Wann beginnt die Bewerbungsvorbereitung?','Möglichst ein Jahr vor Ausbildungsbeginn bewerben.',1,'Bewerbung'],
 ['Wie steht die Grußformel „Freundliche Grüße“ im Anschreiben?','Ohne Komma. Danach kommt die Unterschrift.',4,'Anschreiben'],
 ['Wo steht der Betreff im Unterrichtsmuster?','In Zeile 24. Er steht ohne Punkt.',4,'Anschreiben'],
 ['Wann wird „Ihnen“ großgeschrieben?','Bei einer höflichen direkten Anrede.',8,'Anredepronomen'],
 ['Was ist der Dativ von „sie“ im Plural?','ihnen.',14,'Anredepronomen'],
 ['Was bedeutet „antichronologisch“?','Die aktuellste Station steht zuerst. Danach gehst du rückwärts durch die Zeit.',17,'Lebenslauf'],
 ['Muss ein Foto in den Lebenslauf?','Das Foto ist freiwillig.',17,'Lebenslauf'],
 ['Was ist der Einstellungstest im Auswahlverfahren?','Die mögliche zweite Etappe nach der Bewerbung. Danach folgt meist das Vorstellungsgespräch.',18,'Einstellungstest'],
 ['Wie prüfst du „das“?','Versuche „dieses“, „jenes“ oder „welches“ einzusetzen.',24,'Das oder dass?'],
 ['Welche Wortart hat „dass“?','Konjunktion. „dass“ leitet einen Nebensatz ein.',22,'Das oder dass?'],
 ['Was bedeutet „RP“ in M 15?','Relativpronomen.',25,'Das oder dass?']
];
