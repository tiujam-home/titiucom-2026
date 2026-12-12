import type { Tr } from '../i18n';

// Work samples shown on the one-pager. Each one has its own page: see the routes in src/i18n.
export interface Case {
  slug: string;
  title: string;
  tags: string[];
  intro: string[];
  note?: string;
}

export const getCases = (tr: Tr): Case[] => [
  {
    slug: 'pelinappula',
    title: 'Pelinappula',
    tags: [tr('Oma tuote', 'Own product'), tr('Palvelumuotoilu', 'Service design'), tr('Pelisuunnittelu', 'Game design'), tr('Käyttöliittymäsuunnittelu', 'UI design'), tr('Brändi', 'Branding'), 'Astro', tr('Äänisuunnittelu', 'Voice recording'), tr('Tekoälyavusteinen kehitys', 'AI-assisted development'), 'Claude Code', tr('Käyttäjätestaus', 'User testing')],
    intro: [
      tr('Pelinappula on oma pieni oppimispelien sivustoni 2–8-vuotiaille suomalaislapsille. Siinä on nyt neljä ensimmäistä peliä samassa kuvakirjamaailmassa, ja lisää on tulossa paljon: Aakkoskuplassa opitaan kirjaimia ja äänteitä, Tavujunassa yhdistetään tavuja sanoiksi, Satukylässä luetaan ensimmäisiä lauseita ja Marjasiilissä nälkäinen siili opettaa laskemaan. Suunnittelin pelit, brändin ja sivuston, ja sivusto on julkaistu. Pelit ovat ilmaisia testivaiheen ajan, eikä niissä ole mainoksia eikä tietojen keräämistä. Minä tein päätökset ja äänitin puheet, ja Claude Code teki raskaan työn.', 'Pelinappula is my own small learning-game site for Finnish children aged 2–8. It now has its first four games in one picture-book world, with many more on the way: Aakkoskupla teaches letters and sounds, Tavujuna blends syllables into words, Satukylä is for reading first sentences, and in Marjasiili a hungry hedgehog teaches counting. I designed the games, the brand and the website, and the site is live. The games are free during the test phase, with no ads and no data collection. I made the decisions and recorded the voice, and Claude Code did the heavy lifting.'),
    ],
  },
  {
    slug: 'kansan-budjetti',
    title: tr('Kansan budjetti', 'The People’s Budget'),
    tags: [tr('Oma konsepti', 'Own concept'), tr('Palvelumuotoilu', 'Service design'), tr('Käyttöliittymäsuunnittelu', 'UI design'), tr('Tekoälyavusteinen kehitys', 'AI-assisted development'), 'Claude Code', tr('Saavutettavuus', 'Accessibility')],
    intro: [
      tr('Äänestämme neljän vuoden välein ja toivomme parasta. Entä jos jokainen veronmaksaja saisi kerran vuodessa sanoa, mihin hänen verorahansa pitäisi mennä? Kansan budjetti (alun perin Suora veroäänestys) on oma konseptini alusta loppuun: idea, palvelumalli, käyttöliittymä ja klikattava demo. Tein kaikki suunnittelupäätökset itse ja käytin Claudea avustajana koko matkan ajan.', 'We vote every four years and hope for the best. What if every taxpayer could say, once a year, where their tax money should go? The People’s Budget (Kansan budjetti, originally Suora veroäänestys, “direct tax vote”) is my own concept from start to finish: the idea, the service model, the user interface and a clickable demo. I made all the design decisions myself and used Claude as an assistant the whole way.'),
    ],
  },
  {
    slug: 'e21',
    title: tr('e21:n työnäytteet', 'e21 case studies'),
    tags: [tr('Palvelumuotoilu', 'Service design'), 'Bootstrap 5.3', tr('Dokumentointi', 'Documentation'), tr('Projektinhallinta', 'Project management'), tr('Tiedonhallinta', 'Information management'), tr('CX-muotoilu', 'CX design')],
    intro: [
      tr('Työskentelin yhteensä 12 vuotta digitaalisena palvelumuotoilijana e21:llä. Päivittäinen työni keskittyi pääasiassa käyttöliittymien ja taittojen suunnitteluun suomalaisten rakennusalan ja teknisen kaupan yritysten verkkosivuille ja tuotekatalogeihin. Tämä on yksityinen portfolioni noilta vuosilta.', 'I worked as a Digital Service Designer at e21 for a total of 12 years. My day-to-day work revolved mainly around designing user interfaces and layouts for the websites and product catalogues of Finnish construction and technical sales companies. This is my private portfolio from those years.'),
    ],
  },
  {
    slug: 'ystavyyden-majatalo',
    title: tr('Ystävyyden Majatalo', 'The Friendship Inn'),
    tags: [tr('CX-muotoilu', 'CX design'), 'Wordpress', tr('Hakukoneoptimointi', 'SEO'), tr('Palvelumuotoilu', 'Service design'), tr('Dokumentointi', 'Documentation'), tr('Projektinhallinta', 'Project management'), tr('Tiedonhallinta', 'Information management'), tr('Sähkötyökalut', 'Power tools')],
    intro: [
      tr('Vuosina 2013–2017 vaihdoin pikselit analogisempaan ympäristöön, kun toimin majatalon toiminnanjohtajana ja toimitusjohtajana. Verkkosivu-uudistuksena alkanut projekti kasvoi lähes viisivuotiseksi sydämen asiaksi: palvelumuotoilua, muutosjohtamista ja operatiivista johtamista 1 600 m²:n voittoa tavoittelemattomassa majatalossa, joka oli ollut lähellä konkurssia.', 'Between 2013 and 2017 I traded pixels for a more analogue setting as the general manager and CEO of an inn. What started as a website renewal grew into a nearly five-year labor of love of service design, change management and operational management for a 1,600 m² non-profit inn that had been close to bankruptcy.'),
      tr('Tulokset: 20 000 euron verovelka maksettiin pois kahdessa vuodessa, vuositulot kasvoivat 20 000 eurolla 120 000 euroon ja talous saatiin nollatulokseen, vuodepaikat lisääntyivät 31 %, kurssit ja tapahtumat 45 % ja verkkosivujen kävijät 30 %. Uutiskirjeen avausprosentti nousi 60 %:iin.', 'The results: the €20,000 tax debt was paid off within two years, annual income grew by €20,000 to €120,000 and the finances broke even, beds increased by 31%, courses and events by 45%, and web visitors by 30%. Newsletter open rates reached 60%.'),
      tr('Kyse oli koko liiketoiminnan remontista aamiaisen laittamisesta ja saunan lämmittämisestä budjetin tasapainottamiseen ja järjestyssääntöjen kirjoittamiseen. Mutta ei mennä asioiden edelle. Mikä tämä paikka oli ja on?', 'It was a total business overhaul, from making breakfast and heating the sauna to rebalancing the budget and writing the House Rules. But let’s not get ahead of ourselves. What was and is this place?'),
    ],
  },
  {
    slug: 'logot',
    title: tr('Logoja vuosien varrelta', 'Logos over the years'),
    tags: [tr('Logosuunnittelu ;)', 'Logo design ;)')],
    intro: [
      tr('En näe logosuunnittelua itsetarkoituksena vaan yhtenä palvelumuotoilun työkaluista. Logosi ei ole brändisi. Brändisi on kokemus, jonka asiakkaasi saavat ja josta he kertovat ystävilleen. Logo saa merkityksensä sen laadusta, mitä se symboloi, eikä toisin päin.', 'I see logo design not as an end in itself, but as a tool in your service design toolkit. Your logo is not your brand. Your brand is the experience your customers have and tell their friends about. A logo derives meaning from the quality of the thing it symbolizes, not the other way around.'),
      tr('Arvostan silti teknisiä ja visuaalisia haasteita, jotka liittyvät hyvän logon suunnitteluun: logon, joka kestää aikaa ja kuvastaa taustalla olevan yrityksen henkeä.', 'I still appreciate the technical and design challenges involved in designing a good logo: one that stands the test of time and represents the spirit of the company behind it.'),
      tr('Tässä muutamia näytteitä siltä saralta.', 'Here are some of my efforts on that front.'),
    ],
  },
];
