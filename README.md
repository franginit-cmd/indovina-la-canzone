# Indovina la canzone

Gioco musicale a squadre da fare nella stessa stanza. Lo **schermo** (TV o computer) fa da tabellone per il conduttore. I **telefoni** dei giocatori servono solo per prenotarsi: chi preme per primo risponde a voce.

- 10 giochi: canzoni famose, strumentali famose (senza voce), cartoni animati, intro flash, indovina l'anno, sigle TV e film, continua la canzone, indovina il cantante, anni 80 · 90 · 2000, musica italiana
- Prenotazioni in tempo reale. L'ordine è deciso dal server, quindi è uguale per tutti.
- Squadre da 2 a 6 con nomi e colori, punteggi, squadra esclusa dopo una risposta sbagliata
- Karaoke facoltativo dopo ogni brano
- Collegamento a Spotify (facoltativo): il brano parte al «Via!», si ferma quando qualcuno si prenota e le playlist si importano nel gioco

I giocatori non hanno bisogno di account: aprono l'indirizzo del sito, scelgono **Telefono** e inseriscono il codice di 4 lettere che vedono sullo schermo.

---

## 1. Metterlo su GitHub

1. Su [github.com](https://github.com) crea un nuovo repository, per esempio `indovina-la-canzone`. Può essere privato.
2. Carica tutti i file di questa cartella (*Add file → Upload files*), tranne `node_modules`.
   Da terminale, in alternativa:
   ```bash
   git remote add origin https://github.com/TUO-UTENTE/indovina-la-canzone.git
   git push -u origin main
   ```

## 2. Pubblicarlo su Cloudflare (gratis)

1. Accedi a [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Import a repository**.
2. Collega GitHub e scegli il repository `indovina-la-canzone`.
3. Lascia il comando di deploy `npx wrangler deploy` e premi **Deploy**.
4. Alla fine ottieni un indirizzo come `https://indovina-la-canzone.TUO-NOME.workers.dev`. È l'indirizzo del gioco.

A ogni modifica che carichi su GitHub, Cloudflare aggiorna il sito da solo.

Il server usa un *Durable Object* SQLite di Cloudflare, incluso nel piano Workers Free.

**In alternativa, da terminale:** `npm install` e poi `npx wrangler deploy`. Al primo avvio ti chiede di accedere a Cloudflare.

**Per provarlo sul tuo computer:** `npm install` e poi `npm run dev`, poi apri http://localhost:8787.

## 3. Collegare Spotify (facoltativo)

Serve un account **Spotify Premium**. Si collega solo il conduttore, i giocatori no.

1. Vai su [developer.spotify.com/dashboard](https://developer.spotify.com/dashboard) → **Create app**.
2. Compila i campi:
   - **Redirect URI**: l'indirizzo del gioco con la barra finale, per esempio `https://indovina-la-canzone.TUO-NOME.workers.dev/` (lo stesso indirizzo è indicato nel pannello Spotify del gioco)
   - API: spunta **Web API**
3. Salva e copia il **Client ID**.
4. Nel gioco apri **Schermo** → pannello **Spotify**, incolla il Client ID e premi **Collega Spotify**.
5. Tieni aperto Spotify sullo stesso computer, come app o su open.spotify.com, e premi play una volta: il gioco ha bisogno di un dispositivo attivo da comandare.

**Importare una playlist:** incolla il link di una **tua** playlist e premi *Importa nel gioco attuale*. Spotify permette di leggere solo le playlist create da te: se è di altri, prima copiala in una tua. Ogni gioco ha la sua lista di brani. Nel gioco «Indovina l'anno» l'anno importato è quello dell'album, che per le raccolte può essere sbagliato: controllalo.

**Cosa sapere:**
- Le regole di Spotify per gli sviluppatori vietano di creare giochi con le sue API. Usa questo collegamento solo in privato, con la tua app in *Development Mode*. Spotify può disattivare un'app che non rispetta le sue regole.
- In Development Mode servono Premium e al massimo 5 utenti autorizzati. Basta il conduttore.

## Come si gioca

**Preparazione:** il conduttore apre il sito → **Schermo** sul portatile e, se c'è un proiettore, preme **Apri il tabellone ↗** e porta quella finestra sul proiettore (Windows + P → Estendi).

La serata è divisa in fasi e si passa dall'una all'altra con i pulsanti gialli in alto nello schermo del conduttore:

1. **Collegamento**: il tabellone mostra un **QR code** e il codice. Chi inquadra il QR col telefono entra con il codice già scritto, mette il nome e sceglie la squadra (va toccata due volte per confermare). **Una volta scelta, la squadra non si può più cambiare**, nemmeno ricaricando la pagina.
2. **Nomi delle squadre**: sui telefoni compare «Volete cambiare il nome della squadra?». Il nome salvato cambia subito per tutti; il conduttore può correggerlo in «Squadre e punti».
3. **Regole**: il tabellone le mostra a tutti.
4. **Giro di prova**: un brano solo (lo scegli tu), i punti non contano.
5. **Partita**: scegli il gioco nella barra arancione (i giochi già fatti in questa partita appaiono oscurati e barrati). Prima del primo «Via!» di ogni gioco puoi assegnare i **jolly** che le squadre ti chiedono a voce («Dai il jolly» accanto al punteggio).
6. **Fine partita**: classifica. Se le prime sono a pari punti, c'è lo **spareggio**.

**Nuova partita:** pulsante in alto nello schermo del conduttore. «Stesse squadre e giocatori» azzera punti e jolly e riparte dal collegamento; «Squadre nuove» tiene lo stesso codice: i giocatori restano collegati e scelgono di nuovo la squadra.

**Regole dei giochi** (compaiono sul tabellone prima di ogni brano)

| Gioco | Regola |
|---|---|
| Canzoni famose | Parte una canzone famosa, italiana o straniera: bisogna dire titolo e cantante. |
| Strumentali famose | Parte un brano famoso senza voce (classica, colonne sonore, pop strumentale): bisogna dire titolo e autore o compositore. |
| Cartoni animati | Parte la sigla italiana di un cartone o una canzone italiana di un film d'animazione: basta il nome del cartone o del film. |
| Intro flash | Si sentono solo i primi 5 secondi, poi la musica si ferma: bisogna dire titolo e cantante. |
| Indovina l'anno | Chi si prenota dice l'anno di uscita; il conduttore può accettare un anno vicino, se lo dice prima di iniziare. |
| Sigle TV e film | Parte la sigla o la musica di un film o di una serie: basta il titolo. |
| Continua la canzone | Si sentono 10 secondi, poi la musica si ferma: chi si prenota canta come continua, almeno una riga, con le parole giuste. |
| Indovina il cantante | Non serve il titolo: basta dire chi canta (cantante o gruppo). |
| Anni 80 · 90 · 2000 | Il tabellone mostra il decennio come indizio: bisogna dire titolo e cantante. |
| Musica italiana | Solo canzoni italiane dagli anni '50 a oggi: bisogna dire titolo e cantante. |

In tutti i giochi: giusta +1 (+2 con il jolly), sbagliata −1, ma la squadra può prenotarsi di nuovo sullo stesso brano.

**Codice fisso e vMix** (pannello «Codice partita e vMix» nello schermo del conduttore):
- il codice non cambia mai, nemmeno con «Nuova partita → Squadre nuove». Puoi sceglierne uno tuo, per esempio `CASA`. Salva nei preferiti il **link del conduttore** (`…/?c=CASA#schermo`): aperto da qualsiasi browser o computer, usa sempre quel codice;
- per vMix: input **Web Browser** con il link del tabellone (quello del pannello finisce con `&vmix=1#tabellone`, così il pulsante «Schermo intero» non compare mai), poi attiva «Cambia input in vMix durante il karaoke» e scrivi il numero o il nome dell'input del karaoke e di quello del tabellone. Al «Sì, karaoke!» il gioco passa all'input del karaoke, e a fine karaoke torna al tabellone. In vMix va attivato Settings → Web Controller (porta 8088).

**Musica con Spotify collegato:**
- al «Via!» il brano parte; quando qualcuno si prenota va in pausa e il gioco ricorda il punto esatto;
- risposta **giusta**: il brano riprende da quel punto e continua finché il conduttore non preme «Brano successivo» o «Karaoke»;
- risposta **sbagliata**: la musica resta in pausa e il conduttore la fa ripartire con **▶ Riproduci**, dal punto in cui si era fermata (il conto alla rovescia aspetta);
- «Brano successivo» **sfuma** la musica in 5 secondi, poi la mette in pausa e riporta il volume com'era.

**Conduttore con vMix sullo stesso schermo:** se la finestra del conduttore è stretta (metà schermo), la pagina passa alla versione compatta con i pulsanti principali sempre visibili in basso. In alternativa: Ctrl + − in Chrome (67–75%).

**Scorciatoie da tastiera** (schermo del conduttore): Spazio = Via · G = Giusto · S = Sbagliato · R = Mostra risposta · N = Brano successivo · K = Karaoke · P = Riproduci · O = Pausa. Non funzionano mentre stai scrivendo in un campo.

**Continua la canzone:** al «Via!» si sentono solo 10 secondi del brano, poi la musica si ferma da sola e si aprono le prenotazioni: chi si prenota canta come continua (i secondi si cambiano in «Squadre e punti»; «Apri ora» o il tasto A ferma subito e apre le prenotazioni). In questo gioco i brani partono da **0:30** (si cambia in «Squadre e punti»), così si salta l'introduzione. Per un singolo brano puoi indicare un altro punto, per esempio `Gloria - Umberto Tozzi | da 0:45` (vale anche negli altri giochi). Il karaoke riparte comunque dall'inizio.

**Classifica**: il pulsante **Mostra classifica** in alto (o tasto **C**) mette sul tabellone la classifica a schermo intero in qualsiasi momento; ripremilo per tornare al gioco.

**Extra** (si attivano e disattivano in «Squadre e punti»):
- **Conto alla rovescia** dopo il «Via!» (30 secondi di partenza, 0 = senza limite): si ferma quando qualcuno si prenota e riparte se la risposta è sbagliata. Se nessuno si prenota in tempo: «Tempo scaduto!», nessun punto.
- **Effetti sonori sul tabellone**: via, prenotazione, giusto, sbagliato, jolly, ultimi 5 secondi, tempo scaduto, vittoria. Se il browser blocca l'audio, sul tabellone compare «Attiva i suoni».
- **Pubblico**: chi non gioca sceglie «Non gioco: sono del pubblico» e non può prenotarsi.
- **Karaoke a turni**: con «Sì, karaoke!» le squadre cantano a turno, 40 secondi ciascuna (si cambia in «Squadre e punti»). Prima canta la squadra che ha indovinato, poi le altre che hanno giocatori collegati. Il tabellone mostra «Canta: …» con il conto alla rovescia e «Preparatevi: …» per la successiva; «Prossima squadra» passa subito alla successiva. Alla fine la musica sfuma.
- **Voto al karaoke**: solo alla fine del karaoke. Giocatori (non per la propria squadra) e pubblico scelgono dal telefono la squadra che ha cantato meglio, confermano con un secondo tocco e il voto non si può più cambiare. Quando hanno votato tutti, il tabellone mostra da solo il risultato (il conduttore può mostrarlo prima con «Mostra i voti ora»). I voti non danno punti: valgono per il premio «Migliori cantanti».
- **Premi della serata** a fine partita: il più veloce a prenotarsi, chi ha dato più risposte giuste e i migliori cantanti. Sul tabellone compaiono insieme alla classifica, quando il conduttore la mostra.

**Punti**
- I punteggi li vede solo il conduttore. Sul tabellone ci sono solo i nomi delle squadre e chi ha il jolly attivo: è il conduttore a decidere quando mostrare i punteggi, con il pulsante sopra le squadre (anche a fine partita).
- Risposta giusta **+1**, con il jolly attivo in quel gioco **+2**.
- Risposta sbagliata **−1**, anche con il jolly, ma la squadra **non è esclusa**: può prenotarsi di nuovo sullo stesso brano (nello spareggio invece chi sbaglia lascia la risposta agli altri).
- Ogni squadra ha **un solo jolly per tutta la partita**: vale per un intero gioco.
- Con i pulsanti + e − accanto ai punteggi puoi correggere a mano.

**Spareggio:** a brano secco, pescato a caso da «Canzoni famose» tra quelli non usati in partita. Possono prenotarsi solo le squadre in parità: chi risponde giusto vince, chi sbaglia lascia la risposta agli altri. Se sbagliano tutti, «Brano successivo» ne pesca un altro.

**Brani generati:** in ogni gioco il pulsante **Genera brani a caso** pesca dalla raccolta nel file `public/brani.js`, che puoi modificare. Con Spotify collegato non servono i link: al «Via!» il gioco cerca il brano da solo. Con **Trova i link Spotify** puoi cercarli tutti prima e controllarli.

**Edizioni:** accanto a «Genera brani a caso» scegli l'edizione.
- **Giovani · tutta la musica**: metà dei brani sono di prima del 2000 e metà di dopo.
- **Senior · soprattutto prima del 2000**: 8 brani su 10 sono di prima del 2000, ma qualcuno recente c'è sempre. Anche lo spareggio pesca soprattutto brani vecchi.

Ogni brano della raccolta ha l'anno (`| 1985`) oppure, dove l'anno non è sicuro, `| prima del 2000` o `| dopo il 2000`. Un brano senza nessuno dei due conta come «prima del 2000».

**Karaoke:** i brani italiani cantati adatti al karaoke sono segnati con `| karaoke` in `public/brani.js` (in «Cartoni animati», «Continua la canzone» e «Musica italiana» lo sono tutti). «Genera brani a caso» ne mette sempre almeno uno in ogni lista, tranne in «Strumentali famose».

**Aiuto per il conduttore:** sotto il nome del gioco compaiono risposta, anno e se il brano è da karaoke. Se l'anno non è nella lista e Spotify è collegato, lo prende da Spotify (può essere l'anno di una raccolta).

Formato della lista brani, una riga per brano:
```
Titolo - Artista | https://open.spotify.com/track/... | 1983 | da 0:30 | karaoke | indizio: testo da mostrare
```
Dopo il titolo, tutti i campi sono facoltativi. L'indizio compare sullo schermo: serve per esempio per i decenni.

## File

| File | A cosa serve |
|---|---|
| `public/index.html` | Il gioco: schermo, telefono, Spotify |
| `src/index.js` | Il server in tempo reale (Worker + Durable Object) |
| `wrangler.jsonc` | Configurazione di Cloudflare |

## Tempo per rispondere, classifiche e finale

- **Tempo per rispondere:** chi si prenota ha 10 secondi (impostabili in «Tempo per rispondere dopo la prenotazione», 0 = senza limite). Il conto alla rovescia si vede sul tabellone e nel tuo schermo. A tempo scaduto compare «Tempo scaduto!» e decidi tu se la risposta è giusta o sbagliata.
- **Classifica ogni due giochi:** quando, dopo due giochi giocati (poi quattro, sei…), scegli il gioco successivo, il tabellone mostra la classifica dall'ultima squadra alla prima. Sparisce da sola al «Via!». Prima dell'ultimo gioco rimasto non compare: puoi mostrarla solo tu con «Mostra classifica» (tasto C).
- **Finale passo per passo:** con «Fine partita» il tabellone mostra «Fine partita!». Poi premi il pulsante verde (o il tasto F) per svelare, uno alla volta: i più veloci (tutti i giocatori, con risposte giuste e tempo medio di prenotazione), i migliori cantanti del karaoke, la classifica dal 4° posto in su, con i punti, fino al 1° posto.

## Indovina l'anno

Ogni squadra scrive l'anno sul telefono e lo invia (una risposta per squadra). Sul tabellone, finché non hanno risposto tutti, si vede solo ✓ accanto a chi ha risposto: nessuno può copiare. Per una squadra senza telefono scrivi tu l'anno nella sua riga e premi Invio. Quando hanno risposto tutte (o finisce il tempo), il tabellone mostra tutti gli anni, dal più vicino al più lontano, e mette in risalto chi ha indovinato o ci è andato più vicino: 1 punto (2 con il jolly). Se più squadre indovinano o sono alla stessa distanza, il punto va a quella che ha inviato l'anno per prima. Nessun punto in meno.

## Brani sempre diversi

- «Genera brani a caso» non ripropone i brani già usciti, in nessun gioco: il gioco li ricorda sul server della partita (con il codice fisso), quindi vale anche tra una serata e l'altra e su un altro computer o telefono. Nella stessa partita una canzone non compare in due giochi diversi. Quando una raccolta è finita ricomincia, senza i brani più recenti.
- «Genera» a gioco iniziato cambia solo i brani che mancano: quelli già fatti restano e il conto «Brano X di N» continua.
- Arrivati all'ultimo brano, «Brano successivo» aggiunge da solo 10 brani nuovi invece di ripetere l'ultimo.
- Con «Nuova partita» ogni gioco riceve da solo una lista nuova. Le liste scritte da te restano come sono.
- Giro di prova: «Cambia brano» pesca un altro brano facile; puoi anche scriverlo tu nel campo.

## Continua la canzone

Solo canzoni italiane. Il conduttore controlla le parole con il testo su Spotify. Se un brano non ha il testo, durante il gioco premi «Senza testo: cambia brano»: al suo posto ne arriva un altro e quello senza testo non viene più proposto, su nessun dispositivo.

**Karaoke solo con il testo:** in ogni gioco c'è «Senza testo: niente karaoke». Se un brano su Spotify non ha il testo, premilo: per quel brano il karaoke non si può avviare, ora e nelle partite successive, e «Genera» non lo sceglie più come brano da karaoke.

**Pulsante PRENOTA:** la prenotazione parte appena il dito tocca il pulsante, anche sul bordo.

## Conduzione automatica

Nella fase «Collegamento» spunta **Conduzione automatica**. Tu porti i giocatori fino alle regole, poi fa tutto il gioco:
- a ogni brano si ascoltano prima 8 secondi (impostabili), poi sui telefoni e sul tabellone compaiono **6 risposte** (4–6, impostabili), tutte dello stesso periodo del brano giusto: titolo, oppure cantante in «Indovina il cantante». Il punto va alla squadra **più veloce a rispondere giusto** (+1, +2 con il jolly); chi sbaglia −1. Una risposta per squadra.
- In «Indovina l'anno» si scrive l'anno sul telefono, come sempre.
- Il gioco parte da solo, mostra la risposta, passa al brano successivo e, dopo «Brani per ogni gioco» (5, impostabili), al gioco successivo. Ogni due giochi mostra la classifica, alla fine fa la premiazione passo per passo e, se c'è parità, lo spareggio (anche quello a 4 risposte).
- «Continua la canzone» viene saltato, perché serve qualcuno che giudichi.
- Karaoke automatico (si può togliere): sui brani da karaoke il gioco chiede «Facciamo il karaoke?» e tutti votano Sì o No dal telefono (20 secondi, decide la maggioranza; a parità niente karaoke). Al massimo un karaoke per gioco. I telefoni dicono a ogni squadra quando tocca a lei e contano i secondi; alla fine si vota dal telefono e il tabellone mostra il risultato.
- In qualsiasi momento puoi premere «Ferma l'automatica» e continuare tu, oppure «Riprendi l'automatica».
