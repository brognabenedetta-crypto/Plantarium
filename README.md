# Plantarium

Sito è un archivio di piante esotiche,consulatbile per categorie e con schede informative personalizzate.

## Tecnologie

- HTML e CSS
- JavaScript
- Supabase per i dati dell’archivio
- GBIF per le informazioni aggiuntive richieste dalla pagina

## Avvio

Aprire `index.html` nel browser.  

## Fonti e attribuzioni

### Dati botanici

I dati botanici inseriti nelle schede sono stati consultati su [Plants of the World Online (POWO)](https://powo.science.kew.org/), risorsa dei Royal Botanic Gardens, Kew, e riportati nella tabella `piante` di Supabase. Ogni scheda include il link alla relativa pagina POWO.

Citazione generale: POWO (2026). “Plants of the World Online. Facilitated by the Royal Botanic Gardens, Kew.”.  
[Indicazioni ufficiali per citare POWO](https://powo.science.kew.org/cite-us).

### Informazioni aggiuntive da GBIF

La scheda di una pianta interroga l’API di GBIF usando il nome scientifico e mostra, quando disponibili, il genere e il rango tassonomico. La scheda include un collegamento alla relativa voce GBIF.


### Immagini

Le immagini presenti nel progetto sono screenshot di pagine prodotto di [PLNTS](https://plnts.com/it)
### Caratteri

Il sito usa i caratteri Inter e Playfair Display, caricati tramite Google Fonts. Entrambi sono distribuiti con licenza SIL Open Font License 1.1.
