import type { PackageTier } from '../lib/pakketten'
import type { FaqItem } from '../components/FaqAccordion'

/*
 * Shared service data. Used by the homepage service cards and the diensten
 * panels (title, shortBody, image) and by the informational detail pages at
 * /diensten/[slug]. Diensten worden niet los verkocht: elke dienst is
 * onderdeel van één of meer pakketten (zie `packages`).
 * Keep shortBody in sync with the homepage card copy.
 */

export interface ServiceStep {
  title: string
  body: string
}

export interface Service {
  slug: string
  title: string
  shortBody: string
  image: string
  /** Optional wide banner for the detail-page hero; falls back to `image` (also used for cards) */
  heroImage?: string
  /* Detail page */
  /** Hero h1 split over two lines; the last line renders in bronze. */
  heroLines: string[]
  tagline: string
  /** Second photo, used beside "Wat houdt het in". */
  detailImage: string
  detailImageAlt: string
  headline: string[]
  intro: string
  paragraphs: string[]
  points: string[]
  steps: ServiceStep[]
  /** Pakketten waar deze dienst in zit. */
  packages: PackageTier[]
  packageNote: string
  metaTitle: string
  metaDescription: string
  /** Eigen vragen per dienst: unieke tekst voor de pagina, los van de algemene FAQ. */
  faqs: FaqItem[]
}

export const SERVICES: Service[] = [
  {
    slug: 'persoonlijke-autoselectie',
    title: 'Persoonlijke autoselectie',
    shortBody:
      'We zoeken objectief de auto die echt bij jouw leven, wensen en budget past. Onafhankelijk en zonder voorkeur voor een merk.',
    image: '/images/car-1.webp',
    heroLines: ['Persoonlijke', 'autoselectie'],
    tagline:
      'De juiste auto begint bij de juiste vragen. Zo vinden we de auto die bij jouw leven past, niet bij een aanbieding.',
    detailImage: '/images/kenmerken/advies.webp',
    detailImageAlt: 'Adviseur van Telesto Motors neemt met een klant de opties door naast een auto',
    headline: ['Een auto die', 'bij je leven past'],
    intro:
      'Een auto kopen draait niet om de mooiste advertentie, maar om een keuze die jaren later nog klopt. Daarom begint elk traject bij Telesto Motors met jouw situatie, niet met een merk, een model of een aanbieding.',
    paragraphs: [
      'We starten met een open gesprek over hoe je rijdt, wat je vervoert en waar je auto aan moet voldoen. Woon-werkverkeer vraagt om iets anders dan lange vakantieritten of een gezin met drie kinderstoelen. Pas als dat beeld helder is, gaan we zoeken.',
      'Omdat we geen voorraad hebben en aan geen enkel merk of dealer verbonden zijn, kijken we puur naar wat voor jou het verstandigst is: comfort, betrouwbaarheid, verbruik en restwaarde.',
    ],
    points: [
      'Onafhankelijk, zonder merkbinding',
      'Afgestemd op vandaag én over vijf jaar',
      'Werkelijke kosten, niet alleen de aanschafprijs',
      'Wij doen het zoekwerk, jij houdt de regie',
    ],
    steps: [
      {
        title: 'Kennismaking',
        body: 'We brengen jouw wensen, budget en rijgedrag in kaart tijdens een persoonlijk gesprek.',
      },
      {
        title: 'Marktanalyse',
        body: 'We doorzoeken het volledige aanbod, particulier en zakelijk, binnen en buiten Nederland.',
      },
      {
        title: 'Shortlist op maat',
        body: 'Je ziet een overzichtelijke selectie met de voor- en nadelen per auto helder naast elkaar.',
      },
      {
        title: 'Samen kiezen',
        body: 'We bespreken de shortlist samen, zodat je met een gerust hart de juiste keuze maakt.',
      },
    ],
    packages: ['Elite', 'Deluxe', 'Excellent'],
    packageNote:
      'Autoselectie is de basis van elk traject en zit daarom in alle drie de pakketten.',
    metaTitle: 'Auto laten zoeken: persoonlijke autoselectie',
    metaDescription:
      'Auto laten zoeken? Zo vindt Telesto Motors objectief de auto die past bij jouw leven, wensen en budget. Onafhankelijk, zonder merkbinding, onderdeel van elk pakket.',
    faqs: [
      {
        question: 'Wat is persoonlijke autoselectie?',
        answer:
          'We zoeken objectief naar de auto die past bij jouw leven, wensen en budget. Omdat we geen voorraad en geen merkbinding hebben, krijg je een shortlist op maat met de voor- en nadelen helder naast elkaar.',
      },
      {
        question: 'Moet ik al weten welk merk of model ik wil?',
        answer:
          'Nee. We beginnen met jouw wensen, budget en rijgedrag en vertalen die naar een gerichte zoektocht. Weet je al een model, dan toetsen we eerst of het echt bij je past.',
      },
      {
        question: 'Zit persoonlijke autoselectie in elk pakket?',
        answer:
          'Ja, autoselectie is onderdeel van Telesto Elite, Deluxe en Excellent. Het verschil zit in hoeveel we daarna voor je overnemen.',
      },
    ],
  },
  {
    slug: 'technische-keuring',
    title: 'Technische keuring',
    shortBody:
      'Elk voertuig wordt grondig gekeurd voor aankoop. Zo weet je precies wat je koopt en kom je nooit voor verrassingen te staan.',
    image: '/images/car-2.webp',
    heroLines: ['Technische', 'keuring'],
    tagline:
      'Weten wat je koopt, vóór je betaalt. Zo brengen we de werkelijke staat van een auto in kaart.',
    detailImage: '/images/kenmerken/aankoopkeuring.webp',
    detailImageAlt: 'Technicus leest met een tablet de motor van een auto uit tijdens een aankoopkeuring',
    headline: ['Wat de foto', 'niet laat zien'],
    intro:
      "Een occasion ziet er op foto's altijd perfect uit. Wat er echt speelt, zit onder de motorkap, in de boordcomputer en in de onderhoudshistorie. Met een grondige aankoopkeuring brengen we dat in kaart, nog vóór er een handtekening onder de koop staat.",
    paragraphs: [
      'We controleren de auto van bumper tot bumper: motor, transmissie, remmen, ophanging, banden, elektronica en carrosserie. Foutcodes lezen we uit en de kilometerstand leggen we naast de onderhoudshistorie.',
      "Bij elektrische en hybride auto's kijken we extra naar het accupakket, vaak de duurste component van de auto. De uitkomst leggen we vast in een helder rapport met een eerlijk oordeel.",
    ],
    points: [
      'Geen verborgen gebreken achteraf',
      'Feiten op papier als basis voor de onderhandeling',
      'Extra accucheck bij elektrisch en hybride',
      'Een eerlijk go of no-go, zonder verkooppraat',
    ],
    steps: [
      {
        title: 'Visuele inspectie',
        body: 'We beoordelen carrosserie, interieur en banden op schade, slijtage en sporen van eerdere ongelukken.',
      },
      {
        title: 'Technische controle',
        body: 'Motor, remmen, ophanging en elektronica worden grondig nagelopen en uitgelezen.',
      },
      {
        title: 'Historie & data',
        body: 'We verifiëren kilometerstand, onderhoudshistorie en eventueel schadeverleden.',
      },
      {
        title: 'Rapport & oordeel',
        body: 'Je krijgt een duidelijk overzicht met onze conclusie en een eerlijk koopadvies.',
      },
    ],
    packages: ['Excellent'],
    packageNote:
      'De technische keuring is onderdeel van Telesto Excellent, het pakket waarin we de aankoop volledig voor je regelen.',
    metaTitle: 'Aankoopkeuring auto: technische keuring',
    metaDescription:
      'Aankoopkeuring van je auto door Telesto Motors: motor, elektronica, historie en accugezondheid gecontroleerd vóór je koopt. Onderdeel van Telesto Excellent.',
    faqs: [
      {
        question: 'Wat controleert Telesto bij een aankoopkeuring?',
        answer:
          'We controleren de auto van bumper tot bumper: motor, transmissie, remmen, ophanging, banden, elektronica en carrosserie. Foutcodes lezen we uit en de kilometerstand leggen we naast de onderhoudshistorie.',
      },
      {
        question: "Keuren jullie ook elektrische en hybride auto's?",
        answer:
          "Ja. Bij elektrische en hybride auto's kijken we extra naar het accupakket, vaak de duurste component van de auto. De uitkomst staat in een helder rapport met een eerlijk oordeel.",
      },
      {
        question: 'In welk pakket zit de technische keuring?',
        answer:
          'De technische keuring is onderdeel van Telesto Excellent, het pakket waarin we de aankoop volledig voor je regelen.',
      },
    ],
  },
  {
    slug: 'prijsonderhandeling',
    title: 'Prijsonderhandeling',
    shortBody:
      'Wij onderhandelen namens jou de scherpste prijs en voorwaarden. Jij profiteert van onze kennis van de markt.',
    image: '/images/kenmerken/prijsonderhandeling-kaart.webp',
    heroImage: '/images/kenmerken/prijsonderhandeling-banner-v2.webp',
    heroLines: ['Prijs\u00AD', 'onderhandeling'],
    tagline:
      'Nooit meer betalen dan een auto waard is. Zo zetten we onze marktkennis in voor de scherpste deal.',
    detailImage: '/images/kenmerken/prijsonderhandeling.webp',
    detailImageAlt: 'Close-up van een gepolijste lichtmetalen velg op een donkerblauwe BMW',
    headline: ['De vraagprijs is', 'zelden de echte prijs'],
    intro:
      'Wie de markt kent, de zwakke plekken van een auto ziet en weet hoe een verkoper denkt, betaalt structureel minder. Die kennis zetten we volledig in jouw belang in.',
    paragraphs: [
      'Eerst bepalen we wat de auto werkelijk waard is, op basis van actuele marktdata en vergelijkbare occasions. Elk minpunt, van een naderende onderhoudsbeurt tot gebruikssporen, is een argument.',
      'Daarna voeren wij het gesprek: zakelijk, zonder haast en zonder emotie. Niet alleen over de prijs, maar ook over garantie, een verse onderhoudsbeurt of nieuwe banden.',
    ],
    points: [
      'Een scherpere prijs dan je zelf zou bedingen',
      'Onderhandelen zonder stress of emotie',
      'Ook betere voorwaarden, niet alleen een lager bedrag',
      'Een professional die aan jouw kant staat',
    ],
    steps: [
      {
        title: 'Waardebepaling',
        body: 'We berekenen de reële marktwaarde en verzamelen alle argumenten voor een lagere prijs.',
      },
      {
        title: 'Strategie',
        body: 'We bepalen samen je maximumbudget en de ondergrens waarop we inzetten.',
      },
      {
        title: 'Onderhandeling',
        body: 'Wij voeren het gesprek met de verkoper, zakelijk en vanuit een sterke positie.',
      },
      {
        title: 'Afronding',
        body: 'We leggen de afspraken helder vast, inclusief prijs, garantie en voorwaarden.',
      },
    ],
    packages: ['Deluxe', 'Excellent'],
    packageNote:
      'Screening en onderhandeling zitten in Telesto Deluxe en Telesto Excellent. Bij Excellent onderhandelen we ook op basis van de uitkomst van de technische keuring.',
    metaTitle: 'Prijsonderhandeling',
    metaDescription:
      'Zo onderhandelt Telesto Motors namens jou de scherpste prijs én de beste voorwaarden. Onderdeel van de pakketten Deluxe en Excellent.',
    faqs: [
      {
        question: 'Wat houdt prijsonderhandeling in?',
        answer:
          'We bepalen eerst de werkelijke waarde van de auto, bouwen een strategie en onderhandelen namens jou met de verkoper. Daarna ronden we de afspraken netjes af.',
      },
      {
        question: 'Onderhandelen jullie alleen over de prijs?',
        answer:
          'Nee, ook over de voorwaarden. De vraagprijs is zelden de echte prijs, en de afspraken eromheen bepalen mee wat je uiteindelijk kwijt bent.',
      },
      {
        question: 'In welk pakket zit prijsonderhandeling?',
        answer:
          'Prijsonderhandeling is onderdeel van Telesto Deluxe en Telesto Excellent.',
      },
    ],
  },
  {
    slug: 'aankoopbegeleiding',
    title: 'Aankoopbegeleiding',
    shortBody:
      'Online of op locatie: wij begeleiden je door het hele aankooptraject, van de eerste vraag tot de proefrit en de overdracht van de sleutels.',
    image: '/images/over-ons.jpg',
    heroLines: ['Aankoop\u00AD', 'begeleiding'],
    tagline:
      'Eén vast aanspreekpunt, het hele traject lang. Online wanneer het snel moet, in persoon wanneer het telt.',
    detailImage: '/images/diensten/intro.jpg',
    detailImageAlt: 'Adviseur van Telesto Motors bespreekt met een klant de opties op een tablet',
    headline: ['Online of op locatie,', 'in jouw tempo'],
    intro:
      'Een auto kopen is zelden één moment. Het is een reeks beslissingen, vragen en twijfels die zich over weken kan uitspreiden. Wij lopen dat traject met je mee, op de manier die bij jou past.',
    paragraphs: [
      'Je hebt één vast aanspreekpunt dat je zoektocht van begin tot eind kent. Geen wisselende contactpersonen en geen verhaal dat je telkens opnieuw moet vertellen.',
      'Hoe ver de begeleiding gaat, hangt af van je pakket. Bij volledige ontzorging lopen we ook de proefrit, de papieren en de koopovereenkomst met je na, tot de sleutels in jouw hand liggen.',
    ],
    points: [
      'Eén vast aanspreekpunt gedurende het traject',
      'Online of op locatie, wat jou het beste uitkomt',
      "Ook 's avonds bereikbaar, voor wie overdag werkt",
      'Altijd helder waar je staat en wat er volgt',
    ],
    steps: [
      {
        title: 'Intake',
        body: 'We brengen in kaart waar je staat in je zoektocht en waar je hulp bij nodig hebt.',
      },
      {
        title: 'Meedenken',
        body: 'Online of op locatie beoordelen we samen opties, advertenties en de staat van een auto.',
      },
      {
        title: 'Proefrit & check',
        body: 'We bereiden de proefrit voor en lopen samen de belangrijke aandachtspunten na.',
      },
      {
        title: 'Overdracht',
        body: 'We controleren de papieren en begeleiden je tot de sleutels in jouw hand liggen.',
      },
    ],
    packages: ['Elite', 'Deluxe', 'Excellent'],
    packageNote:
      'Begeleiding zit in elk pakket en groeit mee: van gericht advies bij Elite tot begeleiding tot en met de overdracht bij Excellent.',
    metaTitle: 'Aankoopbegeleiding auto, online of op locatie',
    metaDescription:
      'Zo begeleidt Telesto Motors je online of op locatie door het aankooptraject, met één vast aanspreekpunt. Onderdeel van elk pakket.',
    faqs: [
      {
        question: 'Kan de begeleiding ook online?',
        answer:
          'Ja. We begeleiden je online of op locatie, in jouw tempo. Je hebt één vast aanspreekpunt tijdens het hele traject.',
      },
      {
        question: 'Hoe ver gaat de begeleiding?',
        answer:
          'Dat hangt af van je pakket. Bij Elite krijg je gericht advies, bij Excellent begeleiden we je tot en met de overdracht van de sleutels.',
      },
      {
        question: 'Zit aankoopbegeleiding in elk pakket?',
        answer:
          'Ja, begeleiding zit in elk pakket en groeit mee met het pakket dat je kiest.',
      },
    ],
  },
  {
    slug: 'technische-consultatie',
    title: 'Technische consultatie',
    shortBody:
      'Een inhoudelijke vraag over een model, motor of uitvoering? Je krijgt een onderbouwd antwoord op basis van ervaring en actuele marktkennis.',
    image: '/images/diensten/technische-consultatie.avif',
    heroLines: ['Technische', 'consultatie'],
    tagline:
      'Inhoudelijke vragen, een onderbouwd antwoord. Zo kijken we verder dan de folder.',
    detailImage: '/images/kenmerken/veelzijdig.webp',
    detailImageAlt: 'Telefoon met een auto op het scherm, autosleutel en een kop koffie op tafel',
    headline: ['Verder kijken', 'dan de folder'],
    intro:
      'Is deze motor betrouwbaar op termijn? Wat is een verstandige kilometerstand? Welke uitvoering houdt zijn waarde? Tijdens je traject kun je dit soort vragen altijd aan ons voorleggen.',
    paragraphs: [
      'We beantwoorden ze op basis van ervaring, bekende zwakke plekken en actuele marktinformatie. Zo weet je welke opties de moeite waard zijn en welke vooral mooi staan op papier.',
      'Handig als je twijfelt tussen twee modellen, of als je bij een specifieke auto wilt weten waar je écht op moet letten voordat je verdergaat.',
    ],
    points: [
      'Een deskundige blik op model, motor en uitvoering',
      'Antwoorden op basis van feiten, niet van verkooppraat',
      'Inzicht in zwakke plekken en slimme opties',
      'Snel duidelijkheid als je twijfelt tussen opties',
    ],
    steps: [
      {
        title: 'Je vraag',
        body: 'Je legt het model, de uitvoering en wat je precies wilt weten aan ons voor.',
      },
      {
        title: 'Onderzoek',
        body: 'We toetsen je vraag aan ervaring, bekende zwakke plekken en marktdata.',
      },
      {
        title: 'Antwoord',
        body: 'Je krijgt een helder, onderbouwd antwoord met de belangrijkste aandachtspunten.',
      },
      {
        title: 'Verwerkt in je advies',
        body: 'Het antwoord nemen we mee in de selectie, zodat elke keuze op feiten rust.',
      },
    ],
    packages: ['Elite', 'Deluxe', 'Excellent'],
    packageNote:
      'Technische vragen beantwoorden we binnen elk pakket, als onderdeel van het onafhankelijke auto-advies.',
    metaTitle: 'Technische consultatie voor autokopers',
    metaDescription:
      'Vragen over een model, motor of uitvoering beantwoordt Telesto Motors onderbouwd, op basis van ervaring en marktdata. Onderdeel van elk pakket.',
    faqs: [
      {
        question: 'Wat is een technische consultatie?',
        answer:
          'Heb je vragen over een model, motor of uitvoering, dan beantwoorden we die onderbouwd, op basis van ervaring en marktdata. Zo koop je niet op de folder, maar op feiten.',
      },
      {
        question: 'Wat gebeurt er met het antwoord?',
        answer:
          'Het antwoord verwerken we in je advies, zodat het meeweegt in de keuze voor je auto.',
      },
      {
        question: 'Zit technische consultatie in elk pakket?',
        answer:
          'Ja, technische consultatie is onderdeel van elk pakket.',
      },
    ],
  },
  {
    slug: 'ev-hybride-advies',
    title: 'EV & hybride advies',
    shortBody:
      'Twijfel je over elektrisch of hybride? Wij rekenen accugezondheid, actieradius, laadmogelijkheden en kosten per jaar eerlijk voor je door.',
    image: '/images/tesla-hero.webp',
    heroLines: ['EV & hybride', 'advies'],
    tagline:
      'Elektrisch rijden zonder dure verrassingen. Zo maken we de keuze inzichtelijk, met cijfers in plaats van beloftes.',
    detailImage: '/images/over-ons/band-ev.jpg',
    detailImageAlt: 'Een elektrische auto geparkeerd in de avond',
    headline: ['Elektrisch, hybride', 'of toch benzine?'],
    intro:
      'De actieradius op papier is zelden de actieradius op de snelweg in de winter, en het accupakket is de duurste component van de auto. Wij maken elektrisch en hybride rijden inzichtelijk.',
    paragraphs: [
      'We rekenen de werkelijke actieradius voor jouw situatie door en kijken of laden thuis en onderweg praktisch haalbaar is. Stadsritten, woon-werkverkeer en lange vakanties vragen elk om een andere afweging.',
      'Daarnaast zetten we de totale kosten per jaar op een rij: verbruik, laden, onderhoud, verzekering en restwaarde. Zo kies je op basis van feiten, niet van onderbuikgevoel.',
    ],
    points: [
      'Een eerlijke actieradius voor jouw dagelijkse ritten',
      'Laadmogelijkheden thuis en onderweg in kaart',
      'Totale kosten per jaar helder op een rij',
      'Gespecialiseerd in elektrisch en hybride sinds 2019',
    ],
    steps: [
      {
        title: 'Jouw rijprofiel',
        body: 'We brengen je ritten, laadmogelijkheden en wensen in kaart.',
      },
      {
        title: 'Actieradius & laden',
        body: 'We rekenen door wat de auto in jouw situatie werkelijk haalt en hoe je laadt.',
      },
      {
        title: 'Kostenplaatje',
        body: 'We zetten de totale kosten per jaar eerlijk naast elkaar.',
      },
      {
        title: 'Advies',
        body: 'Je krijgt een helder advies: elektrisch, hybride of toch benzine.',
      },
    ],
    packages: ['Elite', 'Deluxe', 'Excellent'],
    packageNote:
      'EV- en hybride-advies hoort bij het auto-advies in elk pakket. Een meting van de accugezondheid is onderdeel van de technische keuring in Telesto Excellent.',
    metaTitle: 'EV & hybride advies',
    metaDescription:
      'Zo helpt Telesto Motors je kiezen tussen elektrisch, hybride en benzine: werkelijke actieradius, laden en kosten per jaar. Onderdeel van elk pakket.',
    faqs: [
      {
        question: 'Is elektrisch of hybride iets voor mij?',
        answer:
          'Dat hangt af van je rijprofiel. We kijken naar de werkelijke actieradius, de laadmogelijkheden en de kosten per jaar, en vergelijken elektrisch, hybride en benzine eerlijk naast elkaar.',
      },
      {
        question: 'Beoordelen jullie ook de accu van een gebruikte EV?',
        answer:
          "Ja. Bij de technische keuring, onderdeel van Telesto Excellent, controleren we ook het accupakket van elektrische en hybride auto's.",
      },
      {
        question: 'Zit EV- en hybride-advies in elk pakket?',
        answer:
          'Ja, dit advies is onderdeel van elk pakket.',
      },
    ],
  },
  {
    slug: 'financiering',
    title: 'Financiering',
    shortBody:
      'Een auto financieren zonder verrassingen. We vergelijken financieringsvormen onafhankelijk, rekenen de werkelijke maandkosten door en denken mee over de voorwaarden.',
    image: '/images/diensten/financiering.jpg',
    heroLines: ['Financiering'],
    tagline:
      'Financieren zonder kleine lettertjes. Zo vergelijken we de opties eerlijk en kies je de vorm die echt bij je past.',
    detailImage: '/images/plans/hero.jpg',
    detailImageAlt: 'Adviseur van Telesto Motors in gesprek met een klant naast een zwarte auto',
    headline: ['Een financiering die', 'bij je past'],
    intro:
      'Financieren is een stuk minder eenvoudig dan een maandbedrag doet vermoeden. Looptijd, rente, aanbetaling en slotbetaling bepalen samen wat een auto je uiteindelijk kost. Wij helpen je het overzicht te houden.',
    paragraphs: [
      'We beginnen met jouw situatie: je budget, hoe lang je de auto wilt houden en of je privé of zakelijk financiert. Daarmee bepalen we welke vorm, zoals een persoonlijke lening of een autolening, en welke looptijd het verstandigst zijn.',
      'Vervolgens leggen we de opties naast elkaar, inclusief alles wat in de voorwaarden staat. Zo zie je de werkelijke maandkosten en weet je vooraf waar je aan toe bent bij een slotbetaling, vervroegd aflossen of een andere verandering in je situatie.',
    ],
    points: [
      'Onafhankelijke vergelijking van financieringsopties',
      'Werkelijke maandkosten, inclusief voorwaarden',
      'Advies over looptijd, aanbetaling en slotbetaling',
      'Wij denken mee over de voorwaarden',
    ],
    steps: [
      {
        title: 'Jouw situatie',
        body: 'We bespreken je budget, de gewenste looptijd en of je privé of zakelijk financiert.',
      },
      {
        title: 'Opties vergelijken',
        body: 'We zetten financieringsvormen, looptijd en kosten helder naast elkaar.',
      },
      {
        title: 'Voorwaarden doorlopen',
        body: 'We lopen de voorwaarden door op rente, aflossen en slotbetaling.',
      },
      {
        title: 'Samen kiezen',
        body: 'Je kiest met een gerust hart de financiering die het beste bij je past.',
      },
    ],
    packages: [],
    packageNote:
      'Financieringsadvies is een aanvullende dienst op onze aankoopbegeleiding. Neem contact op en we bespreken wat bij jouw situatie past.',
    metaTitle: 'Financiering',
    metaDescription:
      'Telesto Motors vergelijkt financieringsopties onafhankelijk, rekent de werkelijke maandkosten door en denkt mee over de voorwaarden.',
    faqs: [
      {
        question: 'Kunnen jullie helpen met financiering?',
        answer:
          'Ja. We vergelijken financieringsopties onafhankelijk, rekenen de werkelijke maandkosten door en denken mee over de voorwaarden.',
      },
      {
        question: 'Moet ik via jullie financieren?',
        answer:
          'Nee. Je bent nergens toe verplicht. Jij kiest zelf waar en hoe je financiert, wij helpen je de voorwaarden te begrijpen.',
      },
      {
        question: 'Is financiering onderdeel van een pakket?',
        answer:
          'Nee, financieringsadvies is een aanvullende dienst op onze aankoopbegeleiding. Neem contact op en we bespreken wat bij jouw situatie past.',
      },
    ],
  },
]

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug)
}
