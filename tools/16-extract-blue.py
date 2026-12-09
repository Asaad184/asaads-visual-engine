"""Rebuild the colour inventory directly from the supplied, unmodified PDF."""
from pathlib import Path
import json
import fitz
from flashcards import make_cards

root = Path(__file__).resolve().parents[1]
pdf = fitz.open(next((root / 'assets/source').glob('*.pdf')))
blue = 0x1854AE

# Title, top/bottom of the line baselines, optional x range and layout.
def region(title, start, end, x_min=0, x_max=1000, flow=False):
    return title, start, end, x_min, x_max, flow

spec = {
  1: ('bewerbung', [
    region('MERKE', 490, 530),
    region('Bewerbungszeitpunkt und Bewerbungsformen', 670, 698, flow=True)]),
  5: ('anschreiben', [region('Fragen zum Thema', 109, 551)]),
  6: ('anschreiben', [
    region(title, start, end, 420, 560, True)
    for title, start, end in [
      ('Briefkopf · Absender', 90, 100), ('Briefkopf · Datum', 150, 158), ('Briefkopf · Empfänger', 170, 179),
      ('Betreff', 228, 237), ('Anrede', 250, 258), ('Haupttext · Absatz 1', 270, 305),
      ('Haupttext · Absatz 2', 315, 362), ('Haupttext · Absatz 3', 375, 423), ('Haupttext · Absatz 4', 483, 506),
      ('Gruß', 517, 527), ('Unterschrift', 538, 548), ('Anlagen', 558, 569)]]),
  7: ('anrede', [
    region('Sie, sie oder sie?', 440, 465),
    region('Weitere Sätze', 565, 630), region('Hinweis', 640, 660, flow=True)]),
  9: ('anrede', [
    region('1. Aufgabe · Persönliche Anrede', 103, 180, flow=True),
    region('2. Aufgabe · Höfliche Anrede', 254, 345, flow=True),
    region('3. Aufgabe · Mein Praktikum – ein spannendes Erlebnis!', 409, 615, flow=True),
    region('Hinweis zu Aufgabe 1', 624, 635, flow=True)]),
  10: ('anrede', [
    region('4. Aufgabe · Mein Praktikum - Erfahrungsbericht', 89, 282, flow=True),
    region('Besprechung am 28. März in München', 297, 665, flow=True)]),
  11: ('anrede', [
    region('Station 3 · Aufgabe 1', 305, 457, flow=True),
    region('Aufgabe 2 · Groß oder klein?', 493, 672)]),
  12: ('anrede', [
    region('Aufgaben 1 und 2 · Liebe Gäste', 73, 247, flow=True),
    region('Aufgabe 3 · Stromliefervertrag', 292, 442, flow=True),
    region('Aufgabe 3 · Mathearbeit', 450, 580, flow=True)]),
  13: ('email', [
    region('Eingehende E-Mail · Anredepronomen', 245, 410, flow=True),
    region('Antwort · Datum und Betreff', 441, 530),
    region('Antwort · Mustertext', 545, 645, flow=True)]),
  16: ('lebenslauf', [region('Zusammenfassung', 665, 700, flow=True)]),
  19: ('test', [region('Fragen zum Text', 374, 618)]),
  20: ('test', [
    region('Richtige Schreibweise erkennen · Aufgaben 1–3', 207, 419, 420, 615),
    region('Richtige Schreibweise erkennen · Aufgaben 4–6', 207, 419, 615, 805)]),
  21: ('test', [
    region('Fehler erkennen · Aufgaben 41–60', 140, 470, 0, 422),
    region('Satzgrammatik · Fragen 16–18', 208, 368, 422, 805)]),
  22: ('das', [
    region(title, start, end, 320, 560, True)
    for title, start, end in [('Artikel',174,184),('Demonstrativpronomen',216,227),
      ('Relativpronomen',258,281),('Konjunktion',300,311)]
    ] + [region('Richtig oder falsch? → Kreuze an!', 483, 680)]),
  23: ('das', [
    region('Was bedeutet Teamarbeit? · Lückentext', 108, 304, flow=True),
    region('Was bedeutet Teamarbeit? · Wortarten', 321, 647)]),
  24: ('das', [region('Baristas – was Kaffeeexperten wissen müssen', 151, 383, flow=True)]),
  25: ('das', [region('M 15 „Das“ oder „dass“', 223, 681, flow=True)])
}

# Each interval is one note, label, paragraph, or completed answer spanning PDF lines.
# For the model email the body, including salutation and closing, is one answer.
joined = {
  1: [(670, 698, 0)], 6: [(270,305,420),(315,362,420),(375,423,420),(483,506,420)],
  7: [(640,660,0)], 12: [(222,247,0)], 13: [(545,645,0)],
  16: [(665,700,0)], 22: [(258,281,320)]
}

inventory = {}
audit = []
flashcards = []
for number, page in enumerate(pdf, 1):
    assert not page.get_images() and not list(page.annots()), number
    lines = []
    marks = [path for path in page.get_drawings()
             if path['color'] and path['color'][2] > .5 and path['color'][0] < .15 and path['color'][1] < .5]
    for block in page.get_text('dict')['blocks']:
        for line in block.get('lines', []):
            lines.append(line)
    found = {i for i,line in enumerate(lines) if any(s['color']==blue for s in line['spans'])}
    if not found:
        assert number not in spec and not marks
        audit.append((number,0,0,'—'))
        continue
    lesson, regions = spec[number]
    shown = set()
    joined_ids = set()
    mark_count = 0
    count = 0
    sections = []
    entries = {}
    for title, start, end, x_min, x_max, flow in regions:
        group = len(sections)
        selected = [(i, line) for i, line in enumerate(lines)
                    if start <= line['bbox'][1] < end and x_min <= line['bbox'][0] < x_max]
        selected.sort(key=lambda item: (round(item[1]['bbox'][1]),item[1]['bbox'][0]))
        rows = []
        last_y = None
        for i, line in selected:
            x, y, _, _ = line['bbox']
            if i in found:
                assert i not in shown, (number, title, i)
                shown.add(i)
            parts = []
            same_row = last_y is not None and abs(y-last_y)<1.5
            row_index = len(rows)-1 if same_row else len(rows)
            part_offset = len(rows[-1][1])+1 if same_row else 0
            for s in line['spans']:
                text = s['text'].replace('\x00 ', '')
                if s['color'] != blue:
                    parts.append(text)
                    continue
                key = next((j for j,(top,bottom,left) in enumerate(joined.get(number,[]))
                            if top <= y < bottom and x >= left), None)
                if key is None or key not in joined_ids:
                    count += 1
                    if key is not None:
                        joined_ids.add(key)
                bx, by, ex, ey = s['bbox']
                underlined = any(abs(m['rect'].x0 - bx) < 1 and abs(m['rect'].x1 - ex) < 1
                                 and abs(m['rect'].y0 - ey) < 4 for m in marks)
                mark_count += underlined
                mark_column = ('R' if bx < 500 else 'F') if number == 22 and text == 'X' else ''
                entry = ('group',key) if key is not None else ('item',group,i,len(parts))
                entries.setdefault(entry, []).append((group,row_index,part_offset+len(parts),text,underlined,mark_column))
                parts.append([text, underlined, mark_column])
            if number == 22 and title.startswith('Richtig') and 480 < x and all(isinstance(part,str) for part in parts):
                continue
            if same_row:
                rows[-1][1].extend(['   ',*parts])
            else:
                new_paragraph = last_y is None or y-last_y > 17
                rows.append([new_paragraph,parts])
            last_y = y
        sections.append({'title': title,'flow': flow,'rows': rows})
    assert found == shown, (number, [
        (lines[i]['bbox'], ''.join(s['text'] for s in lines[i]['spans'])) for i in found - shown])
    assert mark_count == len(marks), (number,mark_count,len(marks))
    inventory[number] = {'lesson':lesson,'count':count,'underlines':mark_count,'sections':sections}
    cards = make_cards(number,lesson,sections,entries)
    assert len(cards)==count, number
    assert sum(underlined for card in cards for _,underlined in card['answer'])==mark_count, number
    flashcards.extend(cards)
    audit.append((number,count,mark_count,', '.join(title for title,*_ in regions)))

(root / 'blue-content.js').write_text('const bluePages = ' + json.dumps(inventory,ensure_ascii=False,indent=2) + ';\n', encoding='utf-8')
(root / 'pdf-flashcards.js').write_text('const pdfFlashcards = ' + json.dumps(flashcards,ensure_ascii=False,separators=(',',':')) + ';\n', encoding='utf-8')
header = '''# Prüfprotokoll der blauen PDF-Einträge

Geprüft wurde die mitgelieferte Schulfassung „Deutsch · Arbeitsblätter 01 / 25 bis 25 / 25“. Alle 25 Seiten wurden nach sichtbarem blauen Text und blauen Markierungen geprüft. Die PDF enthält keine eingebetteten Bilder oder separaten Anmerkungen.

Gezählt wird jede einzelne Einsetzung, markierte Antwort, beschriftete Briefstelle oder eigenständige Notiz. Zeilenumbrüche innerhalb eines Eintrags gelten als ein Eintrag. Auf S. 13 zählen Datum, Betreff und Antworttext je einmal. Die 14 Unterstreichungen auf S. 09 markieren dieselben Wörter und sind in der Gesamtzahl jeweils einmal enthalten.

| PDF-Seite | Blaue Einträge | Davon unterstrichen | Stelle im Lernstudio |
| --- | ---: | ---: | --- |
'''
items = ''.join(f'| {n:02d} | {count} | {marks} | {title} |\n' for n,count,marks,title in audit)
total = sum(count for _,count,_,_ in audit)
(root / 'BLAU-AUDIT.md').write_text(header + items + f'| **Gesamt** | **{total}** | **14** | |\n', encoding='utf-8')
print([(n,count) for n,count,_,_ in audit], 'total', total)
