# Amelyne – sessionsstart

Hämta aktuell main från garbsnack/Aurelia. Kontrollera git status och jämför med senast verifierad spelversion. Bevara lokala ändringar. Utveckla i development.html. Ändra ALDRIG index.html eller v6-reconstructed.html. Bevara ?qa=1 och ?admin=1. Spel https://garbsnack.github.io/Aurelia/development.html

Arbeta självständigt på svenska. K, OK eller punkt betyder fortsätt. Spara tokens med riktade sökningar, korta loggar och korta svar. Testa, korrigera, testa igen och spara verifierade förbättringar på GitHub. Uppdatera denna fil efter varje spelversion med commit, faktiska resultat och nästa steg. Behåll tidigare säkerhetskopior.

## Senast verifierat

V64 ecb70c7226118a8167ffc7a6c8aa45a985c878a1. Återställningsgrenar backup/amelyne-v64, backup/amelyne-v63, backup/amelyne-v62 och backup/amelyne-v56. Hämta separat kopia med git show ecb70c7:development.html > Amelyne-V64.html.

Node.js och Playwright i Chromium. Se tests/README.md. Kör från projektroten. Använd isolerade tester utan riktiga rekord.

    node tests/check.cjs
    node tests/replay.cjs
    node tests/replay.cjs tests/collector.txt

V64 klarade båda rutterna genom 24 banor med överförda liv och fyra liv kvar. Full fart till boss 307,36 s, seger 332,90 s. Samlarrutt med portalåterbesök och 10 ägg 783,77 s. 414 shards varav 37 djupa, 309 monster, 8 hjärtan, 6 checkpoints. Båda testlägena fungerade.

Bevara V51-shardljudet, gemensam färg på aktiva fartpluppar, tredje pluppen enbart via stomp före uppgradering, hoppbuffring och hopp efter dash. Inga äggledtrådar eller automatisk respawn. Portalbesök återställer monster. Båda runomgångarna vid 28 och 14 HP kräver tre dashträffar var. Ingen skada genom skölden.

## V64

Top List → Local Bests visar banrekord och separat segertid med 10 ägg. Spelsidorna står för annonser. Ingen simulerad annons i publikt spel. Testa värdens rewarded via mock. Justering av patruller på 21–23 gav mer plats för landning. Samlarrutten fick en extra vänstersekvens på bana 21. Behåll eldvarningen. Extra skottfördröjning bröt tidigare rutterna på bana 10.

    node tests/features.cjs
    node tests/combat.cjs
    node tests/audio.cjs development.html

Chromium med mobil emulering 844×390 klarade touch, avbrott och 10 ägg. Testade alla 309 monster, varav 177 stompbara och 132 faror. Ljud mätt via OfflineAudioContext i sju scenarier. Ingen subjektiv lyssning eller fysisk mobiltest. Se tests/README.md för detaljer.
