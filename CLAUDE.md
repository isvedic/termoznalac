# TermoZnalac — upute za rad na blogu

Blog o grijanju obiteljske kuće (toplinske pumpe, toplinski gubici, radijatori, spremnici, solar, ventilacija, pametna kuća). Autor piše iz vlastitih projekata; brojke su stvarne. Sav tekst je na **hrvatskom**.

## Objava — najvažnije pravilo

- **Nikad ne objavljuj na Netlify sam.** Svaka objava troši ograničene mjesečne kredite.
- Na Netlify se objavljuje **jednom tjedno, srijedom**, i to samo nakon autorove potvrde (zakazani podsjetnik to radi).
- Grana `objavljeno` pokazuje zadnji objavljeni commit — ne diraj je osim pri toj objavi.
- Netlify **nije** spojen na GitHub (namjerno, zbog kredita). Push na `main` ništa ne objavljuje.
- Prije svakog commita: `npm run build` mora proći bez greške.

## Struktura

| Što | Gdje |
|---|---|
| Postovi | `src/content/posts/<slug>.md` ili `.mdx` (`.mdx` kad post ugrađuje kalkulator) |
| Shema frontmattera | `src/content.config.ts` |
| Interaktivni kalkulatori i simulatori | `public/interaktivno/<ime>.html` — samostalne HTML datoteke |
| Ugradnja u post | komponenta `src/components/Interaktivno.astro` |
| Ikone postova (na stranici i na slikama za dijeljenje) | `src/og-icons.ts`, prikaz: `src/components/PostIcon.astro` |
| Slike za dijeljenje (1200×630) | generiraju se pri buildu: `src/pages/og/[slug].png.ts` |
| SEO (JSON-LD, og, robots, sitemap) | `src/components/BaseHead.astro`, `src/pages/robots.txt.ts` |
| Adresa stranice | `astro.config.mjs` (`SITE_URL`); https://termoznalac.com |

## Post — frontmatter

```yaml
---
title: Kratak naslov (autor ga često skrati — ne dodaji podnaslove u naslov)
description: Jedna do dvije rečenice; ide u Google i na Facebook karticu.
date: 2026-12-15
icon: termometar   # termometar | kuca | ciklus | radijator | deltat | zid | spremnik | masa | presjek | takt
tags: [toplinska pumpa, dimenzioniranje]
draft: true        # skica: ne ide na pravu stranicu dok autor ne odobri
---
```

- Ikonu biraj po temi; nova ikona se dodaje u `src/og-icons.ts` (viewBox 100×100, boje bloga, plavo = hladno dolje, crveno = toplo gore).
- Novi post je `draft: true` dok ga autor ne odobri; nakon odobrenja `draft: false`.
- Stari WordPress linkovi preusmjereni su u `netlify.toml`.

## Ugradnja kalkulatora

```mdx
import Interaktivno from '../../components/Interaktivno.astro';

<Interaktivno src="/interaktivno/ime.html" naslov="Naslov kalkulatora" visina={800} />
```

Kalkulator javlja svoju visinu stranici (`postMessage({ tzHeight })`), pa nema unutarnjeg scrollanja — novi kalkulatori trebaju isti isječak na dnu (vidi postojeće u `public/interaktivno/`).
Prije spremanja na GitHub autor kalkulator obično pregleda kao privatni artifact.

## Stil pisanja

- Autorov glas, prvo lice, praktično i iskreno; objašnjenja za laike, bez nepotrebnog žargona.
- Brojke iz stvarnih mjerenja ili simulacija, s jasnim ograničenjima (npr. "nije CFD", "služi za usporedbu, ne za projektiranje").
- Na kraju kratak zaključak ili pravilo koje čitatelj može primijeniti.
- Ne objavljuj detalje autorove kuće (3D model, točne dimenzije, lokaciju) bez njegove izričite dozvole.

## Commitovi

- Poruke na hrvatskom, prvi red kratko što je napravljeno, zatim popis promjena.
- Push na `main` (`git -c push.negotiate=true push`).

## Ideje i stanje postova

U GitHub Issues ovog repozitorija, s oznakama `ideja`, `pišem`, `skica`, `objavljeno`.
