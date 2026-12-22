# Supercar 6 • Framtidsvärlden

Speldesign av S & E. Hela spelet finns i `index.html`. Inga paket, externa resurser, API-nycklar eller byggsteg behövs.

## Spela och publicera

- Öppna index.html i en webbläsare på datorn för att provköra. På mobilen rekommenderas en publicerad webbadress.
- För GitHub, packa upp zip-filen och lägg filerna direkt i roten av ett eget repo. Kontrollera att index.html ligger bredvid README.md. För GitHub Pages väljer du Settings → Pages → Deploy from a branch → main → / (root) → Save. Använd länken som Pages visar.
- För Netlify, öppna det befintliga projektets Deploys och dra in den uppackade mappen. För automatisk publicering kan du koppla samma projekt till repot med main som gren, tomt byggkommando och punkt som publiceringsmapp.
- För en minimal publicering räcker det att lägga upp index.html. Behåll namnet med små bokstäver. Spelet visar initialerna S & E i gränssnittet. Ändra dem i HTML-filen före publicering om ni vill.
- Bank, fickpengar, fordon och upplåsning sparas lokalt i webbläsaren om den tillåter det. Behåll samma webbadress och webbläsare för att behålla det gamla banksaldot. Byte från Netlify till GitHub Pages flyttar inte saldot mellan domäner. Spelet är för en spelare. Meny avslutar den aktuella rundan.

## Spelchefens guide

Styr med ratten och håll tummen på GASA. Dra tummen uppåt för turbo, nedåt för broms och åt vänster för volt, utan att släppa. Det går också att trycka direkt på knapparna. På dator styr du med pilarna, håller T för turbo och gör en volt med mellanslag i luften. På cirkelbanan följer bilen svängarna automatiskt, men du måste byta fil för att köra om. Turbon tar slut och laddas om. Kör på de gula blixtarna på banan för att ladda snabbare. Tryck VOLT tidigt i hoppet, annars kraschlandar du. Två volter i samma hopp ger dubbelvolt.

1. Kör norrut över två blå ramper. Vingarna fälls ut automatiskt.
2. Håll farten i tolv sekunder under polisjakten. Militär och pansarvagnar ansluter. Sväng hårt i två sekunder i fart för att utlösa en tornado.
3. Följ den gula pilen till ett Lucky Block med slumpad belöning.
4. Kör mot den gröna utgången. Vid målet öppnas portalen. Första gången får du 10 000 spelkronor, sedan 2 500. Följ pilen in eller välj Framtidsvärlden i menyn nästa gång.

I Framtidsvärlden flyger du framåt och styr i sidled. Bromsa vid rött. Grön passage ger 250 spelkronor. Kör du mot rött måste du väja mellan bilarna och få upp försprånget till 100 procent utan turbo eller volter. Vid noll hinner poliserna ikapp och du förlorar ett av tre liv. Kör 9600 meter för att gå i mål, få 5 000 kronor och sätta tidsrekord.

## Karriären

Tre lopp och en boss. Varje lopp har tre stjärnor: vinn, kör utan krock och gör en dubbelvolt. Varje ny stjärna ger 1 000 kronor. Den som har vunnit alla tre och har sex stjärnor får möta Kung Krasch. Han spärrar vägen, lägger ut olja och kör med turbo en gång per varv. Slår man honom får man hans bil Krossaren.

I garaget uppgraderas motor, turbo, däck och volt i fem nivåer per bil.

## Garaget

Regnbågsbilen är gratis. Lastbilen kostar 15 000, monstertrucken 30 000 och motorcykeln 60 000 spelkronor. Pengar i banken räknas med. Byt fordon från menyn. Fordonet som var valt i en tidigare version får du behålla.

## Ändra svårigheten

Överst i skriptet i index.html finns `RACES` (karriärens lopp: varv, svårighet `pace`, pris och olja), `COST` (vad uppgraderingarna kostar), `PACE` (motståndarnas inbördes fart, lägre är lättare), `BOLTS` (turboblixtarnas plats), `SKY_GOAL` (längden på Framtidsvärlden) och priserna i `cars`.

## Test

Kör `node test.cjs` i mappen med Node.js. Testet kör spelets faktiska JavaScript med simulerade kontroller, lagring och rityta. Det kontrollerar uppdrag, portal, trafikljus, jakt, lopp, tornado och sparande. Testa även skärmens layout och flera samtidiga fingrar på den mobil ni ska använda.
