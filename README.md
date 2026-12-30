# Guida di Baldur’s Gate 3

Web app in italiano per seguire la mia partita a Baldur’s Gate 3. Mostra il prossimo passo, tiene il conto di scelte, oggetti e scadenze, e cambia da sola man mano che la storia va avanti: missioni, consigli per il gruppo e finale dipendono da quello che si segna.

**[Aprila nel browser](https://il-sic.github.io/Guida-bg3/)**. Si installa sul telefono e funziona senza rete.

Parte da una partita precisa, un bardo e paladino a metà del secondo atto, quindi chi gioca in un altro modo troverà consigli pensati per qualcun altro. Le parti di storia non ancora raggiunte restano coperte.

## Com’è fatta

- **Un solo file.** Stile, dati e codice stanno in `index.html`, senza framework né dipendenze.
- **Senza rete.** Un service worker salva la guida alla prima apertura e la sostituisce quando esce una versione nuova.
- **Senza account né server.** La partita resta sul dispositivo e non viene inviata da nessuna parte.
- **Tema scuro e chiaro.** Le animazioni si fermano per chi le ha ridotte nelle impostazioni.

## Installarla su iPhone

1. Apri l’indirizzo in Safari.
2. Tocca Condividi, poi «Aggiungi alla schermata Home», con «Apri come app web» attivo.
3. Usa la guida dall’icona: si apre a tutto schermo e funziona anche senza rete.

La partita sta solo lì. Da «Altro», «Opzioni» si può salvare in un file e riaprire su un altro dispositivo.

## Aggiornarla

Carica i nuovi file al posto di quelli presenti. Alla prima apertura con la rete il service worker scarica la versione nuova.

## Note

Guida non ufficiale. Baldur’s Gate 3 e i nomi citati appartengono ai rispettivi proprietari. Le illustrazioni sono originali. Le fonti sono elencate nella guida, in «Da dove viene». Caratteri: Grenze Gotisch e Commissioner, con licenza SIL Open Font License 1.1.
