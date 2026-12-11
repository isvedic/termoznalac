---
title: Projektna vanjska temperatura
description: Što je standardna vanjska projektna temperatura i tri načina kako je odrediti za svoju lokaciju — iz propisa, s meteo.hr i iz vlastitog izračuna dvodnevnih prosjeka.
date: 2024-02-29T12:32:31+01:00
icon: termometar
tags: [projektna vanjska temperatura, dimenzioniranje]
---

Standardna vanjska projektna temperatura zraka jest najniža srednja dvodnevna temperatura zraka koja je dostignuta ili prekoračena 10 puta u 20 godina. To znači da se radi o najnižoj dvodnevnoj temperaturi zraka koja se javlja jednom u dvije godine. S obzirom na to da je analiziran 30-godišnji niz, kao standardna vanjska projektna temperatura određena je ona srednja dvodnevna temperatura koja se je pojavila 15 puta u trideset godina.

Naravno, kod postaja koje nisu imale puni 30-godišnji niz, standardna vanjska projektna temperatura određivala se prema duljini niza a za moj grad postoje podaci samo za zadnjih 15 godina i po izračunu bi ispala -12 koja se ponovila 2 puta u zadnjih 15 godina.

Postoji više metoda i kako se može odrediti a ovo su samo neke od njih koje su meni poslužile u određivanju:

## Metoda 1: propisi

Prvi način je da se ode na [narodne-novine.nn.hr/…/432856.pdf](https://narodne-novine.nn.hr/clanci/sluzbeni/dodatni/432856.pdf) ili [narodne-novine.nn.hr/…/377664.pdf](https://narodne-novine.nn.hr/clanci/sluzbeni/dodatni/377664.pdf) i pogledaju se podaci za navedenu lokaciju i za moj grad ispadne projektna vrijednost prema metodologiji iz HRN EN ISO 15927-5 je -11,5 °C a prema vrijednosti za projektiranje prema Tehničkom propisu -14,1 °C. Iako su ti podaci malo stariji i globalno zime su malo blaže njihove podatke bi uzeo kao najgori mogući scenario, npr. ovo su podaci za Ogulin:

![Projektne temperature za Ogulin iz Tehničkog propisa](https://termoznalac.wordpress.com/wp-content/uploads/2024/02/image-3.png)

## Metoda 2: meteo.hr

Ode se na [meteo.hr — praćenje klime, srednja temperatura](https://meteo.hr/klima.php?section=klima_pracenje&param=srednja_temperatura) i pogledate koja je bila najniža srednja dnevna za vaš grad u zadnjih 10 godina, npr. za Ogulin je:

![Najniže srednje dnevne temperature za Ogulin s meteo.hr](https://termoznalac.wordpress.com/wp-content/uploads/2024/02/image-4.png)

Evo te temperature od -14 koja je bila najniža zabilježena u zadnjih 10 godina, sve ostale godine prosjek nije išao niže od minus 10.

## Metoda 3: vlastiti izračun

Treća opcija je da dobijemo tablicu dnevnih temperatura i sami izračunamo projektnu vanjsku temperaturu. Ja sam kao izvor podataka našao [degreedays.net](https://www.degreedays.net/) gdje postoje povijesni podaci za Ogulin i za par eura mogu dobiti 15-godišnju povijest temperatura. Podaci su u CSV obliku te se kao takvi lako u Excelu pomoću formula dobije 2-dnevni prosjek temperature:

![Dvodnevni prosjeci temperature izračunati u Excelu](https://termoznalac.wordpress.com/wp-content/uploads/2024/03/image-2.png)

Tu se vidi problematična 2012. i 2017. gdje su prosječne dnevne išle do -12, zadnjih 5 godina je jako blago, nije išlo ispod -7. Pošto budućnost ne možemo predvidjeti možemo se barem pouzdati u prošlost, neki trend je da su zime blaže ali kratkotrajni ekstremi su i dalje prisutni.

Na primjer da sam ograničen sa sredstvima ili mogućnostima uzeo bi projektnu temperaturu za moj grad od -5 i u zadnjih 15 godina te dane kada je temperatura pala ispod projektnih -5 dogrijao bi kuću sa električnim grijaćim tijelima što bi ravno ispalo 5 dana u zadnjih 15 godina.

---

Na kraju posta o projektnoj vanjskoj temperaturi, važno je naglasiti da je **razumijevanje i pravilno određivanje standardne vanjske projektne temperature ključno za dobar projekt sustava grijanja**. Ova temperatura, koja predstavlja najnižu srednju dvodnevnu temperaturu koja se javlja otprilike jednom u dvije godine, direktno utječe na proračun toplinskih gubitaka objekta i stoga na **pravilan odabir i dimenzioniranje opreme za grijanje**. Budući da su toplinski gubici objekta izuzetno bitna karakteristika, a da se često nepravilno procjenjuju, posebnu pažnju treba posvetiti provjeri točnosti izračuna projektne vanjske temperature kako bi se osiguralo efikasno i pouzdano grijanje objekta u najhladnijim danima.
