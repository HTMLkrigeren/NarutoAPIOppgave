# Naruto Character Search

Et lite JavaScript-prosjekt som lar brukeren søke etter Naruto-karakterer ved hjelp av Dattebayo API.  
Prosjektet henter informasjon om karakterer, som navn, fødselsdato, unike egenskaper og bilde, og viser resultatet direkte på nettsiden.

---

## Formålet med oppgaven

Målet med oppgaven er å lære hvordan man:
- Henter data fra et eksternt API ved hjelp av fetch().
- Behandler JSON-data i JavaScript.
- Dynamisk oppretter og viser HTML-elementer basert på søk.
- Bruker enkel DOM-manipulasjon for å vise resultater på en pen og oversiktlig måte.
- Knytter sammen HTML, CSS og JavaScript i et lite webprosjekt.

---

## Hvordan det fungerer

1. Brukeren skriver inn navnet på en karakter i søkefeltet.  
2. Når man trykker på søk, sender JavaScript en forespørsel til:
https://dattebayo-api.onrender.com/characters
3. Koden går gjennom listen av karakterer fra API-et og finner den som matcher brukerens søkeord.  
4. Hvis det finnes et treff, vises karakterens:
- Navn  
- Fødselsdato  
- Unike egenskaper (eller "No unique traits" hvis det ikke finnes)  
- Bilde  

---

## Eksempel på resultat

Når du søker etter Naruto Uzumaki, får du opp et kort med:
- Navnet "Naruto Uzumaki"  
- Fødselsdatoen hans  
- Unike egenskaper (hvis tilgjengelig)  
- Et bilde hentet fra API-et  

Kortene vises i et pent oppsett med mørkt tema, laget i CSS.

---

## Teknologier brukt

- HTML5 – struktur  
- CSS3 – styling og layout laged av ChatGPT 
- JavaScript - opperasjon