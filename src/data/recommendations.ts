import type { Tr } from '../i18n';

// Recommendations from titiu.com. Photos live in /public/img.
// Each card has a front and a `back`: a second recommendation that is revealed when the card
// flips on the home page.
export interface Person {
  name: string;
  role: string;
  then?: string;
  photo: string;
  quote: string[];
}
export interface Recommendation extends Person {
  back: Person;
}

export const getRecommendations = (tr: Tr): Recommendation[] => [
  {
    name: 'Kasperi Klaavo',
    role: 'CTO @ e21',
    photo: '/img/e21/kasperi.webp',
    quote: [
      tr('Titiun rooli oli paljon nimikettään laajempi. Hän on erittäin osaava suunnittelija, jolla on vahvat UI- ja UX-taidot ja vankka front-end-kehityksen ymmärrys, mikä teki hänestä erinomaisen työparin kehittäjille. Omien projektiensa lisäksi hän teki paljon työtä sen eteen, miten toimimme yrityksenä. Hän auttoi uudistamaan sisäisiä prosessejamme ja teki jokaisen tiimin arjesta sujuvampaa.', 'Titiu’s role went well beyond her title. She is a highly capable designer with strong skills in UI and UX design and a solid understanding of front-end development, which made her an excellent partner for developers. Beyond her own projects, she did a lot of work to improve how we operate as a company. She helped reshape our internal processes and made daily work smoother for every team.'),
      tr('Häntä arvostettiin yhtä lailla asiakasprojekteissa, joissa hänen positiivinen asenteensa ja harkitseva otteensa rakensivat luottamusta ja pitivät asiat liikkeessä. Titiu osoitti todellista johtajuutta tarvitsematta tehdä siitä numeroa. Ihmiset yksinkertaisesti halusivat työskennellä hänen kanssaan.', 'She was equally valued in customer projects, where her positive attitude and thoughtful approach built trust and kept things moving. Titiu showed real leadership without needing to make a show of it. People simply wanted to work with her.'),
    ],
    back: {
      name: 'Carita Reijonen',
      role: tr('Yrittäjä @ Carita Reijonen tmi', 'Entrepreneur @ Carita Reijonen tmi'),
      photo: '/img/carita.jpg',
      quote: [
        tr('Titiu tunnistaa asiakkaidensa tarpeet välittömästi, mikä kertoo sekä ammattitaidosta että ihmissuhdetaidoista. Hänellä on ideoita paitsi omalta osaamisalueeltaan myös koko yrityskuvan rakentamiseen. Titiun työstä huokuu raikkaus, selkeys ja inspiraatio. Hänen kanssaan on helppo tulla toimeen, sillä hän antaa työlleen koko persoonansa ja viestii asiakkaidensa kanssa avoimesti, lämpimästi ja luotettavasti.', 'Titiu has a way of recognizing her clients’ needs instantly, which shows both professional competence and interpersonal skill. She has ideas not only in her area of expertise, but also for shaping the company image as a whole. Titiu’s work radiates freshness, clarity, and inspiration. It is easy to get along with her, as she puts her entire person into her work and communicates with her clients in an open, warm and reliable fashion.'),
      ],
    },
  },
  {
    name: 'Tiina Saukko',
    role: tr('Toimitusjohtaja @ Infine', 'Managing Director @ Infine'),
    then: tr('Mentori @ Ystävyyden Majatalo', 'Mentor @ The Friendship Inn'),
    photo: '/img/tiina.jpg',
    quote: [
      tr('Titiussa yhdistyvät harvinaisella tavalla viisaus ja käytännön taidot, ja hän tavoittelee päämääriään sinnikkäästi. Luova ajattelu tulee aina mukaan kuvioihin, kun hän on paikalla, ja silti hänellä on lahja saada ihmiset seuraamaan häntä ja auttamaan tavoitteiden saavuttamisessa.', 'Titiu has a rare combination of wisdom and practical skills, and she is persistent to reach her goals. Creative thinking enters the picture uniformly when she is present, and yet, she has the gift to get people to follow her and help her achieve the goals.'),
    ],
    back: {
      name: 'Marko Rautakoura',
      role: tr('Toimitusjohtaja @ e21', 'CEO @ e21'),
      photo: '/img/e21/marko.webp',
      quote: [
        tr('Titiu on monipuolinen UI/UX-suunnittelija. Hän osaa yhdistää käyttäjien tarpeet, liiketoiminnan tavoitteet ja tekniset reunaehdot toimiviksi ratkaisuiksi, ja hän on osoittanut poikkeuksellista oma-aloitteisuutta sekä asiakas- että yrityksen kehitystyössä.', 'Titiu is a versatile UI/UX designer. She knows how to combine user needs, business goals and technical constraints into solutions that work, and she has shown exceptional initiative in both customer projects and the development of the company.'),
      ],
    },
  },
  {
    name: 'Jan Wikholm',
    role: tr('Tietoturva-asiantuntija', 'Information Security Specialist'),
    then: 'CTO @ e21',
    photo: '/img/jan.jpg',
    quote: [
      tr('Olisin pahasti väärässä, jos ensimmäiset Titiua kuvaavat adjektiivini eivät olisi ystävällinen ja innostunut. Yritysmaailmassa, jossa asiakkaat tulivat pääosin betoni- ja rakennusalalta, hän onnistui tekemään suunnitelmistaan moderneja ja ripauksen säihkyviä mutta silti tyylikkäitä ja kunkin asiakkaan ilmeelle uskollisia. Hyvin teknistenkin sovellusten kohdalla hän ymmärsi nopeasti, miten käyttöliittymä kannattaisi rakentaa parhaan mahdollisen käyttökokemuksen saavuttamiseksi.', 'I would be gravely amiss if my first adjectives describing Titiu were not: friendly and enthusiastic. In a corporate world of mainly concrete and construction sector clients, she managed to make her designs modern with a bit of a sparkle whilst staying classy and true to each client’s look. Even when faced with deeply technical applications she managed to quickly get an understanding and a feeling of how the interface could be built with the best possible user experience.'),
    ],
    back: {
      name: 'Eetu Vierula',
      role: tr('Full stack -kehittäjä @ e21', 'Full Stack Developer @ e21'),
      photo: '/img/e21/eetu.webp',
      quote: [
        tr('…Erinomaisen suunnittelijansilmänsä lisäksi hän on taitava ymmärtämään asiakkaiden tarpeet ja mukauttamaan suunnitelmansa niiden mukaan. Teknisellä puolella hän ymmärtää vahvasti design-järjestelmien periaatteet ja rakenteen ja osaa hyödyntää niitä parhaalla tavalla. Hän ei myöskään pelkää ottaa moderneja tekoälytyökaluja osaksi työtapojaan…', '…On top of her excellent eye for design, she excels at understanding customer needs and adapting her designs accordingly. On the technical side she has a strong understanding of the principles and structure behind design systems and knows how to make the most of them. She also isn’t afraid to incorporate modern AI tools into her workflow…'),
      ],
    },
  },
  {
    name: 'Theo Martin',
    role: tr('Digitaalinen palvelumuotoilija @ e21', 'Digital Service Designer @ e21'),
    photo: '/img/e21/theo.webp',
    quote: [
      tr('…Hänellä on todella hyvä silmä yksityiskohdille ja muotoilulle, mutta hän on myös tehnyt paljon sisäisten työkalujemme ja tiimimme työtapojen kehittämiseksi. Hän on ihminen, joka aidosti välittää asioiden parantamisesta, ei vain muotoilussa vaan siinä, miten teemme asioita ylipäätään. Hän on harkitseva ja lahjakas ja tuo positiivista energiaa ympärillään oleville ihmisille. Suosittelisin häntä epäröimättä mille tahansa tiimille, joka etsii taitavaa suunnittelijaa ja aidosti mahtavaa työkaveria…', '…She has a really good eye for detail and design, but she’s also contributed a lot to improving our internal tools and the way we work as a team. She’s someone who genuinely cares about making things better, not just in design but in how we do things overall. She’s thoughtful, talented, and brings a positive energy to people around her. I wouldn’t hesitate to recommend her to any team looking for a skilled designer and a genuinely great person to work with…'),
    ],
    back: {
      name: 'Hanna Ahvensalmi',
      role: tr('UI-suunnittelija ja omistaja @ Ntrnz Media', 'UI Designer and Owner @ Ntrnz Media'),
      then: tr('Nuorempi suunnittelija @ e21', 'Junior Designer @ e21'),
      photo: '/img/hanna.jpg',
      quote: [
        tr('Titiu on käyttöliittymäsuunnittelun guru, ja hän on ollut mentorini, jolta olen oppinut paljon. Hänellä on laaja tietämys teknologioista, joiden varaan erinomaiset ja käyttäjäystävälliset verkkosivut ja käyttöliittymät rakentuvat. Titiu vie suunnitelmansa viimeistä yksityiskohtaa myöten loppuun ja seisoo näkemystensä takana. Hän on lämminsydäminen, ja hänen kanssaan on ilo työskennellä.', 'Titiu is a guru in the field of UI design and she has been my mentor from whom I’ve learned a lot. She has a broad knowledge of technologies behind excellent, user-friendly websites and user interfaces. Titiu takes her designs to the finest detail and she stands behind her views. She is warm-hearted and a joy to work with.'),
      ],
    },
  },
];
