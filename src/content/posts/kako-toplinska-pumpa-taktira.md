---
title: Kako toplinska pumpa taktira
description: Kad pumpa ne može proizvesti manje topline, mora se paliti i gasiti. Kako Vaillant energetskim integralom računa kada, na stvarnom ciklusu s moje pumpe.
date: 2026-12-24
icon: takt
tags: [toplinska pumpa, regulacija, taktiranje]
draft: true
---

Zašto toplinska pumpa taktira, uglavnom se zna: ne može proizvesti manje topline od svog minimuma. Kad kuća traži manje od toga, pumpa se mora gasiti i ponovno paliti. Zanimljivije je **kako** to radi, odnosno kako odluči da je baš sad vrijeme za paljenje ili gašenje.

Vaillant za to koristi **energetski integral**. U izborniku se vidi kao broj s čudnom jedinicom **°min**, stupanj-minuta. Najlakše ga je zamisliti kao račun dugovanja topline. Dok je voda hladnija od zadane, dug raste. Kad je toplija, dug se vraća. Pumpa se pali kad dug postane dovoljno velik, a gasi kad je vraćen.

## Kako se računa energetski integral

Regulator prvo iz vanjske temperature i krivulje grijanja odredi **zadani polaz**, odnosno koliko topla voda treba ići prema radijatorima. Zatim svake minute uzme razliku stvarnog i zadanog polaza i pribroji je integralu.

Primjer sa zadanim polazom od 40 °C:

| Što se događa | Stvarni polaz | Promjena integrala | Rezultat |
|---|---|---|---|
| Pumpa stoji, voda se hladi | 38 °C | −2 svake minute | nakon 10 minuta −20 °min |
| I dalje stoji | 38 °C | −2 svake minute | nakon 30 minuta **−60 °min, pumpa se pali** |
| Pumpa grije | 43 °C | +3 svake minute | nakon 20 minuta **0 °min, pumpa se gasi** |

Granica od −60 °min je tvornička postavka. U [Vaillantovim uputama](https://professional.vaillant.co.uk/downloads/aproducts/renewables-1/arotherm-split-1/arotherm-split-manual-hydraulic-unit-1456697.pdf) piše isto: pumpa kreće kad manjak dođe do zadane granice, a staje kad se integral vrati na nulu.

Važne su i razlika i vrijeme. Do −60 se može doći za sat vremena s jednim stupnjem manjka ili za deset minuta sa šest stupnjeva. Mali pad pumpa zato dugo tolerira, a na veliki reagira brzo.

## Jedan takt u stvarnosti

Ovo je jedan ciklus moje aroTHERM plus pumpe, snimljen 20. prosinca 2026. poslijepodne, uz oko 13,5 °C vani:

![Graf jednog ciklusa: gore stvarni i zadani polaz, dolje energetski integral koji pada od 0 do −68 i vraća se na 0](/slike/energetski-integral-ciklus.svg)

- **16:01** Integral je na nuli i kompresor se gasi. Voda je 34,8 °C, a zadano je 33 °C.
- **16:08** Voda je na 32 °C, jedan stupanj ispod zadanog. Obični termostat s pragom od jednog stupnja već bi palio. Integral je tek na −4.
- **16:32** Integral je prešao −60 i kompresor kreće. Voda se dotad ohladila na oko 29 °C.
- **16:39** Integral je na najnižoj točki, −68. Pumpa već grije, ali dug raste sve dok voda ne prijeđe zadanu temperaturu.
- **17:38** Dug je vraćen, integral je na nuli i kompresor se gasi.

Pumpa je stajala pola sata i zatim radila sat i šest minuta. S termostatom od jednog stupnja pauza bi trajala oko šest minuta.

Provjerio sam i račun. Kad iz snimljenih temperatura sam zbrojim razlike, za fazu hlađenja dobijem −62, a pumpa je pokazala −61.

## Zašto ne običan termostat

Svako paljenje opterećuje kompresor, a u prvim minutama pumpa radi jače i s manjom učinkovitošću. Zato je bolje imati manje dugih taktova nego puno kratkih. Integral to postiže tako da kratki pad temperature ne znači ništa, a pali se tek kad se skupi stvarni manjak.

Cijena toga je da temperatura vode malo šeta oko zadane. U mom primjeru između 29 i 35 °C. U sobi se to ne osjeti jer radijatori i zidovi ublaže razliku.

## Što integral ne radi

**Ne određuje snagu.** On odlučuje samo o paljenju i gašenju. Koliko će jako raditi dok je upaljena, pumpa prilagođava brzinom kompresora. Kad može raditi točno onoliko koliko kuća troši, voda stoji na zadanoj temperaturi, integral miruje i nema razloga za gašenje. Kad je par dana kasnije zahladilo na nekoliko stupnjeva iznad nule, moja je radila dva dana bez ijednog novog paljenja.

**Ne ukida taktiranje.** U mom primjeru kompresor je veći dio vremena radio na najnižoj brzini, a voda je svejedno bila toplija od zadane. Manje od toga pumpa ne može, pa se prije ili kasnije mora ugasiti. Integral samo produži takt.

**Nije jedini uvjet.** Vaillant uz njega ima i **histerezu kompresora**. Ako polaz previše pobjegne iznad zadanog, pumpa se gasi i prije nego što integral dođe do nule.

## Treba li mijenjati −60?

Granica dalje od nule, na primjer −90, znači rjeđe paljenje i dulje cikluse, ali i veće šetanje temperature. Granica bliže nuli radi suprotno.

> **Pravilo:** prvo pogledajte koliko puta dnevno pumpa pali. Ako je to puno i kad je hladno, uzrok potražite u krivulji grijanja, protoku i zatvorenim radijatorima, a granica integrala neka bude zadnje što se mijenja.

## Gdje se nalazi na Vaillantu

Trenutna vrijednost integrala vidi se na upravljačkom modulu toplinske pumpe u kući, ne na sobnom regulatoru. U nekim hrvatskim izbornicima piše „energetska učinkovitost kompresora”, a prepoznat ćete ga po jedinici °min. Granica paljenja nalazi se u **razini za servisere**, pa promjenu prepustite serviseru.

Ja integral pratim i u Home Assistantu, preko eBUS adaptera. Tako je nastao i graf u ovom postu.

## Za kraj

Brojke su s jedne pumpe i jednog dana. Kod vas će trajanje ciklusa ovisiti o količini vode u sustavu, radijatorima i snazi pumpe, ali princip je isti.
