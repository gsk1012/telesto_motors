import type { FaqItem } from '../components/FaqAccordion'

export interface FaqCategory {
  id: string
  title: string
  intro: string
  items: FaqItem[]
}

/*
 * Uitgebreide veelgestelde vragen voor /veelgestelde-vragen, per onderwerp.
 * De korte lijst in ./faqs.ts blijft los daarvan bestaan voor de FAQ-blokken
 * onderaan de diensten-, pakketten- en contactpagina.
 */
export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'over-telesto',
    title: 'Over Telesto',
    intro: 'Wie we zijn, voor wie we werken en waarin we verschillen van een dealer.',
    items: [
      {
        question: 'Wat doet Telesto Motors precies?',
        answer:
          'Wij zijn een onafhankelijke auto-adviseur. We helpen je bij het kiezen van de juiste auto, keuren hem technisch vooraf, onderhandelen over de prijs en voorwaarden en denken mee over de financiering. Je bepaalt zelf hoeveel je uit handen geeft.',
        link: { href: '/diensten', label: 'Bekijk onze diensten' },
      },
      {
        question: 'Voor wie werkt Telesto?',
        answer:
          'Voor particulieren en voor ondernemers die een auto zoeken, of dat nu een eerste auto is, een gezinswagen, een elektrische auto of een zakelijke rijder. Een vaste lijst van merken of budgetten hanteren we niet.',
      },
      {
        question: 'Verkopen jullie zelf auto’s?',
        answer:
          'Nee. We hebben geen voorraad en verkopen niets zelf. Daardoor hebben we geen reden om je richting een bepaalde auto te duwen: we zoeken in de hele markt naar wat het beste bij jou past.',
      },
      {
        question: 'Hoe zit het met commissies van dealers?',
        answer:
          'Wij werken voor jou, niet voor een dealer of importeur. Je opdracht en onze afspraken over de kosten leggen we vooraf vast, zodat je precies weet waarvoor je betaalt en er geen verborgen belangen meespelen.',
      },
      {
        question: 'Werken jullie door heel Nederland?',
        answer:
          'We helpen klanten in heel Nederland. Veel van het werk gaat online of telefonisch, en voor een keuring of overdracht stemmen we de locatie met je af. Twijfel je over jouw regio, vraag het dan gerust even.',
      },
    ],
  },
  {
    id: 'aan-de-slag',
    title: 'Aan de slag',
    intro: 'Hoe een eerste gesprek werkt en hoe je ons bereikt.',
    items: [
      {
        question: 'Hoe begin ik?',
        answer:
          'Plan een vrijblijvende kennismaking via de agenda of het contactformulier. In dat gesprek bespreken we je wensen, budget en situatie en hoor je welk pakket of welke dienst het beste past.',
        link: { href: '/contact#formulier', label: 'Plan een kennismaking' },
      },
      {
        question: 'Wat gebeurt er in de kennismaking?',
        answer:
          'We luisteren eerst. Wat voor auto zoek je, hoeveel rijd je, wat is je budget en wat vind je belangrijk? Daarna leggen we uit hoe wij werken en geven we een eerlijke inschatting van wat een traject voor jou inhoudt.',
      },
      {
        question: 'Kost de kennismaking iets?',
        answer:
          'De kennismaking is vrijblijvend. Je weet daarna wat we voor je kunnen doen en wat dat kost, en beslist zelf of je verder gaat.',
      },
      {
        question: 'Kan ik ook online of telefonisch afspreken?',
        answer:
          'Ja. Je kunt een video-afspraak maken, bellen of langskomen. We passen ons aan jouw tempo en voorkeur aan.',
      },
      {
        question: 'Hoe en wanneer ben jullie bereikbaar?',
        answer:
          'Je kunt ons bellen, mailen of een bericht sturen via WhatsApp. We zijn er van maandag t/m vrijdag van 09.00 tot 22.00 uur, op zaterdag van 09.30 tot 16.00 uur, en op zondag op afspraak. Voor bezoek werken we op afspraak.',
        link: { href: '/contact', label: 'Naar contact' },
      },
      {
        question: 'Moet ik iets voorbereiden?',
        answer:
          'Niet verplicht. Het helpt als je een idee hebt van je budget, hoeveel kilometer je rijdt en welke eisen je aan de auto stelt. Heb je al auto’s gevonden, neem de links dan mee.',
      },
    ],
  },
  {
    id: 'pakketten-en-kosten',
    title: 'Pakketten en kosten',
    intro: 'Wat er in elk pakket zit en hoe we daarover afspraken maken.',
    items: [
      {
        question: 'Wat is het verschil tussen Elite, Deluxe en Excellent?',
        answer:
          'Elite is gericht advies: we geven je een helder beeld van de beste opties. Deluxe voegt onderhandeling toe, zodat we de beste deal voor je maken. In Excellent nemen we je volledig uit handen, inclusief de technische keuring en de afhandeling van A tot Z.',
        link: { href: '/pakketten', label: 'Vergelijk de pakketten' },
      },
      {
        question: 'Zit autoselectie in elk pakket?',
        answer:
          'Ja. Persoonlijke autoselectie is de basis van elk traject en zit daarom in alle drie de pakketten.',
      },
      {
        question: 'Wat als ik maar één onderdeel nodig heb?',
        answer:
          'We werken bewust met complete trajecten, omdat de onderdelen elkaar versterken. Heb je een specifieke vraag, bespreek die dan in de kennismaking. Dan kijken we samen wat in jouw situatie zinvol is.',
      },
      {
        question: 'Zijn er kosten bovenop het pakket?',
        answer:
          'We maken vooraf duidelijk wat het traject kost en wat daarin zit, zodat je niet voor verrassingen komt te staan. Eventuele kosten van derden, zoals een extern onderzoek, bespreken we altijd eerst met je.',
      },
      {
        question: 'Wat als de auto uiteindelijk niet gekocht wordt?',
        answer:
          'Past een auto na onderzoek toch niet bij je, dan zeggen we dat eerlijk en zoeken we verder. We adviseren liever door dan dat je een auto koopt waar je later spijt van krijgt.',
      },
    ],
  },
  {
    id: 'zoeken-en-keuren',
    title: 'Auto zoeken en keuren',
    intro: 'Hoe we een auto vinden en wat we controleren voordat je koopt.',
    items: [
      {
        question: 'Hoe vinden jullie de juiste auto?',
        answer:
          'We beginnen met jouw wensen en gebruik en zoeken vervolgens in de hele markt. Daarbij kijken we niet alleen naar prijs, maar ook naar uitvoering, onderhoudshistorie en wat een auto je werkelijk kost.',
        link: { href: '/diensten/persoonlijke-autoselectie', label: 'Over autoselectie' },
      },
      {
        question: 'Wat wordt er bij de technische keuring gecontroleerd?',
        answer:
          'We beoordelen de technische staat van de auto, van de motor tot de kleinste details, en we kijken naar onderhoud en historie. Bij een elektrische of hybride auto hoort daar ook een meting van de accugezondheid bij (in Telesto Excellent).',
        link: { href: '/diensten/technische-keuring', label: 'Over de technische keuring' },
      },
      {
        question: 'Wat als de keuring problemen laat zien?',
        answer:
          'Dan weet je dat vóór je koopt. Je hoort wat er speelt, wat het kost om te herstellen en of het zinvol is om te onderhandelen of af te haken. Jij beslist met die informatie.',
      },
      {
        question: 'Kunnen jullie een auto keuren die ik zelf gevonden heb?',
        answer:
          'Dat bespreken we graag in een gesprek. Afhankelijk van het pakket beoordelen we of de auto bij je past en keuren we hem vooraf grondig.',
      },
      {
        question: 'Kopen jullie de auto voor mij?',
        answer:
          'In Telesto Excellent regelen we de aankoop volledig voor je, van zoeken en keuren tot onderhandelen. Bij de andere pakketten blijf je zelf de koper en begeleiden wij je bij de keuzes.',
      },
    ],
  },
  {
    id: 'elektrisch-en-hybride',
    title: 'Elektrisch en hybride',
    intro: 'Vragen over rijden zonder (of met minder) benzine.',
    items: [
      {
        question: 'Is elektrisch rijden iets voor mij?',
        answer:
          'Dat hangt af van hoeveel je rijdt, waar je kunt laden en wat je budget is. We rekenen het met echte cijfers voor jouw ritten door en geven een helder advies: elektrisch, hybride of toch benzine.',
        link: { href: '/diensten/ev-hybride-advies', label: 'EV- en hybride-advies' },
      },
      {
        question: 'Hoe zit het met laden thuis en onderweg?',
        answer:
          'Laadgemak is een belangrijk onderdeel van het advies. We kijken naar je woon- en werksituatie en je gebruikelijke ritten, zodat je weet of een laadpunt thuis nodig is en hoe vaak je onderweg moet laden.',
      },
      {
        question: 'Wat is de werkelijke actieradius?',
        answer:
          'De opgegeven actieradius is vaak een ideale situatie. Wij kijken naar wat je in de praktijk haalt, afhankelijk van snelheid, seizoen en gebruik, zodat je auto past bij je dagelijkse ritten.',
      },
      {
        question: 'Hoe weet ik of de accu van een gebruikte EV nog goed is?',
        answer:
          'Daarvoor meten we de accugezondheid. Dat is onderdeel van de technische keuring in Telesto Excellent, zodat je weet in welke staat de accu verkeert voordat je koopt.',
      },
      {
        question: 'Zijn er subsidies of fiscale voordelen?',
        answer:
          'Regelingen veranderen regelmatig en hangen af van je situatie, bijvoorbeeld privé of zakelijk. We bespreken wat op dit moment voor jou relevant is en nemen dat mee in de werkelijke kosten.',
      },
    ],
  },
  {
    id: 'financiering',
    title: 'Financiering',
    intro: 'Meedenken over de manier waarop je de auto betaalt.',
    items: [
      {
        question: 'Kunnen jullie helpen met financiering?',
        answer:
          'Ja. Financieringsadvies is een aanvullende dienst op onze aankoopbegeleiding. We vergelijken opties onafhankelijk en rekenen de werkelijke maandkosten door.',
        link: { href: '/diensten/financiering', label: 'Over financiering' },
      },
      {
        question: 'Moet ik via jullie financieren?',
        answer:
          'Nee. Je bent nergens toe verplicht. We denken mee en helpen je de voorwaarden te begrijpen, maar jij kiest zelf waar en hoe je financiert.',
      },
      {
        question: 'Waar let je op bij een financiering?',
        answer:
          'Naast het maandbedrag zijn looptijd, rente, aanbetaling en slotbetaling bepalend voor wat een auto je uiteindelijk kost. Ook kijken we wat er gebeurt bij vervroegd aflossen.',
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy',
    intro: 'Wat we met je gegevens doen.',
    items: [
      {
        question: 'Wat doen jullie met mijn gegevens?',
        answer:
          'We gebruiken de gegevens die je invult alleen om je vraag te beantwoorden en een afspraak te plannen. In ons privacybeleid lees je welke gegevens we verwerken, hoe lang we ze bewaren en welke rechten je hebt.',
        link: { href: '/privacybeleid', label: 'Lees het privacybeleid' },
      },
      {
        question: 'Welke cookies gebruiken jullie?',
        answer:
          'Alleen wat nodig is, en met jouw toestemming ook cookies voor analyse en voor onze agenda. Je kunt je keuze altijd wijzigen via het cookie-icoon.',
        link: { href: '/cookiebeleid', label: 'Lees het cookiebeleid' },
      },
    ],
  },
]
