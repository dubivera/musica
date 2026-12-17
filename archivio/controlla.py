#!/usr/bin/env python3
"""Controlla le tabelle dell'archivio e, solo se sono tutte corrette, prepara i file letti dal sito.

Se trova un errore si ferma e scrive riga e motivo: il sito resta alla versione precedente.
"""
import csv, json, re, sys
from pathlib import Path

QUI = Path(__file__).resolve().parent
TABELLE = {
    'fonti': ['id', 'autore', 'titolo', 'editore', 'data', 'tipo', 'lingua', 'argomento', 'link', 'altri_link', 'nota', 'dove', 'stato'],
    'notizie': ['id', 'numero', 'titolo', 'tema', 'verdetto', 'data', 'affermazione', 'verifica', 'pagina'],
    'enti': ['nome', 'link', 'a_cosa_serve'],
    'libri': ['id', 'titolo', 'autore', 'descrizione', 'pagina', 'copertina', 'stato'],
    'pubblicazioni': ['id', 'dove', 'titolo', 'data', 'link'],
}
OBBLIGATORI = {
    'fonti': ['id', 'titolo', 'dove', 'stato'],
    'notizie': ['id', 'numero', 'titolo', 'verdetto', 'data', 'affermazione', 'verifica'],
    'enti': ['nome', 'link'],
    'libri': ['id', 'titolo', 'stato'],
    'pubblicazioni': ['id', 'dove', 'titolo', 'link'],
}
errori = []


def errore(tab, riga, testo):
    errori.append(f'{tab}.csv, riga {riga}: {testo}')


def link_ok(u):
    return re.fullmatch(r'https?://[^\s<>"]+', u) is not None


def leggi(tab):
    righe = []
    with open(QUI / f'{tab}.csv', encoding='utf-8-sig', newline='') as f:
        r = csv.reader(f, strict=True)
        try:
            testa = next(r)
            if testa != TABELLE[tab]:
                errore(tab, 1, 'i nomi delle colonne sono cambiati, devono essere: ' + ', '.join(TABELLE[tab]))
                return righe
            for c in r:
                n = r.line_num
                if not any(x.strip() for x in c):
                    continue
                if len(c) != len(testa):
                    errore(tab, n, f'ci sono {len(c)} colonne invece di {len(testa)}: forse un testo con una virgola non è fra virgolette')
                    continue
                o = {k: v.strip() for k, v in zip(testa, c)}
                o['_n'] = n
                for k in OBBLIGATORI[tab]:
                    if not o[k]:
                        errore(tab, n, f'manca "{k}"')
                righe.append(o)
        except csv.Error as e:
            errore(tab, r.line_num, f'virgolette non chiuse o scritte male ({e})')
    return righe


T = {t: leggi(t) for t in TABELLE}

for tab, campo in (('fonti', 'link'), ('enti', 'link'), ('libri', 'pagina'), ('libri', 'copertina'), ('notizie', 'pagina'), ('pubblicazioni', 'link')):
    for o in T[tab]:
        if o[campo] and not link_ok(o[campo]):
            errore(tab, o['_n'], f'"{campo}" non è un indirizzo valido: {o[campo]}')

for o in T['fonti']:
    if not o['link'] and o['stato'] == 'attiva':
        errore('fonti', o['_n'], 'una fonte attiva deve avere il link')
    if o['stato'] not in ('attiva', 'nascosta'):
        errore('fonti', o['_n'], 'lo stato può essere solo "attiva" o "nascosta"')


def doppi(tab, chiave, nome):
    visti = {}
    for o in T[tab]:
        k = chiave(o)
        if k in visti:
            errore(tab, o['_n'], f'{nome} già usato alla riga {visti[k]}')
        visti[k] = o['_n']


doppi('fonti', lambda o: o['id'], 'id')
doppi('notizie', lambda o: o['id'], 'id')
doppi('notizie', lambda o: o['numero'], 'numero')
doppi('libri', lambda o: o['id'], 'id')
doppi('pubblicazioni', lambda o: (o['dove'], o['id']), 'id')
for o in T['notizie']:
    if o['verdetto'] not in ('vera', 'falsa', 'dubbio'):
        errore('notizie', o['_n'], 'il verdetto può essere solo vera, falsa o dubbio')
    if not o['numero'].isdigit():
        errore('notizie', o['_n'], 'il numero deve essere una cifra')
for o in T['pubblicazioni']:
    if o['dove'] not in ('articolo', 'instagram'):
        errore('pubblicazioni', o['_n'], '"dove" può essere solo articolo o instagram')

posti = {('notizia', o['id']) for o in T['notizie']} | {(o['dove'], o['id']) for o in T['pubblicazioni']}
libri = {o['id'] for o in T['libri']}
fonti, codici = [], {}
for o in T['fonti']:
    usi = []
    for pezzo in filter(None, (p.strip() for p in o['dove'].split(';'))):
        m = re.fullmatch(r'([a-z0-9-]+)/([a-z0-9-]+)(?:@([0-9+]+))?', pezzo)
        if not m:
            errore('fonti', o['_n'], f'"dove" scritto male: {pezzo}')
            continue
        a, b, c = m.groups()
        if a in libri:
            if (a, b) in codici:
                errore('fonti', o['_n'], f'il codice {b} del libro {a} è già usato alla riga {codici[(a, b)]}')
            codici[(a, b)] = o['_n']
            usi.append({'in': a, 'n': b, 'c': [int(x) for x in (c or '').split('+') if x]})
        elif (a, b) in posti:
            usi.append({'in': a, 'n': b})
        else:
            errore('fonti', o['_n'], f'"{pezzo}" non esiste nelle altre tabelle')
    altri = []
    for pezzo in filter(None, (p.strip() for p in o['altri_link'].split(' ; '))):
        t, s, u = pezzo.rpartition(' | ')
        if not s or not link_ok(u):
            errore('fonti', o['_n'], f'"altri_link" va scritto: testo | indirizzo ({pezzo})')
        else:
            altri.append({'t': t, 'u': u})
    if o['stato'] == 'attiva':
        fonti.append({'id': o['id'], 'a': o['autore'], 't': o['titolo'], 'e': o['editore'], 'd': o['data'], 'tipo': o['tipo'],
                      'l': o['lingua'], 'g': o['argomento'], 'u': o['link'], 'x': altri, 'w': o['nota'], 'usi': usi})

if errori:
    print('Il sito NON è stato aggiornato. Da correggere:')
    for e in errori:
        print(' -', e)
        print(f'::error::{e}')
    sys.exit(1)


def pulito(tab):
    return [{k: v for k, v in o.items() if k != '_n'} for o in T[tab]]


def js(x):
    return json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')


AVVISO = '// File preparato da archivio/controlla.py: non modificarlo a mano, cambia le tabelle in archivio/.\n'
notizie = sorted(pulito('notizie'), key=lambda o: int(o['numero']))
tutto = {'libri': pulito('libri'), 'pubblicazioni': pulito('pubblicazioni'), 'notizie': notizie, 'enti': pulito('enti'), 'fonti': fonti}
(QUI / 'archivio.js').write_text(AVVISO + 'window.DUBIVERA=' + js(tutto) + ';\n', encoding='utf-8')

# Elenco per la pagina /p/prompt.html (indirizzo del QR stampato)
numerate, altre = [], []
for f in fonti:
    for u in f['usi']:
        if u['in'] != 'prompt':
            continue
        r = {'c': u['c'], 'a': f['a'], 't': f['t'], 'u': f['u'], 'e': ', '.join(filter(None, [f['e'], f['d']])), 'w': f['w'], 'x': f['x']}
        if u['n'].isdigit():
            numerate.append({'n': u['n'], **r})
        else:
            altre.append({'id': u['n'], 'l': ' e '.join('Prologo' if c == 0 else f'Cap. {c}' for c in u['c']), **r})
numerate.sort(key=lambda r: r['n'])
(QUI.parent / 'fonti' / 'prompt.js').write_text(
    AVVISO + 'window.FONTI_PROMPT=' + js(numerate) + ';\nwindow.FONTI_PROMPT_ALTRI=' + js(altre) + ';\n', encoding='utf-8')
print(f'Tutto corretto: {len(fonti)} fonti, {len(notizie)} notizie, {len(T["libri"])} libri, {len(T["pubblicazioni"])} pubblicazioni, {len(T["enti"])} enti.')
