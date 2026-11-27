# Week 6 – Tailwind CSS, Modify/Delete, Likes

Tehtävänanto: https://mattpe.github.io/wsk/Week6/tailwind.html
Kaikki kolme labraa ovat samassa `tailwind`-branchissa. Pohjana Week 5:n upload (772ab56).

## Käynnistys

Projektin `myschool_react_app`-kansiossa:

```bash
npm install
npm run lint
npm run dev
```

Asenna tarvittaessa VS Code -laajennus Tailwind CSS IntelliSense. Jos `.env.local` puuttuu, kopioi `.env.example` siihen. Käytä koulun VPN:ää. npm install päivittää myös package-lock.jsonin, jota ei voitu päivittää offline-ympäristössä; commitoi päivitetty lockfile.

## Tarkista ennen palautusta

- Navigaatio, Home, Profile, kirjautuminen ja Upload näkyvät oikein myös pienellä näytöllä.
- Ilman kirjautumista Show näkyy, Modify/Delete eivät näy.
- Omistajalle näkyvät omien medioiden Modify/Delete, Adminille kaikkien.
- Muokkaa vain testiksi itse luomasi media, tarkista uusi otsikko ja kuvaus. Poista vain oma testimedia.
- Show avaa SingleView-komponentin, joka näyttää tykkäysmäärän myös kirjautumattomalle.
- Kirjautuneena Like kasvattaa määrää, Unlike vähentää, sivun uudelleenavaaminen näyttää API:n tallentaman tilan.

## Rajapinnan tarkistus

Media API:n dokumentaatio palautti 502, joten seuraavat polut ovat vahvistamattomia oletuksia:
- PUT/DELETE /media/:id
- GET /likes/count/:id
- GET /likes/bymedia/user/:id (Bearer-token)
- POST /likes (JSON media_id, Bearer-token)
- DELETE /likes/:like_id

Tykkäysten GET-polut voi muuttaa .env.local-tiedostossa VITE_LIKE_COUNT_PATH ja VITE_USER_LIKE_PATH. Muut polut ja vastauksen käsittely ovat src/hooks/apiHooks.js:ssä. Admin-tunnistus on MediaRow.jsx:ssä; tarkista käyttäjäobjektin kenttä (level_name/role/user_level). Käyttöliittymän oikeustarkistus ei korvaa palvelimen oikeustarkistusta. Älä palauta ennen oikealla API:lla tehtävää testausta.

## Julkaisu

Aseta VITE_BASE_PATH opettajan ohjeen mukaan julkaisupolkuun, jonka viimeinen kansio on tailwind. Paikallisesti käytä /.

```bash
npm run build
```

Julkaise dist opettajan ohjeella: https://mattpe.github.io/wsk/Week4/publish-react-app.html
