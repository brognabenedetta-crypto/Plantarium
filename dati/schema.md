# Schema dei dati — Plantarium

## Sorgente e aggiornamento

L’archivio è letto dalla tabella `piante` del progetto Supabase.
Il proprietario del progetto aggiorna i record dalla dashboard Supabase.
La pagina `plant-archive.html` interroga la tabella quando viene caricata.

## Entità: Pianta

Ogni riga della tabella `piante` descrive una pianta.

| Campo | Tipo | Esempio | Descrizione |
|---|---|---|---|
| `id` | [tipo effettivo] | [esempio reale] | Identificativo della pianta. |
| `nome_comune` | testo | Monstera | Nome mostrato nell’archivio. |
| `nome_scientifico` | testo | Monstera deliciosa | Nome scientifico, usato anche per la richiesta a GBIF. |
| `famiglia` | testo | Araceae | Famiglia botanica. |
| `origine` | testo | [esempio reale] | Origine indicata per la pianta. |
| `categoria` | testo | Pianta da interno | Categoria usata per filtrare. |
| `descrizione` | testo | [esempio reale] | Descrizione mostrata nella scheda. |
| `difficolta` | testo | Media | Difficoltà di coltivazione. |
| `luce` | testo | [esempio reale] | Indicazioni sulla luce. |
| `acqua` | testo | [esempio reale] | Indicazioni sull’acqua. |
| `umidita` | testo | [esempio reale] | Indicazioni sull’umidità. |
| `immagine_url` | testo/URL | [esempio reale] | Percorso o URL dell’immagine. |
| `fonte_dati` | testo | [fonte reale] | Provenienza delle informazioni della riga. |

## Chiavi e relazioni

- `id` è la chiave primaria.
- La tabella non ha relazioni con altre tabelle.

## Quantità e aggiornamento

La tabella contiene attualmente [numero reale] record.
Il proprietario del progetto aggiunge o modifica i record dalla dashboard Supabase.

## Che cosa mostra la pagina

`plant-archive.html` mostra nome comune, nome scientifico, immagine e categoria.
Permette di cercare per nome, filtrare per categoria e ordinare alfabeticamente.
La scheda mostra le informazioni botaniche e di cura disponibili.
Il nome scientifico può essere usato per richiedere informazioni aggiuntive a GBIF.

## Schema

erDiagram
    PIANTA {
        [tipo] id PK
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
