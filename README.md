# Plantarium

Plantarium è un archivio botanico digitale dedicato alla scoperta, alla classificazione e alla cura delle piante esotiche e ornamentali.

Il sito è pensato per appassionati di botanica, giardinaggio domestico e principianti che desiderano scegliere piante adatte ai propri spazi (da interno, ornamentali o rampicanti) e imparare a gestirle in modo consapevole, oltre che per studenti e curiosi interessati alla tassonomia e alla biodiversità vegetale.

Plantarium permette di esplorare una collezione strutturata di specie botaniche attraverso una navigazione semplice e accessibile. Nella pagina iniziale offre una panoramica sulle principali tipologie di piante; nella sezione Plant archive consente di cercare le specie per nome comune o scientifico, filtrarle per categoria, ordinarle alfabeticamente e aprire schede di dettaglio con indicazioni pratiche su luce, acqua, umidità, difficoltà di coltivazione e dati tassonomici verificati in tempo reale. Infine, tramite la funzione dei preferiti salvati nel browser e la sezione Plant care, aiuta l'utente a raccogliere le proprie piante e a consultare rapidamente le cure necessarie.

## Pagine

- Home
- Plant archive
- Plant care

## Sorgente dei dati e aggiornamento

I dati delle piante sono archiviati nella tabella `piante` di **Supabase** (15 record).È possibile aggiungere o modificare le schede direttamente dalla dashboard di Supabase, senza intervenire sul codice del sito. La struttura completa della tabella e lo schema dei dati sono documentati in [`dati/SCHEMA.md`](dati/schema.md).

## API esterna

API pubblica GBIF
- [https://api.gbif.org/v1/species/match](https://api.gbif.org/v1/species/match) 
e
- [https://api.gbif.org/v1/occurrence/count](https://api.gbif.org/v1/occurrence/count)

perché rappresenta lo standard internazionale per i dati sulla biodiversità, è gratuita, non richiede chiavi API segrete ed è interrogabile direttamente dal browser tramite richieste CORS. Permette di arricchire in tempo reale le schede del sito con informazioni scientifiche autorevoli e aggiornate — Genere, Rango tassonomico e numero totale di osservazioni registrate nel mondo — affiancando ai consigli pratici di coltivazione un riscontro botanico rigoroso.

## Libreria da CDN

- Swiper.js: scelta per realizzare nella Home un carosello interattivo e responsive che presenta una specie rappresentativa per ciascuna tipologia botanica, consentendo all'utente di scorrere le categorie con frecce e paginazione su qualsiasi dispositivo senza appesantire il codice JavaScript.

- Supabase JS: scelta per collegare il frontend al database remoto su Supabase e caricare dinamicamente l'elenco delle piante senza doverle scrivere manualmente nell'HTML, permettendo di aggiornare l'archivio in qualsiasi momento senza modificare il codice del sito.

## AI

- Duck.ai: scrittura del sito
- Gemini: ricerca delle fonti,idee, scrittura del sito

## Fonti e attribuzioni

### Dati botanici

I dati botanici inseriti nelle schede sono stati consultati su [Plants of the World Online (POWO)] (https://powo.science.kew.org/), NC STATE (https://www.ces.ncsu.edu/) e LE GEORGICHE (https://www.venditapianteonline.it/) e riportati nella tabella `piante` di Supabase. Ogni scheda include il link alla relativa pagina.


### Informazioni aggiuntive da GBIF

La scheda di una pianta interroga l’API di GBIF usando il nome scientifico e mostra, quando disponibili, il genere e il rango tassonomico. La scheda include un collegamento alla relativa voce GBIF.

### Immagini

Le immagini presenti nel progetto sono screenshot di pagine prodotto di [PLNTS](https://plnts.com/it)

### Caratteri

Il sito usa i caratteri Inter, DM Mono e Playfair Display, caricati tramite Google Fonts. Entrambi sono distribuiti con licenza SIL Open Font License 1.1.
