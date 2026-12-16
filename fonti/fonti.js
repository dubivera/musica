// Fonti di Dubivera.
// Questo file contiene i due elenchi della pagina Fonti: i siti istituzionali
// e le notizie verificate. La pagina li legge da qui, quindi per aggiornarla
// basta modificare questo file e salvarlo: il codice della pagina non si tocca.


// ============================================================
// 1) SITI ISTITUZIONALI
// Per aggiungerne uno: copia un blocco { ... }, incollalo nell'elenco
// e cambia i tre campi. Per toglierne uno, cancella il suo blocco.
//   n = nome dell'ente
//   u = indirizzo del sito
//   d = a cosa serve per una verifica, in una riga
// ============================================================
window.FONTI_ISTITUZIONALI = [

{n:'Istat', u:'https://www.istat.it',
 d:'La statistica ufficiale italiana: popolazione, lavoro, prezzi, reati. Il primo posto dove controllare un numero.'},

{n:'Eurostat', u:'https://ec.europa.eu/eurostat',
 d:'Dati confrontabili fra i paesi europei: serve quando si legge "in Italia più che altrove".'},

{n:'AGCOM', u:'https://www.agcom.it',
 d:'Vigila su televisione, telecomunicazioni e piattaforme online. Delibere e sanzioni sono consultabili.'},

{n:'AGCM', u:'https://www.agcm.it',
 d:'Pubblicità ingannevole, pratiche commerciali scorrette, promozioni degli influencer.'},

{n:'Garante per la protezione dei dati personali', u:'https://www.garanteprivacy.it',
 d:'Provvedimenti su dati personali, profilazione e uso dei dati nei sistemi di intelligenza artificiale.'},

{n:'Banca d’Italia', u:'https://www.bancaditalia.it',
 d:'Dati su credito e risparmio, e avvisi ufficiali quando qualcuno usa il nome della Banca per truffare.'},

{n:'Consob', u:'https://www.consob.it',
 d:'L’elenco dei siti di investimento oscurati: il controllo più rapido su una "piattaforma" promossa online.'},

{n:'Ministero della Salute', u:'https://www.salute.gov.it',
 d:'Circolari, vaccinazioni, allerte alimentari e ritiri di prodotti.'},

{n:'Istituto Superiore di Sanità', u:'https://www.iss.it',
 d:'Dati epidemiologici e sorveglianze: la base di qualunque affermazione sanitaria.'},

{n:'AIFA', u:'https://www.aifa.gov.it',
 d:'Autorizzazioni dei farmaci, foglietti illustrativi, segnalazioni di reazioni avverse.'},

{n:'EMA', u:'https://www.ema.europa.eu',
 d:'Le valutazioni europee sui medicinali, in originale.'},

{n:'ANAC', u:'https://www.anticorruzione.it',
 d:'Appalti, incarichi e trasparenza della pubblica amministrazione.'},

{n:'Normattiva', u:'https://www.normattiva.it',
 d:'Il testo vigente delle leggi italiane: dice se una norma citata esiste davvero e in quale versione.'},

{n:'EUR-Lex', u:'https://eur-lex.europa.eu',
 d:'I testi ufficiali di regolamenti e direttive europee, con tutto il percorso legislativo.'}

];


// ============================================================
// 2) NOTIZIE VERIFICATE
// Sono numerate da sole, nell'ordine in cui compaiono qui: la prima
// dell'elenco diventa la [1]. Metti in cima la più recente.
// Per aggiungerne una: copia un blocco { ... } e cambia i campi.
//   t = titolo breve
//   a = tema: News, Social, Politica, Mall, Intelligenza artificiale
//   v = verdetto: 'vera', 'falsa' oppure 'dubbio'
//   d = data della verifica
//   c = l'affermazione che circola, in una frase
//   w = cosa è stato verificato e come
//   f = le fonti: per ognuna titolo (t), editore (e), link (u), data (d)
// ============================================================
window.FONTI_NOTIZIE = [

{t:'Il blackout mondiale del 17 novembre',
 a:'Social', v:'falsa', d:'16 dicembre 2026',
 c:'Il 17 novembre 2026 sarebbe cominciato un blackout mondiale di 72 ore di luce e internet, deciso per fermare un’intelligenza artificiale fuori controllo.',
 w:'Nessun documento ufficiale annunciava un blackout. La voce è nata dalla deformazione di due fatti reali. Il primo spiega la data: per il 17 novembre gli Stati Uniti avevano fissato una prova nazionale del sistema di allerta su radio e TV, di circa un minuto. Il secondo spiega le 72 ore: le linee guida europee sulla preparazione alle emergenze, che consigliano alle famiglie scorte per almeno 72 ore in caso di crisi. Quelle linee guida non parlano di intelligenza artificiale, non indicano nessuna data e non prevedono nessun kit ufficiale da comprare.',
 f:[
  {t:'La bufala del blackout del 17 novembre', e:'Il Post', u:'https://www.ilpost.it/2026/11/14/blackout-17-novembre-bufala/', d:'14 novembre 2026'},
  {t:'Guidelines on Population Preparedness (linee guida originali, in inglese)', e:'Commissione europea', u:'https://ec.europa.eu/echo/files/policies/preparedness/guidelines_population_preparedness_en.pdf', d:'30 ottobre 2026'},
  {t:'L’annuncio della prova di allerta del 17 novembre (in inglese)', e:'FEMA', u:'https://www.fema.gov/press-release/20260916/fema-and-fcc-schedule-2026-nationwide-test-emergency-alert-system-november', d:'16 settembre 2026'}
 ]},

{t:'I video del governatore che consiglia investimenti',
 a:'Intelligenza artificiale', v:'falsa', d:'16 dicembre 2026',
 c:'Alcuni videomessaggi mostrano il governatore della Banca d’Italia Fabio Panetta che promuove piattaforme di investimento.',
 w:'A smentire è la Banca d’Italia stessa, con un avviso pubblicato sul proprio sito: i video imitano immagine e voce del governatore con tecniche di deepfake e i contenuti non corrispondono alla realtà. L’istituto chiede la rimozione dei video e invita a non fornire dati né denaro. Qui la fonte primaria coincide con la persona imitata: è il caso più semplice da controllare e anche il più ignorato. A fine novembre la Banca ha segnalato un nuovo raggiro: un falso profilo WhatsApp con nome e foto del governatore.',
 f:[
  {t:'Avviso. Presenza in rete di falsi videomessaggi con tecniche di deepfake', e:'Banca d’Italia', u:'https://www.bancaditalia.it/media/notizia/avviso-presenza-in-rete-di-falsi-videomessaggi-con-tecniche-di-deepfake/', d:'12 novembre 2026'},
  {t:'Il governatore di Bankitalia vi scrive su WhatsApp? È la nuova truffa che sfrutta l’immagine di Fabio Panetta', e:'Open', u:'https://www.open.online/2026/11/25/banca-italia-truffa-whatsapp-falso-profilo-panetta/', d:'25 novembre 2026'}
 ]},

{t:'La tassa da 2 euro sui pacchi',
 a:'Mall', v:'dubbio', d:'16 dicembre 2026',
 c:'La legge di bilancio ha cancellato il contributo italiano di 2 euro sui pacchi da fuori Unione europea sotto i 150 euro.',
 w:'L’abolizione è nell’articolo 30 della manovra, che non è ancora legge: la Camera ne discute dal 18 dicembre, il Senato dovrebbe chiudere il 29. Il contributo italiano non è mai stato applicato. Si pagano invece due costi europei: 3 euro per articolo dal 1° luglio, fino a 150 euro di valore, e altri 2 euro per articolo dal 1° novembre, senza limite di valore.',
 f:[
  {t:'Abolita tassa di due euro su piccoli pacchi extra Ue. Quanto ci perde lo Stato', e:'Il Fatto Quotidiano', u:'https://www.ilfattoquotidiano.it/2026/11/02/tassa-pacchi-extra-ue-abolita-manovra-notizie/8557636/', d:'2 novembre 2026'},
  {t:'Via libera dell’Ue ai dazi sui piccoli pacchi, tassa di 3 euro da luglio 2026', e:'Sky TG24', u:'https://tg24.sky.it/economia/2026/02/11/tassa-3-euro-pacchi', d:'11 febbraio 2026'},
  {t:'Temu e Shein: dal 1° novembre altri 2 euro sui pacchi extra-Ue', e:'Altroconsumo', u:'https://www.altroconsumo.it/soldi/imposte-e-tasse/news/tassa-pacchi', d:'novembre 2026'},
  {t:'Calendario Legge di Bilancio 2027', e:'PMI.it', u:'https://www.pmi.it/impresa/normativa/281376/legge-di-bilancio-iter-calendario.html', d:'14 dicembre 2026'}
 ]},

{t:'Chi c’è dietro gli attacchi in Europa',
 a:'News', v:'dubbio', d:'16 dicembre 2026',
 c:'La serie di allarmi bomba sui voli e di manomissioni dei frigoriferi nei supermercati europei è una campagna coordinata diretta dalla Russia.',
 w:'Gli episodi sono documentati, la regia unica no. Per i frigoriferi francesi di ottobre Parigi ha indicato i Pasdaran iraniani, e il 14 dicembre sono arrivate le sanzioni europee. Teheran nega. L’ondata del 2 novembre porta invece la firma di due gruppi filorussi, mai confermata da verifiche indipendenti. Per gli allarmi sui voli, al 18 novembre mancava un responsabile.',
 f:[
  {t:'Una settimana di attacchi hacker e allarmi bomba in Italia e in Europa, in ordine', e:'Il Post', u:'https://www.ilpost.it/2026/11/09/attacchi-hacker-allarmi-bomba-italia-europa-in-ordine/', d:'9 novembre 2026'},
  {t:'Dai falsi allarmi bomba agli attacchi informatici, siamo davvero al centro di una guerra ibrida?', e:'Facta', u:'https://www.facta.news/articoli/allarmi-bomba-attacchi-informatici-guerra-ibrida', d:'18 novembre 2026'},
  {t:'EU Adopts Sanctions Against Iran Over French Supermarket Cyber Attack (in inglese)', e:'Reuters, su U.S. News', u:'https://www.usnews.com/news/world/articles/2026-12-14/eu-adopts-sanctions-against-iran-over-french-supermarket-cyber-attack', d:'14 dicembre 2026'}
 ]}

];
