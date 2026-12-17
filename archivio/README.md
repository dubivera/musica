# Archivio delle fonti di Dubivera

Un solo archivio per sito, libri e Instagram. **Si cambia una riga qui e il sito si aggiorna da solo** in circa 10-15 minuti, senza toccare Blogger.

| Tabella | Che cosa contiene |
|---|---|
| `fonti.csv` | tutte le fonti, una per riga |
| `notizie.csv` | le notizie verificate del sito (`pagina` = dove si legge, se c'è) |
| `libri.csv` | i libri, con copertina e pagina |
| `pubblicazioni.csv` | articoli del sito e post di Instagram |
| `enti.csv` | i siti istituzionali |

## Cambiare una riga

1. Apri la tabella e premi la matita in alto a destra.
2. Cambia il testo. Se contiene una virgola, deve stare fra virgolette: `"Roma, 2024"`.
3. Premi **Commit changes**.

Se c'è un errore il sito resta com'era, e nella scheda **Actions** si leggono riga e motivo.

## La colonna `dove`

Dice dove la fonte è usata. Più usi si separano con ` ; `.

- `prompt/009@5` — libro Prompt, Cfr. 009, capitolo 5 (`@1+2` = capitoli 1 e 2, `@0` = prologo)
- `notizia/panetta` — notizia verificata
- `articolo/chat-control` — articolo del sito
- `instagram/muraglia` — post di Instagram

**I numeri Cfr. già stampati non si cambiano.** Per togliere una fonte dal sito senza cancellarla: `stato` = `nascosta`.

`archivio.js` e `fonti/prompt.js` si preparano da soli: non vanno modificati a mano.
