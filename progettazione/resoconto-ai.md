04/12/2026
Creati i file index.html, style.css e script.js.
Creata la cartella assets per contenere le immagini.
Inserito il primo codice HTML della homepage.
Realizzato un primo stile CSS con colori naturali e tonalità verdi.
Cambiato il nome del sito in Plantarium e aggiornato la navigazione con Home, Plant archive e Plant care.
Impostato Arsenica Trial Regular per il nome del sito (h1), DM Mono Medium per i titoli h2 e DM Mono Light per h3; DM Mono è il font dei testi.
Ridisegnato la barra superiore: più sottile, nome del sito a sinistra e link di navigazione a destra.
Creato una sezione introduttiva con un’immagine a sinistra e il testo sullo scopo del sito a destra, adattabile anche agli schermi più piccoli.
Indicato di inserire l’immagine in images/plantarium-hero.jpg e il font Arsenica Trial in fonts/ArsenicaTrial-Regular.woff2, oppure di modificare i relativi percorsi nel CSS e nell’HTML.
Ridotto la dimensione del titolo e dei paragrafi introduttivi. Definito poi le modifiche CSS proposte per la palette: titoli #B42F4E, sfondo #F5F7CF e testo normale #8E9A2E.

09/12/2026
La barra superiore è sticky e resta visibile durante lo scorrimento.
Il nome Plantarium è allineato al bordo sinistro dell’immagine.
Sui grandi schermi, il contenuto è centrato, largo al massimo 1100 px e lascia spazio ai lati.
Nelle dimensioni intermedie, l’immagine resta a sinistra e il testo a destra.
Sotto i 650 px, il testo va sotto l’immagine.
L’immagine mantiene un frame quadrato e si adatta allo spazio disponibile.
Il testo mantiene le stesse dimensioni in tutte le larghezze dello schermo.
impostato la sezione “Plant archive” del sito Plantarium:
Avviato la pagina archivio con ricerca, filtro per categoria, ordinamento alfabetico, messaggio di stato, griglia di schede e finestra di dettaglio.
Implementato il caricamento del CSV e la gestione della griglia con filtri e ordinamento.
Creato e pubblicato il foglio Google Sheets con i dati delle piante, usando i campi concordati e immagini referenziate tramite percorsi relativi in assets/.
Definito il progetto Plantarium: sito botanico con tre pagine (index, archivio e plant care), realizzato con HTML, CSS e JavaScript.
Impostato l’archivio con dati letti da un Google Sheets pubblicato come CSV tramite Papa Parse.
Previsti ricerca per nome, filtro per categoria, ordinamento alfabetico e schede di dettaglio.
Risolto il problema del percorso della foto nel CSV.
Integrata l’API GBIF nel dettaglio delle piante, con informazioni scientifiche, link alla scheda GBIF e messaggi per errori o specie non trovate.
Creato il file schema.md
Verificata la visualizzazione mermaid

13/12
Abbiamo modificato lo stile della scheda che appare cliccando su una pianta: immagine a sinistra e dettagli a destra, con impaginazione adattabile ai dispositivi piccoli.
Hai scelto una semplice × al posto del pulsante “Chiudi”, mantenendo l’etichetta accessibile aria-label="Chiudi scheda".
Abbiamo impostato la griglia per mostrare una scheda per riga sui viewport piccoli, tre schede tra 601 e 850 px e cinque schede sopra gli 850 px.
Sui viewport piccoli i controlli di ricerca, categoria e ordinamento sono impilati; su quelli più larghi restano affiancati.
Per le schede avevi richiesto sfondo #FFEEEE, nome pianta #B42F4E e linea #8E9A2E; poi hai chiesto di ripristinare lo stile precedente. L’ultimo blocco senza bordi e senza linea va quindi rimosso se è ancora presente nel CSS.
Creato la tabella su Supabase e integrate in plant-archive.html

15/12/2026
 CSS stato aggiornato per usare Inter nel body e nella navigazione, Playfair Display per i titoli principali e Inter per i titoli secondari. È stato indicato di rimuovere la regola @font-face di Arsenica e di caricare i font Google Fonts nell’<head> di ogni pagina. Sono state inoltre individuate regole duplicate o in conflitto per .dialog-plant h2 e .gbif-info h3, la mancanza del blocco .intro-text e una regola incompleta per le animazioni ridotte.
 Scritto il README con tutte le informazioni relative al sito, link, licenze e permessi.

 16/12/2026
 Bloccato lo scroll della pagina e della finestra di dialogo
Aggiunta la funzione dei preferiti e una nuova pagina Plant care.
Aggiunto al file JavaScript la logica per salvare e rimuovere i preferiti in localStorage, usando la chiave "plantarium-favorites".
In renderPlants()  sostituito il blocco che crea le schede per aggiungere, su ciascuna pianta, un pulsante per aprire i dettagli e un cuore per gestire i preferiti.
Aggiunto regole CSS per l’aspetto dei pulsanti e delle schede aggiornate.
Scritto il codice completo di plant-care.html: mostra le piante salvate, permette di rimuoverle dai preferiti e include un link al Plant archive quando non ce ne sono.
Integrazione libreria da CDN: swiper
Configurazione responsive dello slider: Impostato lo Swiper con slidesPerView: 1 e loop: true, garantendo la visualizzazione di una sola pianta alla volta su tutte le viewport (375 px, 768 px e 1280 px) con frecce laterali e pallini di paginazione.
Inserita la nuova sezione dedicata al carosello sotto i testi introduttivi della Home, seguita da un riquadro con invito e collegamento diretto alla pagina plant-archive.html.
Aggiunta di una seconda chiamata all'API di GBIF (occurrence/count): Sia in home-swiper.js sia in plant-archive.js, dopo aver ottenuto il codice identificativo usageKey della pianta dall'endpoint species/match, viene interrogato l'endpoint [https://api.gbif.org/v1/occurrence/count?taxonKey=](https://api.gbif.org/v1/occurrence/count?taxonKey=)... per recuperare il numero totale di osservazioni registrate nel mondo per quella specie, formattandolo con il separatore delle migliaia italiano (toLocaleString("it-IT")).
Aggiornamento delle schede e dello Swiper: Aggiunta la voce Osservazioni (GBIF) / Osservazioni registrate accanto a Genere e Rango sia nelle 3 slide rappresentative della Home sia nella finestra di dialogo dei dettagli di ogni singola pianta in plant-archive.html.
Citazione della fonte e della licenza: Inserita la dicitura "Fonte: GBIF Species & Occurrence API (licenza secondo i dataset d’origine)" direttamente vicino ai dati mostrati nelle slide dello Swiper e nelle schede dettaglio, rispettando i requisiti del progetto d'esame.
Gestione isolata degli errori API: Aggiunto il controllo gbifHasError in home-swiper.js affinché, in caso di mancata risposta o indirizzo errato dell'API GBIF, compaia un avviso dedicato nella sezione senza bloccare la visualizzazione delle immagini e delle descrizioni caricate da Supabase.
Pulizia del codice: Rimosse le dichiarazioni duplicate e i blocchi residui di codice in home-swiper.js e plant-archive.js che causavano errori di sintassi (SyntaxError).
Compilato il readme con il brief e motivate le scelte fatte.

17/12/2026
Cambiato leggernete lo stile del sito
Aggiunto delle foto personalizzate nello swiper nella home

22/12/2026
Abbiamo trasformato plant-care.html in un layout orizzontale “a doppia pagina” ispirato alla tavola naturalistica: solo l’immagine della pianta a sinistra e tutti i testi, i pannelli e i comandi raccolti nella colonna di destra (div.care-card-body), con adattamento automatico a una colonna su mobile.
Nella colonna di destra abbiamo inserito il titolo, il nome scientifico, la categoria e due riquadri affiancati (.care-specs-wrap): uno con i dati base letti da localStorage (Difficoltà, Luce, Acqua, Umidità) e uno con i consigli pratici specifici (Rinvaso, Potatura, Concime).
Abbiamo compilato PLANT_CARE_GUIDES direttamente in plant-care.html per tutte le 15 piante presenti nel tuo piante.csv, senza dover modificare la tabella su Supabase.
Abbiamo aggiunto il pulsante “Segna come annaffiata oggi” (con salvataggio della data dell’ultima annaffiatura), il campo “Note personali” con salvataggio automatico in localStorage e il pulsante “Rimuovi dai preferiti”.
Abbiamo inserito i filtri rapidi per difficoltà in alto (Tutte, Facile, Media, Difficile), generati dinamicamente in base alle piante salvate.
Abbiamo integrato un calendario mensile delle annaffiature con navigazione tra i mesi (‹ / ›): i giorni registrati si evidenziano in #FEB3BD con bordo #B42F4E e, cliccandoci sopra, mostrano l’elenco delle piante annaffiate in quella data.
In fondo alla pagina è presente una guida generale in 3 colonne (Rinvaso, Pulizia e potatura, Concime) per mantenere contenuti utili anche quando non ci sono preferiti.
Il file plant-care.html mantiene ancora il proprio blocco <style> interno perché le classi .care-* e del calendario non sono presenti in style.css; se si volesse un unico foglio di stile, andranno spostate lì prima di rimuovere <style> dall’HTML.
Cambiato lo stile del sito, con palette e font
Aggiornate le informazioni delle fonti su supabase
Cambiata la visualizzazione delle schede di Plant care, in modo da renderle più leggibili.