# Indovina la canzone

Gioco musicale a squadre da fare nella stessa stanza. Lo **schermo** (TV o computer) fa da tabellone per il conduttore. I **telefoni** dei giocatori servono solo per prenotarsi: chi preme per primo risponde a voce.

- 10 giochi: canzoni famose, cartoni animati, canzone al contrario, intro flash, indovina l'anno, sigle TV e film, continua la canzone, indovina il cantante, anni 80 · 90 · 2000, titolo tradotto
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
- **Canzone al contrario** non usa Spotify: si caricano file MP3 propri, che restano sul computer.

## Come si gioca

1. Il conduttore apre il sito → **Schermo**, sceglie il gioco nella barra arancione e controlla la lista dei brani.
2. I giocatori aprono il sito sul telefono → **Telefono** → codice, nome, squadra.
3. **Via!**: il brano parte (o lo fai partire tu) e i telefoni mostrano «VAI!».
4. Chi preme per primo blocca la musica e risponde a voce. Il conduttore preme **Giusto** o **Sbagliato**. Con «Sbagliato» quella squadra è fuori per quel brano e risponde la successiva.
5. **Mostra risposta**, karaoke se volete, poi **Brano successivo**.

Formato della lista brani, una riga per brano:
```
Titolo - Artista | https://open.spotify.com/track/... | 1983 | indizio: testo da mostrare
```
Dopo il titolo, tutti i campi sono facoltativi. L'indizio compare sullo schermo: serve per «Titolo tradotto» e per i decenni.

## File

| File | A cosa serve |
|---|---|
| `public/index.html` | Il gioco: schermo, telefono, Spotify |
| `src/index.js` | Il server in tempo reale (Worker + Durable Object) |
| `wrangler.jsonc` | Configurazione di Cloudflare |
