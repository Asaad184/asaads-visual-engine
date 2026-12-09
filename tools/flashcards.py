"""Turn each audited PDF solution into one recall prompt."""
import re

letter_prompts = [
    'Wer schreibt das Anschreiben und in welcher Zeile stehen die Kontaktdaten?',
    'An wen geht das Anschreiben und in welcher Zeile steht diese Angabe?',
    'Welche beiden Angaben stehen rechts, und in welcher Zeile?',
    'Wie heißt die Überschrift zum Anlass des Schreibens und in welcher Zeile steht sie?',
    'Wie heißt die höfliche Begrüßung vor dem Haupttext?',
    'Wie heißt der Textteil nach der Anrede, und wie fängst du ihn an?',
    'Wie heißt der höfliche Abschluss vor der Unterschrift?',
    'Was setzt du unter die Grußformel?',
    'Wie heißen die beigefügten Dokumente?',
]
labels = [
    'Wie heißt die Stelle mit den Kontaktdaten der Bewerberin bzw. des Bewerbers?',
    'Wie heißt die Angabe mit dem Tag, an dem der Brief geschrieben wurde?',
    'Wie heißt die Stelle mit den Kontaktdaten des Betriebs?',
    'Wie heißt die Zeile mit dem Anlass des Schreibens?',
    'Wie heißt die Begrüßung am Anfang des Briefs?',
    'Wie ist der erste Absatz zum Telefongespräch im Muster beschriftet?',
    'Wie ist der zweite Absatz zur Berufsschule im Muster beschriftet?',
    'Wie ist der dritte Absatz zum Praktikum und zur Person im Muster beschriftet?',
    'Wie ist der letzte Absatz zum persönlichen Kennenlernen im Muster beschriftet?',
    'Wie heißt die Stelle mit „Freundliche Grüße“?',
    'Wie heißt die Stelle mit dem Namen nach der Grußformel?',
    'Wie ist die Liste mit Lebenslauf und Zeugniskopie beschriftet?',
]
fixed = {
    (1, 0, 0): 'Aus welchen drei Teilen besteht die Bewerbung laut MERKE-Tabelle?',
    (1, 0, 1): 'Welcher Schritt kann zwischen der Bewerbung und dem Vorstellungsgespräch liegen?',
    (1, 1, 0): 'Wann und auf welchen Wegen kann man sich bewerben?',
    (7, 2, 0): 'Was erklärt der Hinweis zur Bedeutung von „sie/Sie“ und zur Schreibung von „isst“?',
    (9, 3, 0): 'Wie viele persönliche Anrede- und Possessivpronomen enthält Aufgabe 1 tatsächlich?',
    (12, 0, 0): 'Warum ändert sich die Bedeutung von „Sie gehören in den Müll“, wenn „Sie“ großgeschrieben ist? Wie lautet die Korrektur?',
    (13, 1, 0): 'Welches Datum steht in der Antwort von Lisa Markwart auf die E-Mail zur verspäteten Lieferung?',
    (13, 1, 1): 'Wie lautet der Betreff der Antwort von Lisa Markwart?',
    (13, 2, 0): 'Formuliere die Antwort auf das Angebot, vier Büroregale bis zum 16. Juni mit 20 % Preisnachlass zu liefern. Bitte auch um Bestätigung.',
    (16, 0, 0): 'Was gehört laut Zusammenfassung in einen Lebenslauf? Wie werden die Stationen geordnet und welche Angaben sind freiwillig?',
}

def row_text(row):
    return ''.join(part if isinstance(part,str) else part[0] for part in row[1]).strip()

def cloze(rows, row, part):
    before = ''.join(p if isinstance(p,str) else p[0] for p in rows[row][1][:part])
    after = ''.join(p if isinstance(p,str) else p[0] for p in rows[row][1][part+1:])
    if len(before.strip()) < 50 and row and not rows[row][0]:
        before = row_text(rows[row-1]) + ' ' + before
    if len(after.strip()) < 55 and row+1 < len(rows) and not rows[row+1][0]:
        after += ' ' + row_text(rows[row+1])
    # Keep one local passage with the target hidden and nearby words intact.
    before = re.split(r'(?<=[.!?]) +(?=[A-ZÄÖÜ])',before)[-1]
    after = re.split(r'(?<=[.!?]) +(?=[A-ZÄÖÜ])',after)[0]
    if len(before) > 102:
        before = '… ' + before[-102:].split(' ',1)[-1]
    if len(after) > 107:
        after = after[:107].rsplit(' ',1)[0] + ' …'
    return (' '.join(before.split()) + ' ___ ' + ' '.join(after.split())).strip()

def make_cards(page, lesson, sections, entries):
    counts = {}
    cards = []
    for fragments in entries.values():
        group, row, part, _, _, _ = fragments[0]
        index = counts.get(group,0)
        counts[group] = index+1
        section = sections[group]
        rows = section['rows']
        prompt = fixed.get((page,group,index))
        note = ''
        if prompt:
            pass
        elif page==5 and index<len(letter_prompts):
            prompt = letter_prompts[index]
        elif page==6:
            prompt = labels[group]
        elif page in (5,19) or (page==11 and group==1):
            prompt = row_text(rows[row-1])
            if page==11:
                prompt = 'Schreibe den Satz in richtiger Groß- und Kleinschreibung.\n'+prompt
        elif page==20:
            start = next(i for i in range(row-1,-1,-1) if 'Welche Schreibweise' in row_text(rows[i]))
            end = next((i for i in range(row+1,len(rows)) if 'Welche Schreibweise' in row_text(rows[i])),len(rows))
            prompt = '\n'.join(row_text(entry) for entry in rows[start:end])
        elif page==21 and group==0:
            prompt = 'Korrigiere das Wort, falls es falsch geschrieben ist.\n'+''.join(rows[row][1][:part]).strip()
            if fragments[0][3]=='–':
                note = 'Der Strich bedeutet hier: keine Korrektur nötig.'
        elif page==21:
            prompt = row_text(rows[row-2])+' · '+row_text(rows[row-1])+'\n'+row_text(rows[row]).replace('●','○')
        elif page==22 and group<4:
            prompt = 'Wie lautet der Beispielsatz im Arbeitsblatt für die Wortart „'+section['title']+'“?'
        elif page==22:
            column = fragments[0][-1]
            prompt = 'Richtig oder falsch?\n'+''.join(rows[row][1][:part]).strip()
            note = 'R · Richtig' if column=='R' else 'F · Falsch'
        elif page==23 and group==1:
            slot = int(''.join(rows[row][1][:part]).strip())
            prompt = f'Welche Wortart steht bei Einsetzung {slot}?'
            if slot==14:
                prompt += '\n„… das Erlernen …“'
            else:
                text = ' '.join(row_text(entry) for entry in sections[0]['rows'])
                match = re.search(r'\b(?:[Dd]as|[Dd]ass) \('+str(slot)+r'\)',text)
                assert match, (slot,text)
                start,end=match.span()
                excerpt = (text[max(0,start-48):start].split(' ',1)[-1] if start>48 else text[:start])
                other = text[end:end+62].rsplit(' ',1)[0]
                prompt += '\n'+excerpt+'['+match[0]+']'+other
        else:
            intro = ('Ergänze das Wort und die Abkürzung der Wortart.' if page==25
                     else 'Ergänze das fehlende Wort in der Schreibweise des Arbeitsblatts.')
            prompt = intro+'\n'+cloze(rows,row,part)
        items = []
        for i, (_, _, _, text, underline, _) in enumerate(fragments):
            space = ' ' if i else ''
            if page==13 and group==2:
                if i==1 or text=='Freundliche Grüße':
                    space = '\n\n'
                elif i==len(fragments)-1:
                    space = '\n'
            items.append([space+text,underline])
        cards.append(dict(id=f'pdf-{page}-{group}-{index}', topic=lesson, page=page, group=group,
                          section=section['title'], prompt=prompt, answer=items, note=note))
    return cards
