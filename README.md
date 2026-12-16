# Rapsòdia · Veus Literàries

Nova web editorial en **React + Vite + TypeScript + Tailwind CSS + Framer Motion** per a l'associació cultural **Rapsòdia Veus Literàries** d'Olot (La Garrotxa), preservant íntegres les **65 pàgines** de `rapsodiaveusliteraries.webnode.es`.

## Característiques principals
- **Estètica editorial de paper i tinta**: paleta plana sense degradats (`#F4EFE6`, `#161412`, `#8C2D1F`), tipografia literària (`Instrument Serif`, `Newsreader`, `DM Sans`, `IBM Plex Mono`) i textura subtil de paper.
- **Totes les 65 pàgines originals migrades**: Inici, Què fem (Temporades 2013—2027), tots els recitals i autors, les 10 edicions del Concurs de Poesia Eròtica d'Olot (I—X), Arxiu Històric (2004—), Calendari interactiu d'Els Catòlics i Qui som.
- **Efectes editorials subtils**: revelats tipogràfics, barra de progrés de lectura, previsualització de cartells en passar el ratolí, transicions suaus entre pàgines, visor Lightbox per a totes les fotogaleries i cercador instantani (`⌘K`).
- **Suport multimèdia complet**: 114 imatges, vídeos HTML5, reproduccions incrustades de YouTube i Vimeo i visor integrat de PDF per a les bases del Xè Concurs.

## Desenvolupament local

```bash
npm install
npm run dev
```

## Publicació a GitHub Pages

El repositori inclou `.github/workflows/deploy.yml`, que compila i desplega automàticament a GitHub Pages en cada `push` a `main`.
- Si el repositori s'anomena `rapsodiaveusliteraries.github.io` (dins d'un compte o organització `rapsodiaveusliteraries`), fa servir `base: '/'` automàticament.
- En qualsevol altre repositori (com `isaacguisset/rapsodiaveusliteraries`), ajusta automàticament `VITE_BASE_PATH`.
