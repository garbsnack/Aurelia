# Amelyne – sessionsstart

Hämta aktuell main från garbsnack/Aurelia. Kontrollera git status och jämför med senast verifierad spelversion. Bevara lokala ändringar. Utveckla i development.html. Ändra ALDRIG index.html eller v6-reconstructed.html. Bevara ?qa=1 och ?admin=1. Spel https://garbsnack.github.io/Aurelia/development.html

Arbeta självständigt på svenska. K, OK eller punkt betyder fortsätt. Spara tokens med riktade sökningar, korta loggar och korta svar. Testa, korrigera, testa igen och spara verifierade förbättringar på GitHub. Uppdatera denna fil efter varje spelversion med commit, faktiska resultat och nästa steg. Behåll tidigare säkerhetskopior.

## Senast verifierat

V63 940d705ef4a95064728e78d64362a740f05e9cf7. Återställningsgrenar backup/amelyne-v63, backup/amelyne-v62 och backup/amelyne-v56. Hämta separat kopia med git show 940d705:development.html > Amelyne-V63.html.

Node.js och Playwright i Chromium. Se tests/README.md. Kör från projektroten. Använd isolerade tester utan riktiga rekord.

    node tests/check.cjs
    node tests/replay.cjs
    node tests/replay.cjs tests/collector.txt

V63 klarade båda rutterna genom 24 banor med överförda liv och fyra liv kvar. Full fart till boss 307,36 s, seger 332,90 s. Samlarrutt med portalåterbesök och 10 ägg 783,68 s. 414 shards varav 37 djupa, 309 monster, 8 hjärtan, 6 checkpoints. Båda testlägena fungerade.

Bevara V51-shardljudet, gemensam färg på aktiva fartpluppar, tredje pluppen enbart via stomp före uppgradering, hoppbuffring och hopp efter dash. Inga äggledtrådar eller automatisk respawn. Portalbesök återställer monster. Båda runomgångarna vid 28 och 14 HP kräver tre dashträffar var. Ingen skada genom skölden.

## Nästa steg

Lyssna på ljudmixen och kontrollera mobilstyrning samt äggkontakt manuellt. Riktiga annonser är oprövade. Extra skottfördröjning för eldmonster bröt båda rutterna på bana 10 och togs bort. Kontrollera bildtider vid ändringar. Lokala banrekord och separat ägg-PB har lägre prioritet.
