# 🏴󠁧󠁢󠁳󠁣󠁴󠁿 Stenskotte

En körkortsteori-app för svenska B-körkortet, med höglandsmod, humor och en liten skotte i kilt.

- **Angus** är den lilla medhjälparen som peppar efter varje svar.
- **Morag**, den kloka kvinnan vid stenkretsen, ställer frågorna.
- **Laird Lachlan, Kung av Körbanan** dyker upp när det går riktigt bra (3, 5 och 10 rätt i rad) och på resultatskärmen.
- Var femte fråga i träningsläget är en **Skottlandsbonus**. Den räknas inte, den är bara för skojs skull.

## Lägen
| Läge | Vad det är |
|---|---|
| Dagens runda | 10 frågor plus skotska bonusfrågor. Frågor du har svårt för kommer oftare (repetition i stil med Leitner). |
| Mina kluriga frågor | Bara frågor du har svarat fel på och inte rättat än. |
| Miniprov | 20 frågor på 15 min. Du behöver 16 rätt. Svaren visas först i slutet. |
| Provsimulering | 65 frågor på 50 min. Du behöver 52 rätt, precis som på Trafikverkets prov. |
| Öva på ett område | Trafikregler, vägmärken, risk, människan, fordon och miljö, lagar. |

Framsteg, XP, rang, märken och provhistorik sparas i webbläsarens **localStorage**. Det sparas alltså per enhet och webbläsare.

## Om frågorna
Appen har **252 svenska frågor** i sex områden, varav 50 om vägmärken med 42 ritade svenska märken. Dessutom finns **35 Skottlandsfrågor**. 41 frågor har ett skämtalternativ med Outlander-tema som bara visas i träningslägena, aldrig i provsimuleringen.

Trafikverkets riktiga provfrågor är hemliga. Frågorna här är därför egenskrivna utifrån svenska regler som gäller 2026 (bashastigheter, högerregeln, 0,2 promille, vinterdäck med mera). Alla svenska frågor gäller **högertrafik**. Allt som handlar om vänstertrafik och mph finns bara bland Skottlandsfrågorna och är tydligt märkt.
Komplettera gärna med körskolans material. Lägg till fler frågor i `questions.js` eller `questions-extra.js`: rätt svar står alltid **först**, och appen blandar svaren. Fältet `fun` är ett valfritt skämtalternativ.

## Grafik
- **Landskapsfoton från Skottland** i `images/` kommer från Wikimedia Commons och har licenserna CC BY, CC BY-SA eller CC0. Fotograf och licens för varje bild finns i `photos.js` och visas i appen under *Mina framsteg → Bildkällor*. Alla foton får samma färgfilter i CSS så att de ser enhetliga ut.
- **Karaktärerna och vägmärkena** är egenritad SVG. Inga bilder från tv-serien används, och karaktärerna är egna, eftersom sidan är publik.

## Lägg upp på GitHub Pages
```bash
git init && git add . && git commit -m "Stenskotte"
git branch -M main
git remote add origin https://github.com/<ditt-namn>/stenskotte.git
git push -u origin main
```
Gå sedan till **Settings → Pages → Source: Deploy from a branch → main / (root)**. Efter en minut finns appen på `https://<ditt-namn>.github.io/stenskotte/`.

På telefonen: öppna länken och välj **Dela → Lägg till på hemskärmen**. Då fungerar Stenskotte som en app, även offline.

## Köra lokalt
```bash
python3 -m http.server 8000
```
Öppna sedan http://localhost:8000.
