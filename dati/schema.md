# Schema dei dati — Plantarium

## Sorgente e aggiornamento

I dati dell’archivio botanico sono conservati in un foglio Google pubblicato
in formato CSV. La pagina `plant-archive.html` scarica il CSV e usa Papa Parse per trasformare le righe in schede consultabili.

Il foglio viene aggiornato manualmente dal proprietario del progetto. Per
aggiungere o modificare una pianta, si inserisce o si modifica una riga,
mantenendo le intestazioni indicate qui sotto. La pagina mostra i dati
aggiornati quando ricarica il CSV.

## Entità: Pianta

Ogni riga del foglio descrive una pianta.

| Campo nel CSV | Tipo | Esempio | Descrizione |
|---|---|---|---|
| `id` | Testo | `1` | Identificativo della pianta. Deve essere distinto per ogni riga. |
| `nome_comune` | Testo | `Monstera` | Nome comune mostrato nell’archivio. |
| `nome_scientifico` | Testo | `Monstera deliciosa` | Nome scientifico della pianta. |
| `famiglia` | Testo | `Araceae` | Famiglia botanica. |
| `origine` | Testo | `Messico e Guatemala` | Area di origine indicata per la pianta. |
| `categoria` | Testo | `Pianta da interno` | Categoria usata per filtrare le schede. |
| `descrizione` | Testo | ` Pianta tropicale rampicante, apprezzata per le grandi foglie verdi che sviluppano aperture con la crescita.` | Breve descrizione mostrata nella scheda. |
| `difficolta` | Testo | `Media` | Livello di difficoltà di coltivazione. |
| `luce` | Testo | `Diretta` | Indicazioni sull’esposizione luminosa. |
| `acqua` | Testo | `Moderata` | Indicazioni sull’irrigazione. |
| `umidita` | Testo | `Alta` | Indicazioni sull’umidità ambientale. |
| `immagine_url` | URL/testo | `assets/Monstera.png` | Indirizzo dell’immagine della pianta. |
| `fonte_dati` | Testo | `Nome della fonte` | Fonte delle informazioni riportate nella riga. |

## Chiavi e relazioni

- `id` è la chiave identificativa della pianta e dovrebbe essere unico.
- Non sono previste relazioni con altre tabelle: ogni riga contiene i dati
  relativi a una sola pianta.

## Quantità

Il foglio contiene 5 righe di dati.
Il numero può cambiare quando vengono aggiunte o rimosse piante.

## Che cosa mostra la pagina

`plant-archive.html` mostra le piante come schede con nome, nome scientifico,
immagine e categoria, quando questi dati sono disponibili. La pagina permette
di cercare per nome, filtrare per categoria e ordinare alfabeticamente.
Aprendo una scheda si possono consultare le informazioni botaniche e di cura.

Il nome scientifico può inoltre essere usato per richiedere informazioni
aggiuntive all’API GBIF. Queste informazioni sono caricate separatamente dal
foglio Google.

## Schema delle relazioni

```mermaid
erDiagram
    PIANTA {
        string id PK
        string nome\_comune
        string nome\_scientifico
        string famiglia
        string origine
        string categoria
        string descrizione
        string difficolta
        string luce
        string acqua
        string umidita
        string immagine\_url
        string fonte\_dati
    }
