// Fonti del libro "Prompt" di Zeno Verati.
// La pagina https://www.dubivera.com/p/prompt.html legge questo elenco (e' l'indirizzo del QR stampato).
// Per correggere un link: cambia solo il campo u della voce e salva.
// Non cambiare il campo n: e' il numero stampato nel libro (Cfr.000, Cfr.001...).
//   n = numero Cfr.   c = capitoli   a = autore   t = titolo   u = link
//   e = editore, anno e altri dati   w = a che cosa serve nel libro   x = altri link (t, u)
window.FONTI_PROMPT = [

{n:'000', c:[1], a:'Ira Spar', t:'The Origins of Writing',
 u:'https://www.metmuseum.org/essays/the-origins-of-writing',
 e:'The Metropolitan Museum of Art, 2004',
 w:'Gli usi contabili delle prime tavolette mesopotamiche.'},

{n:'001', c:[2], a:'UNESCO World Heritage Centre', t:'Early Christian Monuments of Ravenna',
 u:'https://whc.unesco.org/en/list/788/', e:'',
 w:'Il contesto storico e monumentale di San Vitale.'},

{n:'002', c:[3,10], a:'Gottfried Wilhelm Leibniz', t:'Explication de l’arithmétique binaire',
 u:'https://gheinz.de/news/leibniz/Leibniz_1703_Dualsystem.pdf', e:'Memoria del 1703',
 w:'La notazione binaria e gli esempi di calcolo in base due.'},

{n:'003', c:[4,10], a:'Claude E. Shannon', t:'A Symbolic Analysis of Relay and Switching Circuits',
 u:'https://doi.org/10.1109/EE.1938.6431064', e:'Electrical Engineering, 57, 1938, pp. 713–723',
 w:'L’algebra dei circuiti a contatti e relè.',
 x:[{t:'Tesi conservata al MIT', u:'https://dspace.mit.edu/entities/publication/2dffdeb7-2862-4575-8a8e-b29fb59319e5'}]},

{n:'004', c:[7], a:'OpenAI', t:'DALL·E 3',
 u:'https://openai.com/index/dall-e-3/', e:'2023',
 w:'Presentazione del modello ed esempi di generazione di immagini da testo.'},

{n:'005', c:[1,10], a:'The Metropolitan Museum of Art', t:'Cuneiform tablet: administrative account concerning the distribution of barley and emmer',
 u:'https://www.metmuseum.org/art/collection/search/327384', e:'Reperto 1988.433.2, ca. 3100–2900 a.C.',
 w:'La scheda della tavoletta con il conto di orzo e farro.'},

{n:'006', c:[1], a:'Hans J. Nissen, Peter Damerow e Robert K. Englund', t:'Archaic Bookkeeping: Early Writing and Techniques of Economic Administration in the Ancient Near East',
 u:'https://www.bibliovault.org/BV.book.epl?ISBN=9780226586595', e:'University of Chicago Press, 1993',
 w:'I diversi sistemi di conto proto-cuneiformi e i valori che i segni potevano assumere.'},

{n:'007', c:[1], a:'Salvatore F. Monaco', t:'Unusual Accounting Practices in Archaic Mesopotamian Tablets',
 u:'https://cdli.earth/articles/cdlj/2005-1', e:'Cuneiform Digital Library Journal, 2005:1',
 w:'Esempi di registrazioni e totali di cereali con sistemi di misura diversi.'},

{n:'008', c:[2,10], a:'BYZART, Università di Bologna', t:'Ravenna, Basilica di San Vitale, lunetta con episodi della vita di Abramo',
 u:'https://historica.unibo.it/entities/publication/e6582585-1d41-45a1-9767-f518a3bcb6dc', e:'',
 w:'La scheda identifica la mano che emerge fra le nubi nell’episodio del sacrificio di Isacco.'},

{n:'009', c:[5,10], a:'MIT', t:'6.004 Computation Structures',
 u:'https://dspace.mit.edu/entities/publication/8132acf7-e4e6-4aa9-9632-4bd092224e58', e:'',
 w:'Transistor, porte logiche, registri e struttura del processore.',
 x:[{t:'Appunti del corso', u:'https://6191.mit.edu/_static/fall26/resources/references/6004_student_notes_FA20.pdf'}]},

{n:'010', c:[6,10], a:'World Wide Web Consortium (W3C)', t:'Portable Network Graphics (PNG) Specification',
 u:'https://www.w3.org/TR/png-3/', e:'Terza edizione',
 w:'Campioni, intestazione IHDR, filtraggio delle righe e compressione.'},

{n:'011', c:[6], a:'Vint Cerf', t:'ASCII Format for Network Interchange',
 u:'https://www.rfc-editor.org/rfc/rfc20.html', e:'RFC 20, 1969',
 w:'La tabella ASCII a sette bit e il suo inserimento in un byte con il bit più significativo a zero.'},

{n:'012', c:[7], a:'James Betker e altri', t:'Improving Image Generation with Better Captions',
 u:'https://cdn.openai.com/papers/dall-e-3.pdf', e:'OpenAI, 2023',
 w:'Studio del produttore sulle descrizioni di addestramento e sulla capacità del modello di seguire le richieste.'},

{n:'013', c:[7,10], a:'OpenAI', t:'DALL·E 3 System Card',
 u:'https://openai.com/index/dall-e-3-system-card/', e:'2023',
 w:'La riformulazione delle richieste nell’integrazione di DALL·E 3 con ChatGPT.'},

{n:'014', c:[8,9], a:'OpenAI Help Center', t:'Prompt engineering best practices for ChatGPT',
 u:'https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt', e:'',
 w:'Guida a chiarezza, specificità, contesto e revisione delle richieste.'},

{n:'015', c:[1], a:'Platone', t:'Fedro, 275d–e',
 u:'https://it.wikisource.org/wiki/Pagina:Platone_-_Fedro,_Dalbono,_1869.djvu/113', e:'Traduzione italiana di Cesare Dalbono, 1869, p. 103',
 w:'Socrate osserva che un discorso scritto, interrogato, continua a dire la stessa cosa.'}

];

// Riferimenti senza numero Cfr. (id = nome usato nell'indirizzo, l = dove compare nel libro)
window.FONTI_PROMPT_ALTRI = [

{id:'boole', l:'Cap. 4', c:[4], a:'George Boole', t:'An Investigation of the Laws of Thought',
 u:'https://www.gutenberg.org/ebooks/15114', e:'1854',
 w:'Il testo in cui Boole espone il suo modo di trattare la logica con i simboli dell’algebra.'},

{id:'contatore', l:'Prologo', c:[0], a:'Alan O’Donohoe', t:'Demonstration of A Mechanical Binary Counter',
 u:'https://www.youtube.com/watch?v=uotLQjvaG34', e:'YouTube, 27 agosto 2011',
 w:'Il video mostra un contatore di legno al National Museum of Computing; non attribuisce la costruzione del dispositivo a chi presenta il video.',
 x:[{t:'Ripubblicato su X da Massimo (@Rainmaker1973), 10 dicembre 2026', u:'https://x.com/rainmaker1973/status/2131018601843020264'}]}

];
