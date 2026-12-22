# Schema dei dati — Plantarium

## Sorgente e aggiornamento

L’archivio è letto dalla tabella `piante` del progetto Supabase.
Il proprietario del progetto aggiorna i record dalla dashboard Supabase.
La pagina `plant-archive.html` interroga la tabella quando viene caricata.

## Entità: Pianta

Ogni riga della tabella `piante` descrive una pianta.

| Campo | Tipo | Esempio | Descrizione |
|---|---|---|---|
| `id` | `int8` | `1` | Identificativo univoco della pianta. |
| `nome_comune` | `text` | Monstera | Nome mostrato nell’archivio. |
| `nome_scientifico` | `text` | Monstera deliciosa | Nome scientifico, usato anche per la richiesta a GBIF. |
| `famiglia` | `text` | Araceae | Famiglia botanica. |
| `origine` | `text` | Messico e Guatemala | Origine indicata per la pianta. |
| `categoria` | `text` | Pianta da interno | Categoria usata per filtrare. |
| `descrizione` | `text` | Pianta tropicale rampicante, apprezzata... | Descrizione mostrata nella scheda. |
| `difficolta` | `text` | Media | Difficoltà di coltivazione. |
| `luce` | `text` | Diretta | Indicazioni sulla luce. |
| `acqua` | `text` | Moderata | Indicazioni sull’acqua. |
| `umidita` | `text` | Alta | Indicazioni sull’umidità. |
| `immagine_url` | `text` | `assets/Monstera.png` | Percorso o URL dell’immagine. |
| `fonte_dati` | `text` | `POWO — https://powo.science.kew.org/...` | Provenienza delle informazioni della riga. |

## Chiavi e relazioni

- `id` è la chiave primaria.
- La tabella non ha relazioni con altre tabelle.

## Quantità e aggiornamento

La tabella contiene attualmente 15 record.
Il proprietario del progetto aggiunge o modifica i record dalla dashboard Supabase.

## Che cosa mostra la pagina

`plant-archive.html` mostra nome comune, nome scientifico, immagine e categoria.
Permette di cercare per nome, filtrare per categoria e ordinare alfabeticamente.
La scheda mostra le informazioni botaniche e di cura disponibili.
Il nome scientifico può essere usato per richiedere informazioni aggiuntive a GBIF.

## Schema

erDiagram
    PIANTA {
        int8 id PK
        string nome_comune
        string nome_scientifico
        string famiglia
        string origine
        string categoria
        string descrizione
        string difficolta
        string luce
        string acqua
        string umidita
        string immagine_url
        string fonte_dati
    }