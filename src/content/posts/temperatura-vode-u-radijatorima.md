---
title: Potrebna temperatura vode u radijatorima
description: Mogu li postojeći aluminijski radijatori predati 5 kW pri polaznoj temperaturi koju daje toplinska pumpa? Izračun iz tablice proizvođača.
date: 2024-02-06T19:47:09+01:00
tags: [radijatori, toplinska pumpa, dimenzioniranje]
---

Kako sam pisao u prošlim postovima i napravio izračun o tome koliko nam energije treba za grijanje te koji su toplinski gubici objekta kako bi mogli odabrati jačinu toplinske pumpe, jedna od bitnih stvari je provjeriti da li nam postojeći sustav grijanja može osloboditi tu količinu energije u prostor.

Kada se radi o sustavima na fosilna goriva ili drvnu masu gdje su polazne temperature puno veće te razlika u polaznoj i povratnoj temperaturi prema grijaćim elementima, kod toplinskih pumpi su ti parametri puno manji i dolazimo do graničnih vrijednosti, tj. mogućnosti da sustav ne može osloboditi potrebnu količinu energije.

U mom slučaju radi se o aluminijskim radijatorima marke Lipovica koji su kao i u mnogim kućama predimenzionirani jer se nisu radili izračuni gubitaka ni potrebe energije nego se vodilo motom „više je bolje".

Znači treba izračunati za postojeći sustav grijanja koja nam temperatura treba u radijatorima da bi oni oslobodili 5 kW energije u prostor.

Od podataka imamo:

- Broj: 135 članaka
- Tip: Lipovica Solar 600
- Delta T: 5
- Potrebna ukupna snaga: 5000 W

Za to nam treba tablica proizvođača da nađemo koliku energiju radijator oslobađa pri danoj temperaturi:

![Tablica toplinskog učina radijatora Lipovica Solar](https://termoznalac.wordpress.com/wp-content/uploads/2024/02/lipovica.png)

Ako uzmem da imam trenutno 135 članaka Solar 600/80, i za delta T 5, znači polaz 40, povrat 35, sobna 22 °C je 29 W po članku, kada se pomnoži 135 × 29 ispada 3915 W što nije dovoljno.

Sljedeća je 45/40/22 i kad pomnožimo 41 W sa 135 ispada 5535 W što je dovoljno te nam to postavlja maksimalnu temperaturu za toplinsku pumpu od 45 °C. Ovo je slučaj kada je sustav izbalansiran i raspored članaka po sobama je dobar, inače će trebati dodavati.

Druga opcija, pošto su Lipovica radijatori, dodati po par članaka na svaki radijator pa da je polaz od 40 dovoljan i u nekoj gruboj računici ispada ukupno da treba dodati 38 članaka na sustav da bi pri polaznoj temperaturi od 40 °C oslobodili u prostor 5 kW.

U mom slučaju mogu birati visokotemperaturnu ili niskotemperaturnu toplinsku pumpu za grijanje ali ako uzmem u obzir da bi htio i pripremu sanitarne vode ipak niskotemperaturna treba pomoćne grijače i manje je učinkovita. Smatram da će se tu razliku u cijeni skuplje visokotemperaturne kroz vrijeme eksploatacije toplinske pumpe izjednačiti u mom slučaju. Da imam solarne kolektore za toplu vodu računica bi bila drugačija.
