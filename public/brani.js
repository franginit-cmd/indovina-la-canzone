// Raccolta di brani per il pulsante «Genera brani a caso».
// Una riga per brano, nello stesso formato della lista del gioco:
//   Titolo - Artista | anno | indizio: testo
// Puoi aggiungere, togliere o correggere righe liberamente.
// Per «Cartoni animati» ci sono solo sigle italiane (titolo - interprete).
// Per «Sigle TV e film» la riga è il nome del film o della serie: il gioco cerca la sigla.
// «| 1985» è l'anno; dove l'anno non è indicato, «| prima del 2000» o «| dopo il 2000» servono all'edizione Senior.
// «| karaoke» segna i brani italiani cantati adatti al karaoke: «Genera brani a caso» ne mette sempre almeno uno.
window.BANK = {
  famose: `
Volare - Domenico Modugno | 1958 | karaoke
Azzurro - Adriano Celentano | 1968 | karaoke
Il mondo - Jimmy Fontana | 1965 | karaoke
Bohemian Rhapsody - Queen | 1975
Billie Jean - Michael Jackson | 1983
Albachiara - Vasco Rossi | 1979 | karaoke
Wannabe - Spice Girls | 1996
Hotel California - Eagles | 1976
Imagine - John Lennon | 1971
Yesterday - The Beatles | 1965
Let It Be - The Beatles | 1970
Like a Prayer - Madonna | 1989
I Will Always Love You - Whitney Houston | 1992
Dancing Queen - ABBA | 1976
Livin' on a Prayer - Bon Jovi | 1986
Don't Stop Believin' - Journey | 1981
Gloria - Umberto Tozzi | 1979 | karaoke
Felicità - Al Bano e Romina Power | 1982 | karaoke
L'italiano - Toto Cutugno | 1983 | karaoke
Vamos a la playa - Righeira | 1983
La donna cannone - Francesco De Gregori | 1983 | karaoke
Una vita da mediano - Ligabue | 1999 | karaoke
Happy - Pharrell Williams | 2013
Rolling in the Deep - Adele | 2010
Shape of You - Ed Sheeran | 2017
Despacito - Luis Fonsi | 2017
Uptown Funk - Mark Ronson, Bruno Mars | 2014
Zitti e buoni - Måneskin | 2021 | karaoke
Soldi - Mahmood | 2019 | karaoke
Blinding Lights - The Weeknd | 2019
Bad Guy - Billie Eilish | 2019
Levitating - Dua Lipa | 2020
As It Was - Harry Styles | 2022
Flowers - Miley Cyrus | 2023
Someone Like You - Adele | 2011
Thinking Out Loud - Ed Sheeran | 2014
Waka Waka (This Time for Africa) - Shakira | 2010
Viva la Vida - Coldplay | 2008
Mr. Brightside - The Killers | 2004
Brividi - Mahmood, Blanco | 2022 | karaoke
Ciao ciao - La Rappresentante di Lista | 2022 | karaoke
Supereroi - Mr. Rain | 2023 | karaoke
La noia - Angelina Mango | 2024 | karaoke
Roma-Bangkok - Baby K, Giusy Ferreri | 2015 | karaoke
Satisfaction - The Rolling Stones | 1965
Hey Jude - The Beatles | 1968
Stayin' Alive - Bee Gees | 1977
Y.M.C.A. - Village People | 1978
I Will Survive - Gloria Gaynor | 1978
Africa - Toto | 1982
Every Breath You Take - The Police | 1983
Careless Whisper - George Michael | 1984
We Are the World - USA for Africa | 1985
Sweet Child O' Mine - Guns N' Roses | 1987
Nothing Else Matters - Metallica | 1991
Smells Like Teen Spirit - Nirvana | 1991
Wonderwall - Oasis | 1995
Macarena - Los del Río | 1995
My Heart Will Go On - Céline Dion | 1997
Torn - Natalie Imbruglia | 1997
Can't Stop the Feeling! - Justin Timberlake | 2016
Shallow - Lady Gaga, Bradley Cooper | 2018
Dance Monkey - Tones and I | 2019
Watermelon Sugar - Harry Styles | 2019
Nel blu dipinto di blu - Domenico Modugno | 1958 | karaoke
Ti amo - Umberto Tozzi | 1977 | karaoke
Sarà perché ti amo - Ricchi e Poveri | 1981 | karaoke
Vita spericolata - Vasco Rossi | 1983 | karaoke
La solitudine - Laura Pausini | 1993 | karaoke
Certe notti - Ligabue | 1995 | karaoke
Andiamo a comandare - Fabio Rovazzi | 2016 | karaoke
Occidentali's Karma - Francesco Gabbani | 2017 | karaoke`,

  strumentali: `
Oxygène (Part IV) - Jean-Michel Jarre | 1976
Popcorn - Hot Butter | 1972
Axel F - Harold Faltermeyer | 1984
Chariots of Fire - Vangelis | 1981
Tubular Bells - Mike Oldfield | 1973
Albatross - Fleetwood Mac | 1968
Apache - The Shadows | 1960
Misirlou - Dick Dale | 1962
Green Onions - Booker T. & the M.G.'s | 1962
Frankenstein - The Edgar Winter Group | 1973
Jessica - The Allman Brothers Band | 1973
Take Five - The Dave Brubeck Quartet | 1959
The Entertainer - Scott Joplin | prima del 2000
Sandstorm - Darude | 1999
Children - Robert Miles | 1995
Café del Mar - Energy 52 | 1993
Nuvole bianche - Ludovico Einaudi | 2004
Experience - Ludovico Einaudi | 2013
Comptine d'un autre été - Yann Tiersen | 2001
Clair de lune - Claude Debussy | prima del 2000
Gymnopédie n. 1 - Erik Satie | prima del 2000
Für Elise (Per Elisa) - Ludwig van Beethoven | prima del 2000
Canon in D (Canone in re) - Johann Pachelbel | prima del 2000
Boléro - Maurice Ravel | prima del 2000
La primavera (Le quattro stagioni) - Antonio Vivaldi | prima del 2000
Eine kleine Nachtmusik - Wolfgang Amadeus Mozart | prima del 2000
Rondò alla turca - Wolfgang Amadeus Mozart | prima del 2000
Marcia di Radetzky - Johann Strauss padre | prima del 2000
Sul bel Danubio blu - Johann Strauss figlio | prima del 2000
Toccata e fuga in re minore - Johann Sebastian Bach | prima del 2000
Così parlò Zarathustra - Richard Strauss | prima del 2000
In the Hall of the Mountain King (Nell'antro del re della montagna) - Edvard Grieg | prima del 2000
Il volo del calabrone - Nikolaj Rimskij-Korsakov | prima del 2000
Guglielmo Tell, Ouverture - Gioachino Rossini | prima del 2000
Danza ungherese n. 5 - Johannes Brahms | prima del 2000
Danza della Fata Confetto (Lo schiaccianoci) - Pëtr Il'ič Čajkovskij | prima del 2000
Time - Hans Zimmer | 2010
He's a Pirate - Klaus Badelt | 2003
Animals - Martin Garrix | 2013
Pjanoo - Eric Prydz | 2008
Una mattina - Ludovico Einaudi | 2004`,

  cartoni: `
Kiss me Licia - Cristina D'Avena | prima del 2000
Occhi di gatto - Cristina D'Avena | prima del 2000
I Puffi sanno - Cristina D'Avena | prima del 2000
Mila e Shiro due cuori nella pallavolo - Cristina D'Avena | prima del 2000
Sailor Moon - Cristina D'Avena | prima del 2000
Hello! Spank - Cristina D'Avena | prima del 2000
Pollon, Pollon combinaguai - Cristina D'Avena | prima del 2000
Memole dolce Memole - Cristina D'Avena | prima del 2000
Siamo fatti così - Cristina D'Avena | prima del 2000
Hamtaro piccoli criceti, grandi avventure - Cristina D'Avena | dopo il 2000
One Piece - Tutti all'arrembaggio! - Cristina D'Avena | dopo il 2000
Pokémon - Giorgio Vanni | dopo il 2000
Dragon Ball - Giorgio Vanni
Detective Conan - Giorgio Vanni | dopo il 2000
Holly e Benji due fuoriclasse - Paolo Picutti | prima del 2000
Ken il guerriero - Giampi Daldello | prima del 2000
Lupin, l'incorreggibile Lupin - Enzo Draghi | prima del 2000
Lady Oscar - I Cavalieri del Re | prima del 2000
Capitan Harlock - La Banda dei Bucanieri | prima del 2000
Ufo Robot - Actarus | prima del 2000
Jeeg robot d'acciaio - Roberto Fogu | prima del 2000
Heidi - Elisabetta Viviani | prima del 2000
Candy Candy - Le Mele Verdi | prima del 2000
Il cerchio della vita (Il re leone) - Ivana Spagna | 1994
Hai un amico in me (Toy Story) - Riccardo Cocciante | 1996
All'alba sorgerò (Frozen) - Serena Autieri | 2013
Non si nomina Bruno (Encanto) | 2021
Oltre l'orizzonte (Oceania) | 2016`,

  intro: `
Smells Like Teen Spirit - Nirvana | 1991
Seven Nation Army - The White Stripes | 2003
Sweet Child O' Mine - Guns N' Roses | 1987
Another One Bites the Dust - Queen | 1980
Thriller - Michael Jackson | 1982
Beat It - Michael Jackson | 1983
Back in Black - AC/DC | 1980
(I Can't Get No) Satisfaction - The Rolling Stones | 1965
Smoke on the Water - Deep Purple | 1972
Eye of the Tiger - Survivor | 1982
Enter Sandman - Metallica | 1991
Under Pressure - Queen, David Bowie | 1981
Every Breath You Take - The Police | 1983
Where the Streets Have No Name - U2 | 1987
Superstition - Stevie Wonder | 1972
Jump - Van Halen | 1984
Gimme! Gimme! Gimme! - ABBA | 1979
Last Christmas - Wham! | 1984
Blinding Lights - The Weeknd | 2019
Sapore di sale - Gino Paoli | 1963 | karaoke
Musica leggerissima - Colapesce, Dimartino | 2021 | karaoke
Children - Robert Miles | 1995
Mambo No. 5 - Lou Bega | 1999
What Is Love - Haddaway | 1993
Bad Guy - Billie Eilish | 2019
Mr. Brightside - The Killers | 2004
Uptown Funk - Mark Ronson, Bruno Mars | 2014
Somebody That I Used to Know - Gotye | 2011
Get Lucky - Daft Punk | 2013
Feel Good Inc. - Gorillaz | 2005
Zitti e buoni - Måneskin | 2021 | karaoke
Billie Jean - Michael Jackson | 1983
Sweet Dreams (Are Made of This) - Eurythmics | 1983
Take On Me - a-ha | 1985
Livin' on a Prayer - Bon Jovi | 1986
Final Countdown - Europe | 1986
Owner of a Lonely Heart - Yes | 1983
Money for Nothing - Dire Straits | 1985
Born in the U.S.A. - Bruce Springsteen | 1984
Highway to Hell - AC/DC | 1979
Hotel California - Eagles | 1976
Stairway to Heaven - Led Zeppelin | 1971
Wannabe - Spice Girls | 1996
Crazy in Love - Beyoncé | 2003
Toxic - Britney Spears | 2003
Bad Romance - Lady Gaga | 2009
Believer - Imagine Dragons | 2017
Albachiara - Vasco Rossi | 1979 | karaoke
L'italiano - Toto Cutugno | 1983 | karaoke
Gioca jouer - Claudio Cecchetto | 1981`,

  anno: `
Volare - Domenico Modugno | 1958 | karaoke
Azzurro - Adriano Celentano | 1968 | karaoke
Imagine - John Lennon | 1971
Bohemian Rhapsody - Queen | 1975
Dancing Queen - ABBA | 1976
Ti amo - Umberto Tozzi | 1977 | karaoke
Albachiara - Vasco Rossi | 1979 | karaoke
Gloria - Umberto Tozzi | 1979 | karaoke
Sarà perché ti amo - Ricchi e Poveri | 1981 | karaoke
Felicità - Al Bano e Romina Power | 1982 | karaoke
Billie Jean - Michael Jackson | 1983
Vamos a la playa - Righeira | 1983
L'italiano - Toto Cutugno | 1983 | karaoke
Vita spericolata - Vasco Rossi | 1983 | karaoke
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
Soldi - Mahmood | 2019 | karaoke
Blinding Lights - The Weeknd | 2019
Zitti e buoni - Måneskin | 2021 | karaoke`,

  sigle: `
Friends | 1994
Star Wars | 1977
Il Padrino | 1972
Mission: Impossible | prima del 2000
Ghostbusters | 1984
Titanic | 1997
Harry Potter | 2001
Jurassic Park | 1993
Indiana Jones | 1981
Lo squalo | 1975
Rocky | 1976
Ritorno al futuro | 1985
Pirati dei Caraibi | 2003
James Bond | prima del 2000
La Pantera Rosa | 1963
I Simpson | 1989
Il trono di spade | 2011
La casa di carta | 2017
Stranger Things | 2016
Il Signore degli Anelli | 2001
Superman | 1978
Top Gun | 1986
Il buono, il brutto, il cattivo | 1966
C'era una volta il West | 1968
Profondo rosso | 1975
Il commissario Montalbano | 1999
Un posto al sole | 1996
Beautiful | 1987
Twin Peaks | 1990
Mr. Bean | 1990
Furia - Mal | prima del 2000 | karaoke
Mercoledì | 2022
Squid Game | 2021
Il gladiatore | 2000
Interstellar | 2014
Avengers | 2012
Mare fuori | 2020
Gomorra - La serie | 2014`,

  continua: `
Azzurro - Adriano Celentano | 1968
Il cielo in una stanza - Mina | 1960
La canzone del sole - Lucio Battisti | 1971
Emozioni - Lucio Battisti | 1970
Sarà perché ti amo - Ricchi e Poveri | 1981
Gloria - Umberto Tozzi | 1979
Ti amo - Umberto Tozzi | 1977
L'italiano - Toto Cutugno | 1983
Felicità - Al Bano e Romina Power | 1982
Vita spericolata - Vasco Rossi | 1983
Albachiara - Vasco Rossi | 1979
Certe notti - Ligabue | 1995
La solitudine - Laura Pausini | 1993
Notte prima degli esami - Antonello Venditti | 1984
Generale - Francesco De Gregori | 1978
Il ragazzo della via Gluck - Adriano Celentano | 1966
Una musica può fare - Max Gazzè
Andiamo a comandare - Fabio Rovazzi | 2016
Come mai - 883 | 1993
Hanno ucciso l'Uomo Ragno - 883 | 1992
Nord sud ovest est - 883 | 1993
Cuore matto - Little Tony | 1967
50 Special - Lùnapop | 1999
Ma il cielo è sempre più blu - Rino Gaetano | 1975
Gianna - Rino Gaetano | 1978
Bella senz'anima - Riccardo Cocciante | 1974
Il pescatore - Fabrizio De André | 1970
Grande amore - Il Volo | 2015
Roma-Bangkok - Baby K, Giusy Ferreri | 2015
Mille - Fedez, Achille Lauro, Orietta Berti | 2021
Ciao ciao - La Rappresentante di Lista | 2022
Supereroi - Mr. Rain | 2023
Tutto molto interessante - Fabio Rovazzi | 2016
Riccione - Thegiornalisti | 2017
Occidentali's Karma - Francesco Gabbani | 2017
La noia - Angelina Mango | 2024
Volare - Domenico Modugno | 1958
Nessuno mi può giudicare - Caterina Caselli | 1966
La bambola - Patty Pravo | 1968
Il mio canto libero - Lucio Battisti | 1972
Una donna per amico - Lucio Battisti | 1978
Splendido splendente - Donatella Rettore | 1979
Self Control - Raf | 1984
Una storia importante - Eros Ramazzotti | 1985
Vacanze romane - Matia Bazar | 1983
Gli anni - 883 | 1995
Sei un mito - 883 | 1993
Vivo per lei - Andrea Bocelli, Giorgia | 1995
Mi fido di te - Jovanotti | 2005
Sere nere - Tiziano Ferro | 2006
Rotolando verso sud - Negramaro | 2005
Soldi - Mahmood | 2019
Zitti e buoni - Måneskin | 2021
Brividi - Mahmood, Blanco | 2022`,

  cantante: `
Bad Guy - Billie Eilish | 2019
Rolling in the Deep - Adele | 2010
Shape of You - Ed Sheeran | 2017
Halo - Beyoncé | 2008
Toxic - Britney Spears | 2003
Umbrella - Rihanna | 2007
Poker Face - Lady Gaga | 2008
Firework - Katy Perry | 2010
Shake It Off - Taylor Swift | 2014
Blinding Lights - The Weeknd | 2019
Purple Rain - Prince | 1984
Vogue - Madonna | 1990
Rocket Man - Elton John | 1972
Heroes - David Bowie | 1977
Smooth Operator - Sade | 1984
Vita spericolata - Vasco Rossi | 1983 | karaoke
La solitudine - Laura Pausini | 1993 | karaoke
Senza una donna - Zucchero | 1987 | karaoke
Come saprei - Giorgia | 1995 | karaoke
Almeno tu nell'universo - Mia Martini | 1989 | karaoke
Caruso - Lucio Dalla | 1986 | karaoke
La cura - Franco Battiato | 1996 | karaoke
Sere nere - Tiziano Ferro | 2006 | karaoke
Più bella cosa - Eros Ramazzotti | 1996 | karaoke
Due vite - Marco Mengoni | 2023 | karaoke
Brividi - Mahmood, Blanco | 2022 | karaoke
Rotolando verso sud - Negrita | 2005 | karaoke
Tuta gold - Mahmood | 2024 | karaoke
Il mio canto libero - Lucio Battisti | 1972 | karaoke
Grande grande grande - Mina | 1971 | karaoke
Per Elisa - Alice | 1981 | karaoke
My Way - Frank Sinatra | 1969
Respect - Aretha Franklin | 1967
Jailhouse Rock - Elvis Presley | 1957
La vie en rose - Édith Piaf | 1947
Thriller - Michael Jackson | 1982
Like a Prayer - Madonna | 1989
I Will Always Love You - Whitney Houston | 1992
Bohemian Rhapsody - Queen | 1975
Your Song - Elton John | 1970
Imagine - John Lennon | 1971
Hello - Adele | 2015
Diamonds - Rihanna | 2012
Uptown Funk - Mark Ronson, Bruno Mars | 2014
Perfect - Ed Sheeran | 2017
Azzurro - Adriano Celentano | 1968 | karaoke
Albachiara - Vasco Rossi | 1979 | karaoke
Gloria - Umberto Tozzi | 1979 | karaoke
Una donna per amico - Lucio Battisti | 1978 | karaoke
La donna cannone - Francesco De Gregori | 1983 | karaoke
Notte prima degli esami - Antonello Venditti | 1984 | karaoke
Zitti e buoni - Måneskin | 2021 | karaoke
Soldi - Mahmood | 2019 | karaoke`,

  decenni: `
Take On Me - a-ha | 1985 | indizio: anni '80
Like a Virgin - Madonna | 1984 | indizio: anni '80
Billie Jean - Michael Jackson | 1983 | indizio: anni '80
Don't You (Forget About Me) - Simple Minds | 1985 | indizio: anni '80
Girls Just Want to Have Fun - Cyndi Lauper | 1983 | indizio: anni '80
Wake Me Up Before You Go-Go - Wham! | 1984 | indizio: anni '80
Self Control - Raf | 1984 | indizio: anni '80
Una storia importante - Eros Ramazzotti | 1985 | indizio: anni '80 | karaoke
Sweet Dreams (Are Made of This) - Eurythmics | 1983 | indizio: anni '80
Never Gonna Give You Up - Rick Astley | 1987 | indizio: anni '80
Every Breath You Take - The Police | 1983 | indizio: anni '80
Wonderwall - Oasis | 1995 | indizio: anni '90
Blue (Da Ba Dee) - Eiffel 65 | prima del 2000 | indizio: anni '90
Wannabe - Spice Girls | 1996 | indizio: anni '90
...Baby One More Time - Britney Spears | 1998 | indizio: anni '90
Losing My Religion - R.E.M. | 1991 | indizio: anni '90
Zombie - The Cranberries | 1994 | indizio: anni '90
Gli anni - 883 | 1995 | indizio: anni '90 | karaoke
Barbie Girl - Aqua | 1997 | indizio: anni '90
Rhythm Is a Dancer - Snap! | 1992 | indizio: anni '90
What Is Love - Haddaway | 1993 | indizio: anni '90
Crazy in Love - Beyoncé | 2003 | indizio: anni 2000
Hey Ya! - OutKast | 2003 | indizio: anni 2000
Toxic - Britney Spears | 2003 | indizio: anni 2000
Umbrella - Rihanna | 2007 | indizio: anni 2000
Poker Face - Lady Gaga | 2008 | indizio: anni 2000
Seven Nation Army - The White Stripes | 2003 | indizio: anni 2000
Hips Don't Lie - Shakira | 2006 | indizio: anni 2000
Viva la Vida - Coldplay | 2008 | indizio: anni 2000
Rehab - Amy Winehouse | 2006 | indizio: anni 2000
Crazy - Gnarls Barkley | 2006 | indizio: anni 2000
Rosso relativo - Tiziano Ferro | 2001 | indizio: anni 2000 | karaoke`,

  italiana: `
Grazie dei fiori - Nilla Pizzi | 1951
Vecchio frack - Domenico Modugno | 1955
Tintarella di luna - Mina | 1959
Una lunga storia d'amore - Gino Paoli | 1984
Senza fine - Gino Paoli | 1961
Se telefonando - Mina | 1966
Una carezza in un pugno - Adriano Celentano | 1968
In ginocchio da te - Gianni Morandi | 1964
Fatti mandare dalla mamma - Gianni Morandi | 1962
La bambola - Patty Pravo | 1968
Pensieri e parole - Lucio Battisti | 1971
Acqua azzurra, acqua chiara - Lucio Battisti | 1969
Il mio canto libero - Lucio Battisti | 1972
Fiori rosa fiori di pesco - Lucio Battisti | 1970
Grande grande grande - Mina | 1971
Piazza Grande - Lucio Dalla | 1972
4/3/1943 - Lucio Dalla | 1971
L'anno che verrà - Lucio Dalla | 1979
Questo piccolo grande amore - Claudio Baglioni | 1972
Rimmel - Francesco De Gregori | 1975
Bocca di rosa - Fabrizio De André | 1967
Rumore - Raffaella Carrà | 1974
A far l'amore comincia tu - Raffaella Carrà | 1976
Tanti auguri - Raffaella Carrà | 1978
Margherita - Riccardo Cocciante | 1976
Pazza idea - Patty Pravo | 1973
Ancora tu - Lucio Battisti | 1976
Ti sento - Matia Bazar | 1985
Vacanze romane - Matia Bazar | 1983
Un'estate al mare - Giuni Russo | 1982
Maledetta primavera - Loretta Goggi | 1981
Fotoromanza - Gianna Nannini | 1984
Bello e impossibile - Gianna Nannini | 1986
Siamo solo noi - Vasco Rossi | 1981
Sally - Vasco Rossi | 1996
Strada facendo - Claudio Baglioni | 1981
Perdere l'amore - Massimo Ranieri | 1988
Si può dare di più - Gianni Morandi, Enrico Ruggeri, Umberto Tozzi | 1987
Gli uomini non cambiano - Mia Martini | 1992
Quello che le donne non dicono - Fiorella Mannoia | 1987
Terra promessa - Eros Ramazzotti | 1984
Adesso tu - Eros Ramazzotti | 1986
Balliamo sul mondo - Ligabue | 1990
Ragazzo fortunato - Jovanotti | 1992
L'ombelico del mondo - Jovanotti | 1995
Mi fido di te - Jovanotti | 2005
Occidentali's Karma - Francesco Gabbani | 2017
Fai rumore - Diodato | 2020
Brividi - Mahmood, Blanco | 2022
Mille - Fedez, Achille Lauro, Orietta Berti | 2021
Ciao ciao - La Rappresentante di Lista | 2022
Supereroi - Mr. Rain | 2023
La noia - Angelina Mango | 2024
Cenere - Lazza | 2023
Due vite - Marco Mengoni | 2023
Soldi - Mahmood | 2019
Roma-Bangkok - Baby K, Giusy Ferreri | 2015
Riccione - Thegiornalisti | 2017
Italodisco - The Kolors | 2023
Vietato morire - Ermal Meta | 2017`
};
