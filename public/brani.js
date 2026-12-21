// Raccolta di brani per il pulsante «Genera brani a caso».
// Una riga per brano, nello stesso formato della lista del gioco:
//   Titolo - Artista | anno | indizio: testo
// Puoi aggiungere, togliere o correggere righe liberamente.
// Per «Cartoni animati» e «Sigle TV e film» la riga è il nome del cartone o del film:
// il gioco cerca su Spotify la sigla con quel nome.
window.BANK = {
  famose: `
Volare - Domenico Modugno
Azzurro - Adriano Celentano
Il mondo - Jimmy Fontana
Bohemian Rhapsody - Queen
Billie Jean - Michael Jackson
Albachiara - Vasco Rossi
Wannabe - Spice Girls
Hotel California - Eagles
Imagine - John Lennon
Yesterday - The Beatles
Let It Be - The Beatles
Like a Prayer - Madonna
I Will Always Love You - Whitney Houston
Dancing Queen - ABBA
Livin' on a Prayer - Bon Jovi
Don't Stop Believin' - Journey
Gloria - Umberto Tozzi
Felicità - Al Bano e Romina Power
L'italiano - Toto Cutugno
Vamos a la playa - Righeira
La donna cannone - Francesco De Gregori
Una vita da mediano - Ligabue
Happy - Pharrell Williams
Rolling in the Deep - Adele
Shape of You - Ed Sheeran
Despacito - Luis Fonsi
Uptown Funk - Mark Ronson, Bruno Mars
Zitti e buoni - Måneskin
Soldi - Mahmood
Blinding Lights - The Weeknd`,

  strumentali: `
Oxygène (Part IV) - Jean-Michel Jarre
Popcorn - Hot Butter
Axel F - Harold Faltermeyer
Chariots of Fire - Vangelis
Tubular Bells - Mike Oldfield
Albatross - Fleetwood Mac
Apache - The Shadows
Misirlou - Dick Dale
Green Onions - Booker T. & the M.G.'s
Frankenstein - The Edgar Winter Group
Jessica - The Allman Brothers Band
Take Five - The Dave Brubeck Quartet
The Entertainer - Scott Joplin
Sandstorm - Darude
Children - Robert Miles
Café del Mar - Energy 52
Nuvole bianche - Ludovico Einaudi
Experience - Ludovico Einaudi
Comptine d'un autre été - Yann Tiersen
Clair de lune - Claude Debussy
Gymnopédie n. 1 - Erik Satie
Für Elise (Per Elisa) - Ludwig van Beethoven
Canon in D (Canone in re) - Johann Pachelbel
Boléro - Maurice Ravel
La primavera (Le quattro stagioni) - Antonio Vivaldi
Eine kleine Nachtmusik - Wolfgang Amadeus Mozart
Rondò alla turca - Wolfgang Amadeus Mozart
Marcia di Radetzky - Johann Strauss padre
Sul bel Danubio blu - Johann Strauss figlio
Toccata e fuga in re minore - Johann Sebastian Bach
Così parlò Zarathustra - Richard Strauss
In the Hall of the Mountain King (Nell'antro del re della montagna) - Edvard Grieg
Il volo del calabrone - Nikolaj Rimskij-Korsakov
Guglielmo Tell, Ouverture - Gioachino Rossini
Danza ungherese n. 5 - Johannes Brahms
Danza della Fata Confetto (Lo schiaccianoci) - Pëtr Il'ič Čajkovskij`,

  cartoni: `
Pokémon
Dragon Ball
Holly e Benji
Lupin III
I Puffi
Heidi
Lady Oscar
Mila e Shiro
Doraemon
Sailor Moon
Capitan Harlock
Atlas Ufo Robot Goldrake
L'Ape Maia
Candy Candy
Kiss me Licia
Occhi di gatto
Detective Conan
One Piece
Hello Spank
Pippi Calzelunghe
Mazinga Z
Lamù
Ken il guerriero
Remì
Hamtaro
Peppa Pig
Il re leone - Hakuna Matata
La sirenetta - In fondo al mar
Toy Story - Hai un amico in me
Frozen - All'alba sorgerò`,

  intro: `
Smells Like Teen Spirit - Nirvana
Seven Nation Army - The White Stripes
Sweet Child O' Mine - Guns N' Roses
Another One Bites the Dust - Queen
Thriller - Michael Jackson
Beat It - Michael Jackson
Back in Black - AC/DC
(I Can't Get No) Satisfaction - The Rolling Stones
Smoke on the Water - Deep Purple
Eye of the Tiger - Survivor
Enter Sandman - Metallica
Under Pressure - Queen, David Bowie
Every Breath You Take - The Police
Where the Streets Have No Name - U2
Superstition - Stevie Wonder
Jump - Van Halen
Gimme! Gimme! Gimme! - ABBA
Last Christmas - Wham!
Blinding Lights - The Weeknd
Sapore di sale - Gino Paoli
Musica leggerissima - Colapesce, Dimartino
Children - Robert Miles
Mambo No. 5 - Lou Bega
What Is Love - Haddaway`,

  anno: `
Volare - Domenico Modugno | 1958
Azzurro - Adriano Celentano | 1968
Imagine - John Lennon | 1971
Bohemian Rhapsody - Queen | 1975
Dancing Queen - ABBA | 1976
Ti amo - Umberto Tozzi | 1977
Albachiara - Vasco Rossi | 1979
Gloria - Umberto Tozzi | 1979
Sarà perché ti amo - Ricchi e Poveri | 1981
Felicità - Al Bano e Romina Power | 1982
Billie Jean - Michael Jackson | 1983
Vamos a la playa - Righeira | 1983
L'italiano - Toto Cutugno | 1983
Vita spericolata - Vasco Rossi | 1983
Like a Virgin - Madonna | 1984
We Are the World - USA for Africa | 1985
Livin' on a Prayer - Bon Jovi | 1986
Smells Like Teen Spirit - Nirvana | 1991
I Will Always Love You - Whitney Houston | 1992
Wannabe - Spice Girls | 1996
My Heart Will Go On - Céline Dion | 1997
Believe - Cher | 1998
Crazy in Love - Beyoncé | 2003
Hey Ya! - OutKast | 2003
Umbrella - Rihanna | 2007
Rolling in the Deep - Adele | 2010
Gangnam Style - PSY | 2012
Happy - Pharrell Williams | 2013
Uptown Funk - Mark Ronson, Bruno Mars | 2014
Despacito - Luis Fonsi | 2017
Shape of You - Ed Sheeran | 2017
Soldi - Mahmood | 2019
Blinding Lights - The Weeknd | 2019
Zitti e buoni - Måneskin | 2021`,

  sigle: `
Friends
Star Wars
Il Padrino
Mission: Impossible
Ghostbusters
Titanic
Harry Potter
Jurassic Park
Indiana Jones
Lo squalo
Rocky
Ritorno al futuro
Pirati dei Caraibi
James Bond
La Pantera Rosa
I Simpson
Il trono di spade
La casa di carta
Stranger Things
Il Signore degli Anelli
Superman
Top Gun
Il buono, il brutto, il cattivo
C'era una volta il West
Profondo rosso
Il commissario Montalbano
Un posto al sole
Beautiful
Twin Peaks
Mr. Bean`,

  continua: `
Azzurro - Adriano Celentano
Il cielo in una stanza - Mina
La canzone del sole - Lucio Battisti
Emozioni - Lucio Battisti
Sarà perché ti amo - Ricchi e Poveri
Gloria - Umberto Tozzi
Ti amo - Umberto Tozzi
L'italiano - Toto Cutugno
Felicità - Al Bano e Romina Power
Vita spericolata - Vasco Rossi
Albachiara - Vasco Rossi
Certe notti - Ligabue
La solitudine - Laura Pausini
Notte prima degli esami - Antonello Venditti
Generale - Francesco De Gregori
Il ragazzo della via Gluck - Adriano Celentano
Una musica può fare - Max Gazzè
Andiamo a comandare - Fabio Rovazzi
Come mai - 883
Hanno ucciso l'Uomo Ragno - 883
Nord sud ovest est - 883
Cuore matto - Little Tony
50 Special - Lùnapop
Ma il cielo è sempre più blu - Rino Gaetano
Gianna - Rino Gaetano
Bella senz'anima - Riccardo Cocciante
Il pescatore - Fabrizio De André
Grande amore - Il Volo`,

  cantante: `
Bad Guy - Billie Eilish
Rolling in the Deep - Adele
Shape of You - Ed Sheeran
Halo - Beyoncé
Toxic - Britney Spears
Umbrella - Rihanna
Poker Face - Lady Gaga
Firework - Katy Perry
Shake It Off - Taylor Swift
Blinding Lights - The Weeknd
Purple Rain - Prince
Vogue - Madonna
Rocket Man - Elton John
Heroes - David Bowie
Smooth Operator - Sade
Vita spericolata - Vasco Rossi
La solitudine - Laura Pausini
Senza una donna - Zucchero
Come saprei - Giorgia
Almeno tu nell'universo - Mia Martini
Caruso - Lucio Dalla
La cura - Franco Battiato
Sere nere - Tiziano Ferro
Più bella cosa - Eros Ramazzotti
Due vite - Marco Mengoni
Brividi - Mahmood, Blanco
Rotolando verso sud - Negrita
Tuta gold - Mahmood`,

  decenni: `
Take On Me - a-ha | indizio: anni '80
Like a Virgin - Madonna | indizio: anni '80
Billie Jean - Michael Jackson | indizio: anni '80
Don't You (Forget About Me) - Simple Minds | indizio: anni '80
Girls Just Want to Have Fun - Cyndi Lauper | indizio: anni '80
Wake Me Up Before You Go-Go - Wham! | indizio: anni '80
Self Control - Raf | indizio: anni '80
Sweet Dreams (Are Made of This) - Eurythmics | indizio: anni '80
Never Gonna Give You Up - Rick Astley | indizio: anni '80
Every Breath You Take - The Police | indizio: anni '80
Wonderwall - Oasis | indizio: anni '90
Blue (Da Ba Dee) - Eiffel 65 | indizio: anni '90
Wannabe - Spice Girls | indizio: anni '90
...Baby One More Time - Britney Spears | indizio: anni '90
Losing My Religion - R.E.M. | indizio: anni '90
Zombie - The Cranberries | indizio: anni '90
Gli anni - 883 | indizio: anni '90
Barbie Girl - Aqua | indizio: anni '90
Rhythm Is a Dancer - Snap! | indizio: anni '90
What Is Love - Haddaway | indizio: anni '90
Crazy in Love - Beyoncé | indizio: anni 2000
Hey Ya! - OutKast | indizio: anni 2000
Toxic - Britney Spears | indizio: anni 2000
Umbrella - Rihanna | indizio: anni 2000
Poker Face - Lady Gaga | indizio: anni 2000
Seven Nation Army - The White Stripes | indizio: anni 2000
Hips Don't Lie - Shakira | indizio: anni 2000
Viva la Vida - Coldplay | indizio: anni 2000
Rehab - Amy Winehouse | indizio: anni 2000
Crazy - Gnarls Barkley | indizio: anni 2000`,

  italiana: `
Grazie dei fiori - Nilla Pizzi
Vecchio frack - Domenico Modugno
Tintarella di luna - Mina
Una lunga storia d'amore - Gino Paoli
Senza fine - Gino Paoli
Se telefonando - Mina
Una carezza in un pugno - Adriano Celentano
In ginocchio da te - Gianni Morandi
Fatti mandare dalla mamma - Gianni Morandi
La bambola - Patty Pravo
Pensieri e parole - Lucio Battisti
Acqua azzurra, acqua chiara - Lucio Battisti
Il mio canto libero - Lucio Battisti
Fiori rosa fiori di pesco - Lucio Battisti
Grande grande grande - Mina
Piazza Grande - Lucio Dalla
4/3/1943 - Lucio Dalla
L'anno che verrà - Lucio Dalla
Questo piccolo grande amore - Claudio Baglioni
Rimmel - Francesco De Gregori
Bocca di rosa - Fabrizio De André
Rumore - Raffaella Carrà
A far l'amore comincia tu - Raffaella Carrà
Tanti auguri - Raffaella Carrà
Margherita - Riccardo Cocciante
Pazza idea - Patty Pravo
Ancora tu - Lucio Battisti
Ti sento - Matia Bazar
Vacanze romane - Matia Bazar
Un'estate al mare - Giuni Russo
Maledetta primavera - Loretta Goggi
Fotoromanza - Gianna Nannini
Bello e impossibile - Gianna Nannini
Siamo solo noi - Vasco Rossi
Sally - Vasco Rossi
Strada facendo - Claudio Baglioni
Perdere l'amore - Massimo Ranieri
Si può dare di più - Gianni Morandi, Enrico Ruggeri, Umberto Tozzi
Gli uomini non cambiano - Mia Martini
Quello che le donne non dicono - Fiorella Mannoia
Terra promessa - Eros Ramazzotti
Adesso tu - Eros Ramazzotti
Balliamo sul mondo - Ligabue
Ragazzo fortunato - Jovanotti
L'ombelico del mondo - Jovanotti
Mi fido di te - Jovanotti
Occidentali's Karma - Francesco Gabbani
Fai rumore - Diodato`
};
