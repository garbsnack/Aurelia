# Amelyne – sessionsstart

Hämta aktuell main från garbsnack/Aurelia. Kontrollera git status och jämför med senast verifierad spelversion. Bevara lokala ändringar. Utveckla i development.html. index.html är den publika huvudadressen och ändras bara när användaren ber om det (kopia av verifierad development.html). Ändra ALDRIG v6-reconstructed.html. Bevara ?qa=1 och ?admin=1. Spel https://garbsnack.github.io/Aurelia/development.html

Arbeta självständigt på svenska. K, OK eller punkt betyder fortsätt. Spara tokens med riktade sökningar, korta loggar och korta svar. Testa, korrigera, testa igen och spara verifierade förbättringar på GitHub. Uppdatera denna fil efter varje spelversion med commit, faktiska resultat och nästa steg. Behåll tidigare säkerhetskopior.

## Senast verifierat

V87 Jonas: lägg in musiken i spelet. development.html spelar music/*.mp3 med Web Audio (rec*-funktionerna): en låt per kapitel, boss med intro (2,2 s), loop per fas och övergång vid fasbyte, slutmeny efter seger, guldlåten med 10 ägg. Startmenyn har kvar syntmelodin (01 startmeny underkänd, väntar på hans val). Synten är reserv på file:// och om en fil inte går att ladda. tools/portals.cjs tar med music/ i zip (cirka 15 MB). check, combat, features, audio, keyboard, devices, practice, gates, portals, replay --nonstop och nya tests/music.cjs klarade i Chromium. Ej avlyssnat av människa. index.html orörd.

V86.1 Jonas: inget stigande ljud, samma ljud men lite mer givande. V86:s stompSound borttaget; monstrens ursprungliga stompljud återställda exakt, plus stompBody() (djup duns, kort smäll), lika varje gång. Isvalsen kvar. check, combat, features, audio, replay --nonstop, portals klarade i Chromium. Ej avlyssnat av människa.

V86 Jonas: stompljudet mer givande, isbanans (Moonsilver Vale) melodi skar och ska vara ismagisk och ljuv. stompSound(): djup duns, studsig popp och treklang som stiger för varje stomp i rad (2,5 s), ersätter monstrens egna stompljud. moonScore: ny vals i A-lydisk, rena sinusklockor i mellanregistret med ekon och frostgnistor; energi över 2 kHz 4,7 → 0 % (mätt). check, combat, audio, features, practice, replay --nonstop, portals klarade i Chromium. Ej avlyssnat av människa. index.html orörd. Admin-HTML skickas bara i chatten, laddas aldrig upp.

V85.4 Jonas: bad bara om tydligare text, inte tjockare eller annan stil (V85.2 och V85.3 var fel och är återställda). development.html = V85.1 utom att glöden runt .title och .sub är utbytt mot en 1 px mörk kant; samma typsnitt, tjocklek, storlek och färg. Övriga skärmar som i V85.1. check, devices, features, keyboard, practice, replay --nonstop, portals klarade i Chromium; före/efter granskad på bild. Lärdom: ändra bara det han ber om.

V85.3 Jonas: även rubriken AMELYNE. .title: Cinzel 700, glöden borta, samma guldtoning, mörk kant, samma bredd som underrubriken. Cinzel 700 kördes genom removeOverlaps (annars streck i Y). .logo/.kicker på övriga skärmar: diset borta, mörk kant. check, devices, features, keyboard, practice, replay --nonstop, portals klarade i Chromium; startskärm och Practice granskade på bild. Kvar: användarens kontroll.

V85.2 Jonas: underrubriken THE UNYIELDING LIGHT disig; ska vara klarast, samma stil och färg. .sub: inbäddad Cinzel 700 ("Cinzel Sub"), glödfiltret borta, skarp mörk kant, samma bredd som titeln. Endast startskärmen. devices, features, keyboard, practice, replay --nonstop, portals klarade i Chromium; före/efter granskad på bild. Kvar: användarens kontroll.

V85.1 Jonas: mätaren ska inte följa med efter förlorat liv; ägg, checkpoints och hjärtan har inget med speedrunning att göra; ett hjärta per kapitel med chans att ta dem. Kedjan nollas igen. Sex hjärtan (bana 3, 6, 9, 15, 18, 23). Flyttade ägg (bana 6, 8, 23) och hjärtan: tests/prizes.cjs ger 0 ägg, checkpoints och hjärtan i full fart, tests/eggs-back.cjs (nu även heart) når dem utan att förlora liv. RUN_VERSION 20. Alla tester klarade i Chromium. Kvar: användarens kontroll, spel-ID, uppladdning av de nya zip-filerna.

V85 Jonas: balansera allt för speedrun utan stopp med full fartmätare, och versioner för spelsajter med reklam. Kedjan räcker 3,2 s (4,8 s med Star Chain; förut 2,4/4), följer med efter förlorat liv och står still i skyddet. Kortare gap bana 9, 16, 18, 19; flaggan på bana 19 flyttad. RUN_VERSION 19 (topplista och rekord börjar om). Alla tester klarade i Chromium; nonstop 0 skador, 0 stopp, full mätare 99,7 %. balance.cjs full mätare cirka 68 → 70 % (bana 1–20), skador oförändrade. Ägg bana 6, 8, 23 går att ta i full fart (även före V85). Nytt tools/portals.cjs bygger portals/amelyne-<sajt>.zip (crazygames, poki, gamedistribution, gamemonetize, plain) utan admin, topplista och externa anrop; GD_ID och GM_ID krävs för de två. tests/portals.cjs testar med låtsade och blockerade SDK, inte mot sajternas riktiga. Kvar: användarens kontroll, spel-ID, uppladdning.

V84.9 Jonas: fyrkanter i bokstäverna. Orsak: inbäddade Exo 2 (500/700/800) hade överlappande konturer (86 tecken per vikt) som syntes genom .logo/.kicker-konturen. Överlappen sammanslagna med fontTools removeOverlaps (kräver skia-pathops); Cinzel var redan ren. Byts typsnittet måste samma sak göras. check, features, keyboard, devices, practice, replay --nonstop klarade i Chromium; rubriken granskad på bild. Kvar: användarens kontroll.

V84.8 Jonas: ägget ska bara plockas, med ljud och en kul bildeffekt. Ägget räknas direkt vid beröring (ersätter V83-regeln om landning; dör man sedan behåller man ägget). player.carry, bannern (#eggtoast, eggToast) och QA-knappen EGGS 9/10 borttagna. Ny eggPop: skalhalvorna flyger isär och en gul kyckling flaxar upp. check, features, practice, audio, replay --nonstop och samlarrutten klarade i Chromium. Kvar: användarens kontroll.

V84.7 Jonas: ägget på huvudet någon sekund är dåligt. Ägget försvinner nu direkt vid beröring med klang, effekter och EASTER EGG n/10; inget bärs synligt. Det räknas fortfarande tyst vid landning, och dör man innan dyker det upp igen (tionde äggets finalruta kommer vid landning).

V84.6 Jonas: delay när man plockar upp ägg. Sedan V83 kom ljud, räknare och banner först vid landning. Nu kommer äggklangen, stjärnorna och texten LAND TO KEEP THE EGG direkt vid beröringen; vid landning kort bekräftelse (sfx kept) och EASTER EGG n/10. Regeln att ägget räknas först på mark är oförändrad. check, features, practice, audio, replay --nonstop och samlarrutten klarade i Chromium. Kvar: användarens kontroll; inget hack uppmätt på fysisk enhet.

V84.5 Jonas valde stjärnförslag 3, men bättre i stillastående. drawCape: CAPE_STARS = [spring a, spring b, stå a, stå b], glider mellan dem med farten (smoothstep av m); under-kurvan L[1]+6+5*m*m*m. tests/cape.cjs: 9 stjärnor, 0 utanför, 0 dolda, största rörelse 1,75 px. check, features, practice, gates, replay --nonstop klarade i Chromium. Kvar: användarens kontroll.

V84.4 Jonas: skarpa ljud, särskilt shardsen, ska vara harmoniska (ersätter kravet att bevara V51-shardljudet). Shard: mjuk C-durkrusning (C5 E5 G5 C6 + C4, bara sinus). Alla effekter: inga såg/fyrkantvågor, inget över 1600 Hz, mjukare anslag, dämpat brus; ljust filter 4000 Hz. Mätt med nya tests/soft.cjs (andel energi över 2,5 kHz): boost 19→3 %, dash 18→7 %, crack 18→4 %, äggfinal 11→0 %. check, combat, features, audio, practice, gates, replay --nonstop klarade i Chromium. Ej avlyssnat av människa.

V84.3 Jonas: samma antal stjärnor som förut (9), bättre spridning, inga utanför manteln och inget hack. drawCape: varje stjärna har en fast plats mellan mantelns överkant och en mjuk linje innanför vågfållen. Nytt tests/cape.cjs (8500 bildrutor): 9 stjärnor, 0 hörn utanför, 0 dolda, största rörelse 1,6 px per fysiksteg. check, features, practice, gates, replay --nonstop klarade i Chromium. Kvar: användarens kontroll.

V84.2 Jonas: stjärnorna på manteln inte jämnt fördelade över hela ytan. 13 stjärnor (CAPE_STARS) sprids nu efter area över den synliga delen av mantelns faktiska kontur varje bildruta (drawCape). check, features, practice, gates, replay --nonstop klarade i Chromium; poser granskade på bild.

V84.1 Jonas: "inte bra, menyn syns ju inte" (V84:s stora stjärna bakom genomskinlig ruta). Rutan är tät igen, jättestjärnan borttagen, spelets emblemstjärna hel och centrerad i rutan i stället för kronan. check, devices, features, keyboard, practice klarade i Chromium; mätt 517–1279 px höjd och mobil 844×390/932×430. Endast startskärmen.

V84 Jonas: ägg och flaggor hade för liten marginal mot falldöden, man stannade efter portalen, inget lagg, menystjärnan ska vara spelets egen. Låga priser flyttade upp till högst y 515 (falldöd 610; förut upp till 600); tests/eggs-back.cjs testar nu alla 10 ägg och 6 flaggor utan att sjunka under y 540. tests/prizes.cjs: 0 ägg/flaggor i full fart. Hållen tangent/knapp gäller vidare genom uppgraderingsrutan. Menyn: spelets emblemstjärna bakom genomskinlig ruta, animationerna billigare (28 → cirka 45 bilder/s i mjukvarurendering, spelet 60). RUN_VERSION 18. Alla tester klarade i Chromium (check, combat, checkpoints, realms, features, gates, keyboard, refresh, devices, practice, spawns, samlarrutt, 3× nonstop). Kvar: provspelning, lagg på fysisk enhet, supabase.sql körd.

V83.1 Jonas: stjärnan på startskärmen syntes inte. Ny stor stjärna i SVG (.msstar): guldspetsar åt sidorna, diagonalt och uppåt/nedåt, glöd och små gnistor som andas. Endast startskärmens bakgrund. check, devices, features, keyboard, practice i Chromium. På små liggande mobiler täcker rutan det mesta.

V83 Jonas: äggen ska vara jävligt svåra men gå att ta utan att dö. Förut räckte det att dyka, nudda och dö. Nu bärs ägget (player.carry) och räknas först när man står på mark; förlorat liv skickar tillbaka det. Samma geometri som V82. RUN_VERSION 17. Alla tester klarade i Chromium: check (nya kontroller för bärande och tappat ägg), features, combat, checkpoints, realms, gates, keyboard, refresh, devices, practice, spawns, eggs-back (10/10), prizes (0), replay samlarrutt (10 ägg) och 3× --nonstop. solve-collector tar nu cirka 40 min. Kvar: provspelning.

V82 Jonas: alla ägg ska kunna tas utan att dö. Uppmätt: bana 6 och 18 gick i praktiken inte. Bana 6-ägget flyttat 100 px åt höger, bana 18-ägget upp till y 420 i gapet (tests/levels.cjs). Nytt tests/eggs-back.cjs: alla 10 ägg tas och spelaren landar utan att förlora liv. Fortfarande inget ägg eller checkpoint i full fart. RUN_VERSION 16. Alla tester klarade i Chromium inklusive solve, solve-collector och replay (samlarrutten 10 ägg). Testdatorn är inte en människa: provspelning återstår.

V81.2 Portaler stod stilla när enheten bad om minskad rörelse (uppmätt). Portaler, monsteranimationer och startmenyns effekter rör sig nu alltid; skakningar, fartstreck och blixtar är fortfarande av i det läget. devices.cjs täcker övningslistan (19 storlekar). check, features, devices, keyboard, practice, gates, realms, combat och replay --nonstop klarade i Chromium. Ej testat i Safari eller på fysisk enhet.

V81.1 Grönt = gå vidare (Begin Journey, From checkpoint, Play efter uppgradering); Practice och LEVELS lila. Endast CSS. check, features, devices, keyboard, practice, gates klarade i Chromium.

V81 backup/amelyne-v81 (development.html, index.html är V77). Övningsläge (knapp på startskärmen, LEVELS i HUD; upplåsta banor = nådda i riktig runda; egna banbästa i amelyne-practice-15, ingen ranking, obegränsade liv, start från stillastående). Egna tangenter i inställningarna (P, Esc, R, M reserverade). Handkontroll: A hopp, X eld, B/RB/RT dash, Start paus, Back fråga om omstart. R frågar fortfarande (Jonas vill inte ha direkt omstart). RUN_VERSION 15 oförändrad, banor orörda. supabase.sql ska köras av Jonas; den stoppar bara orimliga tider, riktigt skydd kräver omspelning på server. Alla tester klarade i Chromium inklusive nya tests/practice.cjs; felfri hel runda 263,5 s, 0 skador. Handkontroll endast simulerad. Kvar: provspelning, fysisk platta, riktig handkontroll, supabase.sql körd, lås 1.0, spelportaler.

V80 backup/amelyne-v80 (development.html, index.html är V77). Balansering. Ny mätare tests/balance.cjs (datorspelare som ser 1,6 s framåt men trycker med 90 ms tidsfel; skador per bana) och tests/balance-boss.cjs. Gapen omställda bana för bana i tests/levels.cjs så att svårigheten stiger per kapitel: snitt skador per bana 1–4 0,5 · 5–8 0,5 · 9–12 0,8 · 13–16 1,1 · 17–20 1,7 · 21–23 2,6 · boss 3. Toppar borttagna (bana 6, 11, 21, sista gapen). Ett monster borttaget på bana 1. Bossen: 24/32/40 träffar (före 20/28/40), tätare skott i fas 1 och 3. Flaggorna på bana 19 och 23 sänkta. RUN_VERSION 15. Alla tester klarade i Chromium: check, combat, checkpoints, realms, features, gates, keyboard, refresh, devices, spawns (1623), prizes (0 på felfri runda), 3× replay --nonstop (bossen 232,2 s, 0 skador, 0 stopp) och samlarrutten (10 ägg, 6 checkpoints). Mätarens siffror är relativa: en människa får fler skador. Den väljer inte shards och mäter inte pekskärm. Kvar: användarens provspelning, fysisk platta, topplistans insändning, spelportaler.

V79 backup/amelyne-v79 (development.html, index.html är V77). Facken borttagna; ägg, checkpoints och hjärtan handsatta i tests/levels.cjs med vakter och trappsteg. tests/prizes.cjs: inget ägg eller checkpoint går att ta i full fart (0), hjärtan får. Uppgraderade monster lika stora som vanliga, uppgraderad eld skjuter var 2,8 s. Inga lila efter bana 4. Bana 17–20 bara uppgraderade och pansar. Svamp startar vid beröring, förbrukar inget hopp och bär framåt; bana 9–11 har raviner som bara svampen klarar. Dashägget på bana 12 ligger i avgrunden mellan taggmonster. RUN_VERSION 14. Alla tester klarade i Chromium: check, combat, checkpoints, realms, features (ett fel under samtidig belastning, klarat vid omkörning), gates, keyboard, refresh, devices, spawns (1626), prizes, 3× replay --nonstop och samlarrutten (10 ägg). solve-collector sparar färdiga rader med PART=fil. Testspelare (före sista justeringen): bana 13–16 cirka 1–3 träffar och fall, 17–23 cirka 0–11; de klarar inte svampraviner på 9–11. Kvar: användarens provspelning, fysisk platta, topplistans insändning, spelportaler.

V78.2 Startskärmen: samma lätta, glödande stil som V78, bara ett steg större (variabeln --t styr titel, undertitel och krona), Cinzel 500. Användaren tyckte att fet stil och stor ruta var för mycket. Endast CSS och typsnitt. keyboard och devices klarade i Chromium. index.html är V77.

V78 backup/amelyne-v78 (bara development.html, index.html är V77). Alla 23 banor omritade i tests/levels.cjs: egen form, rytm och idé per bana, plattformshöjd 130–470. Ändra banorna där och kör levels, solve, solve-boss, solve-collector och alla tester i den ordningen. Ingen eld i Dreamdrift (17–20). Dashen har samma regel hos bossen som på banorna, nya bossrutter från tests/solve-boss.cjs. Testspelare med slarv: 0–2 dödsfall på bana 1–8, 0–4 på 9–12, i snitt cirka 2–6 på 13–21 med stor spridning, bana 22 cirka 1. RUN_VERSION 13. Alla tester klarade i Chromium: tre nonstop 225,4 s till bossen, 0 skador före bossen, 0 stopp, 0 tappade pluppar, samlarrutten 10 ägg och 6 checkpoints utan tappad fart. Kopia före ombyggnaden: backup/before-level-rebuild. Kvar: fysisk telefon och platta, topplistans insändning, spelportaler.

V77 backup/amelyne-v77. Kritikergranskning. Spelet gick cirka 12 % för fort på 144 Hz (bildrutor avrundades till fysiksteget). Nu styr pace och owed klockan och renderBetween ritar mellan stegen på 75, 90, 144, 165 och 240 Hz (tests/refresh.cjs). Dashen gav nästan konstant odödlighet och oändlig flygning från bana 12: nu oskadbar bara under dashen plus 90 ms, laddas om på mark, stomp eller krossat pansar och ger ett hopp i luften. Bossarenan har kvar gamla dashen. En slarvig testspelare dog 0 gånger på bana 12–19 före ändringen, efter den stiger det till cirka 10 på bana 20. Pil upp hoppar. RUN_VERSION 12. Alla tester klarade i Chromium: tre nonstop 0 skador och 0 tappade pluppar, samlarrutten 10 ägg och 6 checkpoints. Kvar: fysisk telefon och platta, riktig insändning till topplistan, annonskoppling (window.__plat) per spelportal. index.html uppdaterad till V77 på användarens begäran 2026-12-24, tidigare version i backup/index-before-v77.

V76 backup/amelyne-v76. Spawnfelet: player.on pekade kvar på en rörlig eller rasande plattform så att hjälten drogs genom marken efter återkomst. Nu går alla vägar tillbaka via settle(), spawnplatsen ligger väl inne på fast mark och man är oskadbar tills man rör sig eller skjuter (tests/spawns.cjs, 1632 återkomster). Ägg och checkpoints ligger i nischer (NOOK) av fast berg som bara öppnar sig åt höger, så man måste vända om (tests/nooks.cjs, över 24000 försök framåt utan träff). replay.cjs kräver att snabbrutten inte tar något ägg eller någon checkpoint och att samlarrutten tar 10 ägg och 6 checkpoints. Inga linjer på svävande plattformar. Uppgraderade monster: inga horn, 34 % större, markmonster hoppar (LEAP), flygare dyker (SWOOP), ensamma taggmonster rusar från kant till kant, eld skjuter två skott, mer liv till och med bana 16. Alla tester klarade i Chromium: tre nonstop 0 skador, 0 stopp, 0 tappade pluppar. Kvar: fysisk telefon och platta.

V75 backup/amelyne-v75. Kritisk genomgång av hela spelet. Varje värld har egen mark via tabellen FEATURES: m = svävande plattform (moveGround bär spelare och monster), c = sprucken plattform (håller 850 ms, faller, är tillbaka efter 3,6 s), s = studssvamp, g = lavagejser i gapet efter plattformen (varnar 700 ms, dash går igenom). Aldrig vid flagga, ägg eller hjärta. Shards ligger aldrig på monster, minst 110 px isär i sidled och på löp- eller hopphöjd. Aldrig två likadana markmonster på samma plattform. Ljus, himmel och landskap skiftar på varje bana (LIGHT, AIR), svarta hålet växer 21–23 och är borta i bossarenan. Bannamn under LEVEL. Tangentguiden syns bara på bana 1, 12 och i paus, DASH först när den finns. Norrskenet målas en gång. Bossens ringsalva är utan slump. Finalens krona och ägg får plats. Topplista och PB börjar om (RUN_VERSION 11) eftersom banorna är ändrade. Nytt tests/realms.cjs. Alla tester klarade i Chromium: tre nonstop 294,85 s till bossen, 0 skador, 0 tappade pluppar, samlarrutten 10 ägg och 0 skador. Kvar: fysisk iPhone, Android och platta, lyssning på nya ljud.

V74 backup/amelyne-v74. Shards minst 140 px isär i sidled på alla banor (vakt i check.cjs, SPACING i solve.cjs). Full fart dödar inte längre monster vid beröring, utan spelaren skadas (vakt i combat.cjs, 359 monster). Stomp, dash och eld är oförändrade. Rutterna är omräknade efter ändringen. Tre nonstop når bossen på 294,9 s utan skada eller tappade pluppar, max fart 98,75 % av tiden (resten är uppbyggnaden på bana 1). Samlarrutten: 18 shards per bana, 10 ägg, 0 skador. Stående läge pausar spelet och vändnotisen ligger över pekknapparna. PAUSED krockar inte med pilarna på små mobiler. Ny tests/devices.cjs med 19 skärmstorlekar. Alla tester klarade i Chromium. Kvar: fysisk iPhone, Android och platta.

V73 backup/amelyne-v73. Tangentbordsknappen borttagen (det tysta släppet av kvarvarande textfokus finns kvar). Nonstop upgrades heter nu "Upgrade without stopping" med en förklarande rad. keyboard, features, check och replay --nonstop klarade i Chromium. Kvar: fysisk iPhone, även om värdappens tangentbord nu ligger kvar.

V72 backup/amelyne-v72. Banorna 1–23 styrs av tabellerna PLATFORMS (oförändrad geometri), MONSTERS (handsatta, versal = uppgraderad) och SHARD_TABLE (byggd av tests/solve.cjs). Bana 1 utan flygare. Uppgraderade monster: egen färg, 20 % större, horn och glöd. Eld uppgraderas först i lavan. Gröna taggmonster på båda sidor om ägget på bana 12. Hjärtan i rader om elva. Vit fet text på lila knappar. check, combat, checkpoints, features, gates, keyboard, tre nonstop (boss 294,8 s, toppfart 98,75 %, inga skador) och samlarrutten (10 ägg, 1 skada) klarade i Chromium. Kvar: fysisk iPhone och platta.

V71 backup/amelyne-v71. Plattor: HUD, paneler och pekknappar skalas upp (--ui även för pekskärm med kortsida minst 600 px). START OVER har två olika knappfärger. PAUSED ligger ovanför tangentguiden. Inga pekknappar bakom topplistan. Bredare startpanel. Felfria banor i rad ger FLAWLESS ×N med stigande klang. Banor och fysik orörda. check, keyboard, features, combat, gates, checkpoints, tre nonstop och samlarrutten klarade i Chromium. Kvar: fysisk iPhone och platta, lyssning på ljudet.

## Historik
V70 2fe0dcc backup/amelyne-v70. Segerskärmen: knapparna sida vid sida och namnfältet på en rad från 501 px höjd, namnraden även på lägre skärmar. TOP LIST hamnade tidigare utanför vid 1280×517 och, med namnfält, även vid 1920×950 och 1920×1080. Endast CSS. Mätt 501–1440 px höjd och mobil 667×331 till 932×430. check, keyboard, features, combat och tre nonstop klarade i Chromium. Samlarrutten ej körd (endast CSS). Kvar: fysisk iOS-kontroll.

V69 95dbc78 backup/amelyne-v69. 16 taggmonster ersatta med hoppvänliga på bana 5, 7, 12, 14 och 17–20. 358 totalt, 203 hoppvänliga inklusive spöken i fysisk fas. Ny kontroll i tests/check.cjs. Chromium check, combat, tre nonstop och samlarrutten klarade. Boss 294,60 s i full fart.

V68 440d5495eacd5a554e2d0bc68e0e5fa0e7b79fb0. Återställningsgrenar backup/amelyne-v68, backup/amelyne-v67, backup/amelyne-v66, backup/amelyne-v65, backup/amelyne-v64, backup/amelyne-v63, backup/amelyne-v62 och backup/amelyne-v56. Hämta separat kopia med git show 440d549:development.html > Amelyne-V68.html.

Node.js och Playwright i Chromium. Se tests/README.md. Kör från projektroten. Använd isolerade tester utan riktiga rekord.

    node tests/check.cjs
    node tests/replay.cjs
    node tests/replay.cjs tests/collector.txt

V68 klarade 24 banor med 414 shards varav 37 djupa. Tre fullfartsrutter med Nonstop upgrades nådde bossen på 294,60 s. Inga skador, stopp eller tappade pluppar före bossen, maxfart 98,7 %. Seger 322,12 s på dator. Samlarrutt med 10 ägg och 7 uppgraderingspauser 770,17 s, 17 liv kvar. 358 monster, 85 pansar, 8 hjärtan, 6 checkpoints.

    node tests/replay.cjs --nonstop
    node tests/replay.cjs --nonstop 844x390
    node tests/replay.cjs --nonstop 1280x517
    node tests/checkpoints.cjs

## V68

Shards förlänger aktiv kedja framåt. Släpp eld vid två pluppar på första banan och stompa för tredje. Håll FIRE eller Enter för automateld. Musikmenyn har Nonstop upgrades, annars gäller Play. Bossträffar ger ingen fart. Endast pansar och spöken på 21–23. Alla 29 slutplattformsshards är omplacerade. Guldportaler med blå virvel. Ingen livsgräns. Fortsätt efter varje game over. Belöningsannonser från värden, gratis på fristående GitHub Pages, fortsatt spel utan rekord. Alla sex checkpoints testade både direkt och efter banbyte.

Bevara V51-shardljudet, gemensam färg på aktiva fartpluppar, tredje pluppen enbart via stomp före uppgradering, hoppbuffring och hopp efter dash. Inga äggledtrådar eller automatisk respawn. Portalbesök återställer monster. Båda runomgångarna vid 28 och 14 HP kräver tre dashträffar var. Ingen skada genom skölden.

## V67

V66 räckte inte på användarens iPhone. V67 släpper kvarvarande textfokus när menyn återkommer. Tangentbordsknappen uppe till vänster använder inputmode=none och blur vid aktivt tryck. tests/keyboard.cjs och tests/features.cjs godkända i Chromium. Kontroll på fysisk iPhone i appens webbläsare återstår. En webbsida kan inte garantera stängning av värdappens eget tangentbord.

## V66

Ingen automatisk fokus på start- eller omstartsknappen på pekskärmar. Kör node tests/keyboard.cjs och node tests/features.cjs. Båda godkända i Chromium. Mobiltest visade startfokus i V65 och inget i V66. Fysiskt iOS-tangentbord ej verifierat. 

## V65

Användaren blir yr av vertikal kamerarörelse. Behåll fast höjd, utan liftView. Start, mål och bossgolv har GATE_Y=328. Höjden för vanliga banor sätts efter generering för att bevara mellanplattformar och patruller. Båda knappsekvenserna uppdaterade. Kör node tests/gates.cjs för att verifiera höjd och kamera. 144 kontroller på dator och emulerad mobil godkända.

## V64

Top List → Local Bests visar banrekord och separat segertid med 10 ägg. Spelsidorna står för annonser. Ingen simulerad annons i publikt spel. Testa värdens rewarded via mock. Justering av patruller på 21–23 gav mer plats för landning. Samlarrutten fick en extra vänstersekvens på bana 21. Behåll eldvarningen. Extra skottfördröjning bröt tidigare rutterna på bana 10.

    node tests/features.cjs
    node tests/combat.cjs
    node tests/audio.cjs development.html

Chromium med mobil emulering 844×390 klarade touch, avbrott och 10 ägg. Testade alla 309 monster, varav 177 stompbara och 132 faror. Ljud mätt via OfflineAudioContext i sju scenarier. Ingen subjektiv lyssning eller fysisk mobiltest. Se tests/README.md för detaljer.

- V88: startmenyn spelar inspelad music/menu.mp3 (lugnt utdrag ur slutmenyns låt, 60 s).
- V89: menylåten har tydligare harpa (kortare rum) och mörk början som ljusnar.
- V90: musiken fortsätter genom popup, paus, uppgraderingar, game over och continue (tests/music-continue.cjs).
- V91: startvolym musik 90, effekter 55 (gäller en gång även sparade val); lägre tak för effekter.
- V92: shard på bana 2 (841) flyttad upp till y=292; första hjärtat (bana 3) till y=405.
- V93: mobil ritar i högst 2x upplösning (mot hack); färre/svagare fart-bubblor, fartstreck och stjärnor.
- V96: knappmarkeringen tonas bara in/ut (ingen omritning) och knapparnas läge mäts inte om mitt i en bildruta (hack vid touch).
- V97: inga blockerande touchmove/forcechange-lyssnare (hack vid touch). Adminmätaren delar upp hack med/utan finger.
- V98: låg shard på bana 5 (x=1566) flyttad från y=508 till 390. Hacket i admin-filen kommer från filvisaren; Pages-länken hackar inte (Jonas test).
- OBS: tests/levels.cjs SKRIVER OM development.html (PLATFORMS, HEARTS m.m.) och återställer handflyttade lägen (shards y, första hjärtat 3:[1535,405]). Kör den inte som test.
- V99: full skärpa på mobil igen (2x-taket borttaget; hacket berodde på filvisaren).
- V100: fart-effekterna, knappmarkeringen och touch-lyssnarna återställda till före hackfelsökningen. Hackmätaren borttagen ur admin-filen.
- V101: introt kunde starta i game over-rutan (menyväckaren låg kvar efter att rundan börjat). Borttagen så fort en runda startat.
- V102: kapitel 5 fler uppgraderade eldmonster, sista banan bara uppgraderade (PLATFORMS oförändrade, en shard på bana 23 flyttad); bossen tåligare (BOSS_HITS 48/56/64), mildare spiraler, egen dash-fas (3x3 stjärnor, skott biter inte); bossbalk centrerad; svårare ägg (4,6,8,15,23), större glödande ägg, löpfåglar, äggräknare, fågelparty (10/10), adminknappar; ny slutmusik music/victory.mp3; ember.mp3 (240 s) och dream.mp3 (166 s) omrenderade mjukare. OBS: tests/fast.txt, collector.txt och mobile-boss.json är inaktuella för bana 17–23 och bossen (replay.cjs faller tills rutterna räknas om; solve.cjs skriver om SHARD_TABLE, kör den inte utan att bevara handflyttade shards). tests/levels.cjs är inaktuell mot development.html.
- V103: Bird party only from the victory screen (golden button under the ten eggs), rebuilt with ten characters; victory screen plays "end"; eggs hatch in a showcase; eggs 2,4,6,10,15,21,23 moved low into guarded gaps; dash phase: 3, 3, 5 stars, each set stuns the boss (max one third per stun); final phase: spiral, falling stars, nova, marching beams.
- V104: Birds redrawn as goofy cartoons (ink outline, ten different silhouettes, bulging eyes, rubber legs); a hatched bird runs along the bottom edge without stopping.
- V105: wizard bird is last and named JONAS; VIOLET->JENNIE, OSCAR->LOI (cane, glasses kept); harder egg/flag spots (need all jumps and/or dash); no ghost guards early; more upgraded ghosts 21-23; no crown in finale; end panel: three buttons in a row, eggs above BIRD PARTY; boss stage 2 shielded while airborne; blasts charge the speed meter in the boss fight.
- V106: win panel egg row spaced (iPhone overlap); Tango renamed Markus; old bird colours back; no spell chain charge on shielded boss; several eggs/flags moved under islands; monster palette per world (red blobs L3-4, ice blobs 'I' L5-8, elite 'E' L17-20, fire/armoured instead of ghosts L21-23), fierce crystal blue.
- V107: dawn, moon, comet, dream, void extended to ~4:00 with new variations of their own themes (w/run/v107/ext.py + splice.py), old material unchanged.
- V108: touch buttons 10px higher. Continue-here keeps all monsters and revives where you fell, or on the first free solid spot before it (reviveSpot).
- V109: touch buttons taller (pad 76, jump 84, dash/fire 78 px) on coarse pointers.
- V110: no monster is ever removed on respawn/retry (freeSpot moves the hero instead). Level 23 checkpoint island no longer cracks (tests/checkpoints.cjs passes).
- V111: jelly tiers each harder (red < ice 1.15x speed, faster/higher leap < elite 1.3x, highest leap, helmet = one extra stomp, 2 blasts). Elite redesigned: obsidian, gold rim, horned helmet, 1.2x.
- V112: removed the pink/orange side streaks next to the eyes on upgraded monsters.
- V113: holding the fire button or key no longer auto-fires; one press, one shot.
- V114: dark elite has steel side thorns (hurts from the side, stompable from above), clearer horns, dies after 3 hits (shots or stomps); gold comes off piece by piece. The blue ice jelly got the side thorns too (toughness and speed unchanged).
- V115: side thorns drawn behind the body and a bit larger.
- V116: dark elite has armour; thorns point straight out from shoulder guards; slanted horns replaced by a helmet crest.
- V117: elite armour is gold; no spike on the helmet.
- V118: elite uses design C: knight helmet with cheek/nose guards, one big gold thorn per side, chin guard.
- V119: elite sheds armour in sections: helmet, then thorns and chin guard (bare, normal hit width), third hit kills.
- V120: armour goes first, then the helmet; removed the gold rim on the elite body (looked like a diadem).
- V121: upgraded armoured monster is mithril with diamond facets and needs two dashes (first cracks it, bounces the player, dash refilled), with anvil clang and shatter sounds.
- V121: upgraded armoured monster is mithril with diamond facets and needs two dashes (first cracks it, bounces the player, dash refilled), with anvil clang and shatter sounds.
- V122: upgraded ghosts vanish while the player faces them and reappear (and shoot) when she looks away; replaces their timed fading.
- V123: rising flame-like wisps around upgraded monsters replaced by three small orbiting stars and a softer glow.
- V124: upgraded ghosts no longer get the red glow and stars; they keep their own purple look.
- V125: the upgraded fire monster keeps its rising flames.
- V126: upgraded ghosts use the earlier vanish/appear animation (380 ms fade with ring).
- V127: no fire monsters in the last chapter (levels 21-23); replaced by ghosts, same case (upgraded stays upgraded).
- V128: the Hollow Star's drama: dark entry where the star is torn apart and the name slams in, roar/debris/sky colour at phase breaks, bigger red last phase with meteor rain and heartbeat (one more meteor each side), white flash and three step death blow. New 21 s star fanfare (victory.mp3, 96 bpm D major); end.mp3 has a stronger first 10 s and takes over on the fanfare's last chord.
- V129: win music = the star blast (victory.mp3, 4 s) running straight into the ending at 2.5 s; end.mp3 is now a 100 s loop cut from the old 180 s take (climax first, calm parts removed). The end panel shows the AMELYNE logo instead of THE LIGHT PREVAILS; the large boss name at the entry is removed.
- V130: win music follows the star: the old fanfare's build-up (victory.mp3, climax removed, rising level) while the star is put together, then at 10 s the ending's D C G D theme (old 0:40) as the climax; end.mp3 is now [40-90]+[120-170] of the old take.
- V131: the build-up's choir and low brass continue under the whole ending loop (end.mp3, rendered from the ending's chords).
- V132: win music is one 136 s take (victory.mp3) that dies into silence: build-up, three rising peaks (trumpets and full kit on the last), smooth choir/brass bed, then the menu song's celesta part; end.mp3 removed. menu.mp3 softened (less treble) and loops without the fade-out.
- V133: star music: Bb bars at 60/70 s replaced by the take's G bar; no choir at the end, harp sinks away and the celesta melody ends alone, slowing and dying out (w/run/v133_win.py + v133_tail.py).
- V134: Amelyne gets a determined battle face (slanted lids and brows, set smirk) while the boss is alive, easing in after the entrance; normal face again when it dies.
- V135: admin button "Kill boss" (goes to level 24 first if needed).
- V136: "TAP TO BEGIN" over the start screen (skipped with ?qa=1), manifest.webmanifest + icons/ so the game installs as an app (start development.html, fullscreen, landscape); menu theme starts on open where the browser allows it.
- V137: star music: the two patched phrases in the middle removed (file now 120.6 s); the celesta melody enters one bar after the mighty part, first note no longer faded in (w/run/v137_win.py + v137_tail.py).
- V138: the odd tone at 1:00 was the first D6 of the old take's calm melody (old 90.0-90.6 s) carried in by the splice; the first piece now ends before it (w/run/v138_win.py).
- V139: chapter songs (dawn..void, gold) loop seamlessly like the menu: LOOP table [start,end] in development.html, crossfade baked into each mp3 (w/run/v139_loops.py, v139_void.py; originals w/run/v139/orig). Boss loops already sample exact; victory does not loop.
- V140: star assembly: boss drops an empty cracked emblem star; six chapter-coloured shard waves fill it, then it bursts on the victory song's 10 s peak.
- V141: ny stjärnscen (canvas, hundratals shards sugs in, ljusexplosion), bosstjärnan hel guld utan sprickor. Flaggan bana 7 flyttad. Sista banan i varje kapitel bara uppgraderade monster (bana 12 får uppgraderad eld). Nonstop är förval och fartmätaren fylls vid varje port.
- V142: slutlåten spelas en gång (började om efter appbyte/ljud av-på). Samma spruckna stjärna (som omslagsbilden) vid spawn, död och i början av slutscenen, sprickorna läker när shardsen sugs in.
- V143: inga lila sprickor (mörkbrunt med guldkant), den spruckna stjärnan står still vid spawn, död och slutscen.
- V144: broken star gets depth (tilted pieces, bevelled cracks, ember in the rift); end-menu star restarts after Bird Party (not reproducible in Chromium); measured: all 23 levels can be run nonstop, unhurt, full speed meter from the first charge, without flags/hearts/eggs (also with 92 ms decision steps), so no placement changes.
- V145: menu logo has crown + crystal divider; cracked star redrawn (gold, white core, splinters); touch buttons lower/tighter with touch zone extending 72px up; upgraded armour not before ch.5, elite (golden armour) added in last chapter; L6 low shard raised.
- V146: Hollow Star holds only the cover star's inner core (CORE_ART, recoloured to goldStar's palette) at spawn, in its chest and at death; the finale joins the core into the unchanged goldStar. Cracked/broken star code removed.
- V147: title redrawn as inline SVG after the cover (crown, gold Cinzel with larger swashed A and E, divider) on start and end panel; the small emblem above the start title is hidden. Jonas: draw it, do not cut and paste raster art.
- V148: reverted V147 (Jonas asked only for the crown): original title, colours, divider and emblem back; only .kcrown's shape is the cover crown, same size and gradient.
- V149: crown uses the title's gradient and shadow.
- V150: star emblem above the title removed from the start menu (end panel keeps it).
- V151: start panel is as wide as its content (24px sides) instead of 500/560px.
- V152: start panel sound button bottom right; TAP TO BEGIN centred between the divider and the panel bottom.
- V153: level 3 monsters half purple, half red (5/5); level 12: four ground upgraded fire monsters replaced by upgraded blue jellies (check.cjs allows them there).
- V154: upgraded share balanced per level (guards counted; normal armour before ch.5 excluded): K2 25/47/71/100, K3 0/25/60/100, K4 38/57/78/100, K5 42/59/83/100, K6 50/70/100. Every monster debuts normal (ghosts normal on 21). Ghosts: normal lila L21, red horned one shot L22, black crowned 3-shot fan L23. All 23 levels verified nonstop (/tmp beam run).
- V155: monster totals never decrease (5,8,9,11,12,13,14,15,15,16,17,18,18,19,20,20,21,22,23,23,24,24,25), upgraded shares as V154. Touch hitbox follows the body (bodyReach 40-52, was 34-37), stomp needs feet above the monster's middle. All 23 levels verified nonstop and unhurt (/tmp beam run).
- V156: left/right pad wider (200 → 250 px on phones).
- V157: levels 5-6 plain purple jellies replaced by blue (all jellies there are blue).
- V159: V158 reverted at Jonas's request (level 12 has its 4 blue jellies again).
- V160: eldmonster siktar bara när de kan träffa; vanliga siktar alltid 1 s före skott, uppgraderade 0,42 s.
- V161: tom dödsruta efter admin-hopp (tap to begin låg kvar), admin-knappen täckte paus/musik, bossens skott låg kvar efter continue here.
- V162: ny lavalåt music/ember.mp3 (e-moll, riktiga ackordbyten, refräng med kör, lugna partier; loop [5.625,148.125]; w/lava/lava.py).
- V163: lavalåten: lavamuller, glödknaster, bubblor, vulkanstötar, frygiskt lavariff med manskör; loop [5.625,163.125].
- V164: lila spökena skjuter (ett långsamt skott), inga horn på spökena, färre diamantpansar på bana 21 (2), aldrig två pansar på samma plattform.
- V165: touchknapparna 8 px högre, hopp/dash/skjut 24 px längre in; ägg 4/12/23, hjärtan 15/18 och några shards lyfta så inget går bakom knapparna.
- V166: new boss music from the user's Treblo tracks (p1 Black Hole 128 bpm 30s, p2 Event Horizon Siege 45s, p3 Singularity Massacre 160 bpm 24s) with fixed-tone choir added in each track's chords (build script outside repo). Transition length per phase in BOSS_LEAD.
- V167: the whole boss fight is one song (Cosmic Annihilation, 152 bpm): approved 7.2 s intro (INTRO_MS), entrance animation timed to it (APPEAR_MS bar 2, SLAM_MS last bar, fight on the drop), parts boss-1/2/d/3 (own music for the dash part) with one-bar stings; a retried fight restarts the intro. Build script outside repo.
- V168: boss no longer jumps sideways when phase 1 or 3 starts or on rage (sway keeps its own phase); dash and final parts are the plain song (choir layers removed, to be added later).
