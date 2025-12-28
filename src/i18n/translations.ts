export type Language = 'nl' | 'en' | 'de' | 'fr' | 'es';

export interface Translations {
  nav: {
    home: string;
    aboutUs: string;
    whyYOPEX: string;
    howWeWork: string;
    services: string;
    contact: string;
    requestQuote: string;
  };
  home: {
    hero: {
      title: string;
      description: string;
      moreInfo: string;
      aboutUs: string;
    };
    motto: string;
    services: {
      title: string;
      subtitle: string;
      warehousing: string;
      fulfilment: string;
      supplyChain: string;
      luchtvracht: string;
      zeevracht: string;
      customerService: string;
    };
    newsletter: {
      title: string;
      description: string;
      firstNameLabel: string;
      firstNamePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      submitButton: string;
      submitting: string;
      successTitle: string;
      successMessage: string;
    };
    cta: {
      question: string;
      contact: string;
      requestQuote: string;
    };
  };
  aboutUs: {
    title: string;
    intro: string;
    mission: {
      title: string;
      content: string;
    };
    vision: {
      title: string;
      content: string;
    };
    values: {
      title: string;
      reliability: string;
      reliabilityDesc: string;
      flexibility: string;
      flexibilityDesc: string;
      innovation: string;
      innovationDesc: string;
      partnership: string;
      partnershipDesc: string;
    };
    cta: {
      question: string;
      contact: string;
      requestQuote: string;
    };
  };
  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      phone: string;
      message: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
    };
    info: {
      title: string;
      address: string;
      addressLine1: string;
      addressLine2: string;
      phone: string;
      email: string;
    };
  };
  quote: {
    title: string;
    subtitle: string;
    steps: {
      personal: string;
      service: string;
      details: string;
    };
    personalInfo: {
      title: string;
      companyName: string;
      contactPerson: string;
      email: string;
      phone: string;
    };
    serviceSelection: {
      title: string;
      warehousing: string;
      fulfilment: string;
      supplyChain: string;
      luchtvracht: string;
      zeevracht: string;
      customerService: string;
    };
    additionalInfo: {
      title: string;
      description: string;
      timeline: string;
      budget: string;
      budgetOptions: {
        below10k: string;
        between10k50k: string;
        between50k100k: string;
        above100k: string;
        unknown: string;
      };
    };
    navigation: {
      back: string;
      next: string;
      submit: string;
      submitting: string;
    };
    success: {
      title: string;
      message: string;
      backToHome: string;
    };
    error: {
      fillRequired: string;
      selectService: string;
      submitError: string;
    };
  };
  services: {
    backToHome: string;
    contact: string;
    requestQuote: string;
    comingSoon: string;
    warehousing: {
      title: string;
      description: string;
    };
    fulfilment: {
      title: string;
      description: string;
    };
    supplyChain: {
      title: string;
      description: string;
    };
    luchtvracht: {
      title: string;
      description: string;
      subtitle: string;
      intro1: string;
      intro2: string;
      highlight: string;
      section1Title: string;
      section1Intro: string;
      feature1Title: string;
      feature1Desc: string;
      feature2Title: string;
      feature2Desc: string;
      feature3Title: string;
      feature3Desc: string;
      feature4Title: string;
      feature4Desc: string;
      feature5Title: string;
      feature5Desc: string;
      feature6Title: string;
      feature6Desc: string;
      section1Outro: string;
      section2Title: string;
      section2Intro: string;
      audience1Title: string;
      audience1Desc: string;
      audience2Title: string;
      audience2Desc: string;
      audience3Title: string;
      audience3Desc: string;
      audience4Title: string;
      audience4Desc: string;
      audience5Title: string;
      audience5Desc: string;
      section2Outro: string;
      section3Title: string;
      section3Intro: string;
      chainTitle: string;
      chain1: string;
      chain2: string;
      chain3: string;
      chain4: string;
      chain5: string;
      section3Outro: string;
      section4Title: string;
      section4Intro: string;
      advice1Title: string;
      advice1Desc: string;
      advice2Title: string;
      advice2Desc: string;
      advice3Title: string;
      advice3Desc: string;
      advice4Title: string;
      advice4Desc: string;
      section4Outro: string;
      section5Title: string;
      section5Intro: string;
      value1Title: string;
      value1Desc: string;
      value2Title: string;
      value2Desc: string;
      value3Title: string;
      value3Desc: string;
      ctaTitle: string;
      ctaDescription: string;
    };
    zeevracht: {
      title: string;
      description: string;
      subtitle: string;
      intro1: string;
      intro2: string;
      highlight: string;
      section1Title: string;
      section1Intro: string;
      feature1Title: string;
      feature1Desc: string;
      feature2Title: string;
      feature2Desc: string;
      feature3Title: string;
      feature3Desc: string;
      feature4Title: string;
      feature4Desc: string;
      feature5Title: string;
      feature5Desc: string;
      feature6Title: string;
      feature6Desc: string;
      section1Outro: string;
      section2Title: string;
      section2Intro: string;
      audience1Title: string;
      audience1Desc: string;
      audience2Title: string;
      audience2Desc: string;
      audience3Title: string;
      audience3Desc: string;
      audience4Title: string;
      audience4Desc: string;
      audience5Title: string;
      audience5Desc: string;
      section2Outro: string;
      section3Title: string;
      section3Intro: string;
      chainTitle: string;
      chain1: string;
      chain2: string;
      chain3: string;
      chain4: string;
      chain5: string;
      section3Outro: string;
      section4Title: string;
      section4Intro: string;
      advice1Title: string;
      advice1Desc: string;
      advice2Title: string;
      advice2Desc: string;
      advice3Title: string;
      advice3Desc: string;
      advice4Title: string;
      advice4Desc: string;
      section4Outro: string;
      section5Title: string;
      section5Intro: string;
      value1Title: string;
      value1Desc: string;
      value2Title: string;
      value2Desc: string;
      value3Title: string;
      value3Desc: string;
      ctaTitle: string;
      ctaDescription: string;
    };
    customerService: {
      title: string;
      description: string;
    };
  };
  whyYOPEX: {
    title: string;
    subtitle: string;
    intro1: string;
    highlight: string;
    intro2: string;
    section1Title: string;
    section1Text1: string;
    section1Text2: string;
    section2Title: string;
    benefit1Title: string;
    benefit1Desc: string;
    benefit2Title: string;
    benefit2Desc: string;
    benefit3Title: string;
    benefit3Desc: string;
    benefit4Title: string;
    benefit4Desc: string;
    benefit5Title: string;
    benefit5Desc: string;
    benefit6Title: string;
    benefit6Desc: string;
    section3Title: string;
    section3Text1: string;
    section3Text2: string;
    section3Highlight: string;
    section4Title: string;
    section4Text: string;
    value1: string;
    value1Desc: string;
    value2: string;
    value2Desc: string;
    value3: string;
    value3Desc: string;
    closingText: string;
  };
  analytics: {
    title: string;
    loading: string;
    error: string;
    overview: {
      title: string;
      totalViews: string;
      totalSubmissions: string;
      conversionRate: string;
      avgScore: string;
    };
    topPages: {
      title: string;
      page: string;
      views: string;
    };
    recentLeads: {
      title: string;
      company: string;
      services: string;
      score: string;
      date: string;
      noLeads: string;
    };
  };
  footer: {
    rights: string;
    privacyPolicy: string;
  };
  privacy: {
    title: string;
    lastUpdated: string;
    section1: {
      title: string;
      intro: string;
      company: string;
      website: string;
      email: string;
      contact: string;
    };
    section2: {
      title: string;
      intro: string;
      firstName: string;
      firstNameDesc: string;
      email: string;
      emailDesc: string;
      ipAddress: string;
      ipAddressDesc: string;
      timestamp: string;
      timestampDesc: string;
    };
    section3: {
      title: string;
      purpose: string;
      legal: string;
    };
    section4: {
      title: string;
      content: string;
    };
    section5: {
      title: string;
      intro: string;
      right1: string;
      right1Desc: string;
      right2: string;
      right2Desc: string;
      right3: string;
      right3Desc: string;
      right4: string;
      right4Desc: string;
      right5: string;
      right5Desc: string;
      contact: string;
    };
    section6: {
      title: string;
      content: string;
      complaint: string;
    };
    section7: {
      title: string;
      content: string;
    };
    section8: {
      title: string;
      content: string;
    };
  };
  unsubscribe: {
    title: string;
    processing: string;
    success: string;
    error: string;
    alreadyUnsubscribed: string;
    resubscribe: string;
    goHome: string;
  };
  consent: {
    checkbox: string;
    privacyLink: string;
    required: string;
  };
}

export const translations: Record<Language, Translations> = {
  nl: {
    nav: {
      home: 'Home',
      aboutUs: 'Over Ons',
      whyYOPEX: 'Waarom YOPEX',
      howWeWork: 'Hoe werken wij',
      services: 'Diensten',
      contact: 'Contact',
      requestQuote: 'Offerte Aanvragen',
    },
    home: {
      hero: {
        title: 'YOPEX organiseert jouw complete operatie.',
        description: 'Van logistiek en fulfilment tot supply chain en klantenservice: wij ontzorgen volledig en denken actief met je mee. Eén partner, één aanspreekpunt, maximale rust en schaalbare groei.',
        moreInfo: 'Meer weten over wie wij zijn en waar wij voor staan?',
        aboutUs: 'Over Ons',
      },
      motto: 'Wij creëren ruimte. Ruimte om te groeien, ruimte om te ontwikkelen, ruimte om weer ondernemer te zijn.',
      services: {
        title: 'Onze Diensten',
        subtitle: 'Ontdek hoe wij jouw bedrijf kunnen ondersteunen',
        warehousing: 'Warehousing',
        fulfilment: 'Fulfilment',
        supplyChain: 'Supply Chain',
        luchtvracht: 'Luchtvracht',
        zeevracht: 'Zeevracht',
        customerService: 'Customer Service',
      },
      newsletter: {
        title: 'Blijf op de hoogte',
        description: 'YOPEX staat aan het begin van een nieuwe reis. Wil je meer weten over hoe wij ondernemers helpen om weer ondernemer te zijn? Laat je gegevens achter en ontvang meer informatie.',
        firstNameLabel: 'Voornaam',
        firstNamePlaceholder: 'Jouw voornaam',
        emailLabel: 'E-mailadres',
        emailPlaceholder: 'jouw@email.nl',
        submitButton: 'Houd mij op de hoogte',
        submitting: 'Even geduld...',
        successTitle: 'Bedankt voor je interesse!',
        successMessage: 'Check je inbox voor meer informatie van Danny Laban.',
      },
      cta: {
        question: 'Klaar om aan de slag te gaan?',
        contact: 'Contact',
        requestQuote: 'Offerte Aanvragen',
      },
    },
    aboutUs: {
      title: 'Over YOPEX',
      intro: 'YOPEX is jouw partner in complete operationele ontzorging. Van warehousing en fulfilment tot supply chain management en klantenservice - wij regelen het allemaal. Met één aanspreekpunt, maximale flexibiliteit en bewezen expertise help je jouw bedrijf schaalbaar groeien.',
      mission: {
        title: 'Onze Missie',
        content: 'Wij geloven in het volledig ontzorgen van onze klanten. Door alle operationele processen uit handen te nemen, kunnen ondernemers zich richten op wat echt belangrijk is: hun bedrijf laten groeien en innoveren.',
      },
      vision: {
        title: 'Onze Visie',
        content: 'We streven naar een toekomst waarin bedrijven zich geen zorgen hoeven te maken over logistieke complexiteit. Door slimme automatisering, datagedreven beslissingen en persoonlijke service bouwen we aan langdurige partnerships.',
      },
      values: {
        title: 'Onze Waarden',
        reliability: 'Betrouwbaarheid',
        reliabilityDesc: 'We doen wat we beloven en zijn er wanneer je ons nodig hebt.',
        flexibility: 'Flexibiliteit',
        flexibilityDesc: 'We passen ons aan jouw behoeften en groeien mee met je bedrijf.',
        innovation: 'Innovatie',
        innovationDesc: 'We blijven investeren in nieuwe technologieën en verbeteringen.',
        partnership: 'Partnerschap',
        partnershipDesc: 'We denken mee, adviseren proactief en zijn een verlengstuk van jouw team.',
      },
      cta: {
        question: 'Benieuwd wat we voor jou kunnen betekenen?',
        contact: 'Contact',
        requestQuote: 'Offerte Aanvragen',
      },
    },
    contact: {
      title: 'Neem Contact Op',
      subtitle: 'We helpen je graag verder',
      form: {
        name: 'Naam',
        email: 'E-mail',
        phone: 'Telefoonnummer',
        message: 'Bericht',
        submit: 'Verstuur Bericht',
        sending: 'Verzenden...',
        success: 'Bericht succesvol verzonden!',
        error: 'Er is iets misgegaan. Probeer het opnieuw.',
      },
      info: {
        title: 'Contactinformatie',
        address: 'Adres',
        addressLine1: 'YOPEX Logistics',
        addressLine2: 'Rotterdam, Nederland',
        phone: 'Telefoon',
        email: 'E-mail',
      },
    },
    quote: {
      title: 'Offerte Aanvragen',
      subtitle: 'Vertel ons over jouw project',
      steps: {
        personal: 'Persoonlijke Informatie',
        service: 'Diensten Selecteren',
        details: 'Aanvullende Details',
      },
      personalInfo: {
        title: 'Persoonlijke Informatie',
        companyName: 'Bedrijfsnaam',
        contactPerson: 'Contactpersoon',
        email: 'E-mailadres',
        phone: 'Telefoonnummer',
      },
      serviceSelection: {
        title: 'Welke diensten zijn voor jou interessant?',
        warehousing: 'Warehousing',
        fulfilment: 'Fulfilment',
        supplyChain: 'Supply Chain Management',
        luchtvracht: 'Luchtvracht',
        zeevracht: 'Zeevracht',
        customerService: 'Customer Service',
      },
      additionalInfo: {
        title: 'Aanvullende Informatie',
        description: 'Beschrijving van jouw project',
        timeline: 'Gewenste startdatum',
        budget: 'Geschat budget',
        budgetOptions: {
          below10k: 'Minder dan €10.000',
          between10k50k: '€10.000 - €50.000',
          between50k100k: '€50.000 - €100.000',
          above100k: 'Meer dan €100.000',
          unknown: 'Weet ik nog niet',
        },
      },
      navigation: {
        back: 'Vorige',
        next: 'Volgende',
        submit: 'Verstuur Aanvraag',
        submitting: 'Verzenden...',
      },
      success: {
        title: 'Aanvraag Succesvol Verzonden!',
        message: 'We nemen zo snel mogelijk contact met je op.',
        backToHome: 'Terug naar Home',
      },
      error: {
        fillRequired: 'Vul alle verplichte velden in',
        selectService: 'Selecteer minimaal één dienst',
        submitError: 'Er is iets misgegaan. Probeer het opnieuw.',
      },
    },
    services: {
      backToHome: 'Terug naar home',
      contact: 'Contact',
      requestQuote: 'Offerte Aanvragen',
      comingSoon: 'inhoud volgt nog',
      warehousing: {
        title: 'Warehousing',
        description: 'Professionele opslagoplossingen voor jouw producten',
      },
      fulfilment: {
        title: 'Fulfilment',
        description: 'Complete order afhandeling van A tot Z',
      },
      supplyChain: {
        title: 'Supply Chain',
        description: 'Optimaliseer jouw volledige supply chain',
      },
      luchtvracht: {
        title: 'Luchtvracht',
        description: 'Snelle en betrouwbare luchtvracht services',
        subtitle: 'Snel en betrouwbaar: jouw luchtvracht van A tot Z',
        intro1: 'Met luchtvracht zorg je ervoor dat jouw producten snel en veilig ter plaatse komen - ideaal voor tijdkritische zendingen of seizoensgebonden pieken.',
        intro2: 'Bij YOPEX regelen we het complete proces: van afhandeling bij het vliegveld tot opslag in ons warehouse en verzending naar de eindklant.',
        highlight: 'Snelheid, betrouwbaarheid en volledige integratie met warehousing en fulfilment',
        section1Title: 'Zo werkt onze luchtvracht',
        section1Intro: 'We organiseren het hele proces, zodat jij je kunt focussen op je bedrijf:',
        feature1Title: 'Afhandeling op het vliegveld',
        feature1Desc: 'Wij regelen douane, documenten en ontvangst van je luchtvracht',
        feature2Title: 'Transport naar ons warehouse',
        feature2Desc: 'Snelle en veilige overslag naar onze locatie',
        feature3Title: 'Inbound processing',
        feature3Desc: 'Controle, registratie en opslag van je producten',
        feature4Title: 'Fulfilment integratie',
        feature4Desc: 'Direct klaar voor orderverwerking en uitlevering',
        feature5Title: 'Real-time tracking',
        feature5Desc: 'Volledige zichtbaarheid van je zending vanaf aankomst',
        feature6Title: 'Flexibele oplossingen',
        feature6Desc: 'Van kleine express zendingen tot grote pallets',
        section1Outro: 'Geen gedoe met verschillende partijen - wij regelen alles voor je.',
        section2Title: 'Voor wie is luchtvracht interessant?',
        section2Intro: 'Luchtvracht is de ideale oplossing wanneer snelheid en betrouwbaarheid voorop staan:',
        audience1Title: 'Tijdkritische zendingen',
        audience1Desc: 'Product launches, vervangende onderdelen of urgente aanvullingen',
        audience2Title: 'Sneldraaiende producten',
        audience2Desc: 'Voorkom voorraadproblemen met snelle bijlevering',
        audience3Title: 'Seizoenspieken',
        audience3Desc: 'Extra voorraad snel beschikbaar tijdens drukke periodes',
        audience4Title: 'Waardevolle producten',
        audience4Desc: 'Kortere doorlooptijd betekent minder risico en kapitaalbeslag',
        audience5Title: 'Test markets',
        audience5Desc: 'Snel kleine volumes leveren om nieuwe markten te testen',
        section2Outro: 'Onze ervaring in warehousing en fulfilment maakt het mogelijk om direct na aankomst operationeel te zijn.',
        section3Title: 'Van fabriek tot eindklant',
        section3Intro: 'We bieden een complete door-to-door oplossing:',
        chainTitle: 'De complete keten',
        chain1: 'Fabriek',
        chain2: 'Luchtvracht',
        chain3: 'Warehouse',
        chain4: 'Fulfilment',
        chain5: 'Eindklant',
        section3Outro: 'Geen gedoe met tussenstappen - wij zorgen voor een naadloze overgang tussen alle fases.',
        section4Title: 'Tips voor optimaal gebruik',
        section4Intro: 'Maak het maximale uit luchtvracht:',
        advice1Title: 'Plan vooruit',
        advice1Desc: 'Informeer ons tijdig over verwachte aankomsten voor optimale planning',
        advice2Title: 'Consolideer waar mogelijk',
        advice2Desc: 'Combineer meerdere producten in één zending voor kostenbesparing',
        advice3Title: 'Denk aan documentatie',
        advice3Desc: 'Complete papieren versnellen douaneafhandeling aanzienlijk',
        advice4Title: 'Koppel aan voorraadplanning',
        advice4Desc: 'Gebruik snelle luchtvracht tactisch binnen je bredere supply chain strategie',
        section4Outro: 'Onze supply chain experts denken graag met je mee over de beste aanpak.',
        section5Title: 'Waarom luchtvracht via YOPEX?',
        section5Intro: 'Wij combineren snelheid met volledige operationele ontzorging:',
        value1Title: 'Eén aanspreekpunt',
        value1Desc: 'Van vliegveld tot eindklant - alles onder één dak',
        value2Title: 'Direct operationeel',
        value2Desc: 'Naadloze integratie met onze warehouse en fulfilment diensten',
        value3Title: 'Ervaren team',
        value3Desc: 'Jarenlange expertise in internationale logistiek en e-commerce',
        ctaTitle: 'Benieuwd naar de mogelijkheden?',
        ctaDescription: 'Neem contact op om te bespreken hoe luchtvracht jouw supply chain kan versterken.',
      },
      zeevracht: {
        title: 'Zeevracht',
        description: 'Kosteneffectieve zeevracht oplossingen',
        subtitle: 'Betrouwbaar en schaalbaar: containers naar jouw warehouse',
        intro1: 'Zeevracht is de meest kosteneffectieve manier om grotere volumes uit Azië of andere continenten te importeren. Perfect voor wie structureel wil groeien zonder zich zorgen te maken over opslag en distributie.',
        intro2: 'Bij YOPEX regelen we de complete keten: van containerontvangst in de haven tot fulfilment-ready opslag in ons warehouse.',
        highlight: 'Van haven naar klant - zonder gedoe',
        section1Title: 'Onze zeevracht dienstverlening',
        section1Intro: 'We nemen het complete proces uit handen:',
        feature1Title: 'Container afhandeling',
        feature1Desc: 'Douane, documenten en ontvangst van FCL en LCL containers',
        feature2Title: 'Transport naar warehouse',
        feature2Desc: 'Directe overslag naar onze opslaglocatie',
        feature3Title: 'Uitladen & controle',
        feature3Desc: 'Professionele lossing en kwaliteitscontrole van je goederen',
        feature4Title: 'Opslag & beheer',
        feature4Desc: 'Efficiënte warehousing met real-time voorraadzicht',
        feature5Title: 'Fulfilment prep',
        feature5Desc: 'Labeling, bundeling en klaarmaken voor directe orderverwerking',
        feature6Title: 'Flexibele schaalgrootte',
        feature6Desc: 'Van enkele pallets (LCL) tot volledige containers (FCL)',
        section1Outro: 'Eén aanspreekpunt voor je complete supply chain - van aankomst haven tot levering bij de eindklant.',
        section2Title: 'Voor wie is zeevracht interessant?',
        section2Intro: 'Zeevracht is ideaal wanneer volume en kostprijs belangrijker zijn dan snelheid:',
        audience1Title: 'Eerste import',
        audience1Desc: 'Begin met kleinere LCL volumes en schaal op naar FCL',
        audience2Title: 'E-commerce merken',
        audience2Desc: 'Bouw voorraad op en laat ons de fulfilment verzorgen',
        audience3Title: 'Pallet- en containervracht',
        audience3Desc: 'Optimale kostprijs voor grotere hoeveelheden',
        audience4Title: 'Strategische voorraadopbouw',
        audience4Desc: 'Plan vooruit en profiteer van schaalvoordelen',
        audience5Title: 'Productontwikkeling',
        audience5Desc: 'Importeer samples of eerste productiebatch kosteneffectief',
        section2Outro: 'We begeleiden zowel starters als ervaren importeurs met praktisch advies en flexibele oplossingen.',
        section3Title: 'Van container tot klant',
        section3Intro: 'De complete keten - naadloos geïntegreerd:',
        chainTitle: 'Het proces',
        chain1: 'Container aankomst',
        chain2: 'Uitladen',
        chain3: 'Controle',
        chain4: 'Fulfilment prep',
        chain5: 'Klaar voor orders',
        section3Outro: 'Door onze gecombineerde warehousing en fulfilment expertise ben je direct operationeel na aankomst.',
        section4Title: 'Tips voor succesvol importeren',
        section4Intro: 'Zo haal je het maximale uit zeevracht:',
        advice1Title: 'Plan doorlooptijd realistisch',
        advice1Desc: 'Reken op 4-8 weken voor Azië, afhankelijk van bestemming',
        advice2Title: 'Overweeg LCL voor test orders',
        advice2Desc: 'Begin klein en schaal op naar FCL wanneer volumes groeien',
        advice3Title: 'Documentatie op orde',
        advice3Desc: 'Goede papieren voorkomen vertragingen in douane-afhandeling',
        advice4Title: 'Werk met forecasting',
        advice4Desc: 'Plan meerdere zendingen voor constante voorraad beschikbaarheid',
        section4Outro: 'Onze supply chain specialisten helpen je graag met planning en optimalisatie.',
        section5Title: 'Waarom zeevracht via YOPEX?',
        section5Intro: 'We ontzorgen volledig - van haven tot eindklant:',
        value1Title: 'Totaaloplossing',
        value1Desc: 'Haven, warehouse, fulfilment en customer service onder één dak',
        value2Title: 'Direct operationeel',
        value2Desc: 'Na aankomst direct klaar voor verkoop - zonder extra handelingen',
        value3Title: 'Schaalbaar mee groeien',
        value3Desc: 'Van LCL starter tot meerdere FCL containers per maand',
        ctaTitle: 'Klaar om te importeren?',
        ctaDescription: 'Neem contact op en ontdek hoe zeevracht jouw groei kan versnellen.',
      },
      customerService: {
        title: 'Customer Service',
        description: 'Professionele klantenservice voor jouw klanten',
      },
    },
    whyYOPEX: {
      title: 'Waarom YOPEX?',
      subtitle: 'Wij nemen de logistieke operatie over, zodat jij de vrijheid hebt om jouw bedrijf te laten groeien',
      intro1: 'Ondernemen hoort te gaan over groei, innovatie en commerciële vooruitgang. Niet over het blussen van dagelijkse brandjes. Toch ziet de werkelijkheid er voor veel ondernemers anders uit. De agenda raakt vol met operationele activiteiten: orders verwerken, voorraad bewaken, klanten te woord staan, problemen oplossen, transport regelen, personeel zoeken, systemen bijhouden. Voor je het weet werk je lange dagen van twaalf tot vijftien uur, terwijl de benodigde tijd voor strategie, marketing en ontwikkeling steeds verder naar de achtergrond verdwijnt.',
      highlight: 'Dit is geen uitzondering — het is de dagelijkse realiteit van een groot deel van de markt. Uit recent onderzoek blijkt dat ruim 40% van de ondernemers structureel te weinig tijd heeft om zich op groei te richten. Daarnaast geeft bijna 60% aan dat interne processen de schaalbaarheid van hun bedrijf remmen. De operationele druk kost tijd, energie en uiteindelijk omzet.',
      intro2: 'YOPEX is ontstaan om precies dát te veranderen. Wij creëren ruimte. Ruimte om te groeien. Ruimte om te ontwikkelen. Ruimte om weer ondernemer te zijn.',
      section1Title: 'Meer dan alleen logistiek',
      section1Text1: 'Wij zijn een logistiek dienstverlener die veel verder gaat dan opslag, fulfilment en transport alleen. Wanneer wij de logistiek en operationele processen volledig overnemen, ontstaat rust in jouw organisatie. Geen personeelsuitdagingen, geen voorraadstress, geen dagelijkse operationele onderbrekingen — jij kunt je weer richten op marketing, verkoop en productontwikkeling.',
      section1Text2: 'Bedrijven die hun logistiek uitbesteden groeien aantoonbaar sneller, omdat elke minuut die vrijkomt opnieuw kan worden geïnvesteerd in omzet en strategische groei.',
      section2Title: 'Jouw voordeel op een rij',
      benefit1Title: 'Meer focus op groei',
      benefit1Desc: 'Besteed je tijd aan strategie, verkoop en marketing in plaats van aan operationele brandjes.',
      benefit2Title: 'Tijd terugwinnen',
      benefit2Desc: 'Geen twaalf tot vijftien uur werkdagen meer aan operationele taken die je energie kosten.',
      benefit3Title: 'Geen personeelsstress',
      benefit3Desc: 'Geen gedoe met werving, ziekte, verloop of capaciteitsplanning in je warehouse.',
      benefit4Title: 'Professionele uitvoering',
      benefit4Desc: 'Gespecialiseerd team met ervaring, systemen en processen die je zelf jaren zou moeten opbouwen.',
      benefit5Title: 'Flexibel schaalbaar',
      benefit5Desc: 'Groei zonder investeringen in panden, apparatuur of extra personeel. Wij schalen mee.',
      benefit6Title: 'Proactieve partner',
      benefit6Desc: 'Wij denken mee, signaleren kansen en lossen problemen op voordat ze je bereiken.',
      section3Title: 'Een vaste operational accountmanager als aanspreekpunt',
      section3Text1: 'YOPEX werkt niet vóór jou, maar mét jou. Als verlengstuk van jouw bedrijf. Daarom krijg je bij ons één vaste operational accountmanager als centraal aanspreekpunt. Deze persoon bewaakt de lijntjes, communiceert met alle interne afdelingen binnen YOPEX en zorgt dat jouw operatie in beweging blijft zonder dat jij hoeft bij te sturen.',
      section3Text2: 'Wij signaleren dreigende voorraadtekorten, adviseren over inkoopmomenten, analyseren data uit het WMS en lossen operationele uitdagingen op voordat ze je bereiken. Jij krijgt inzicht, wij nemen het werk uit handen.',
      section3Highlight: 'Zo ontstaat ruimte. Échte ruimte. Meer tijd voor sales. Meer energie om te bouwen. Meer ruimte om te groeien.',
      section4Title: 'YOPEX in één zin?',
      section4Text: 'Wij nemen de logistieke operatie over, zodat jij de vrijheid hebt om jouw bedrijf te laten groeien.',
      value1: 'Professioneel',
      value1Desc: 'Ervaring en expertise',
      value2: 'Warm',
      value2Desc: 'Persoonlijke benadering',
      value3: 'Betrouwbaar',
      value3Desc: 'Altijd op je kunnen rekenen',
      closingText: 'Een partner die meebeweegt, vooruitdenkt en ontzorgt — precies wanneer jij dat nodig hebt.',
    },
    analytics: {
      title: 'Analytics Dashboard',
      loading: 'Analytics laden...',
      error: 'Fout bij laden van analytics',
      overview: {
        title: 'Overzicht',
        totalViews: 'Totaal Bezoekers',
        totalSubmissions: 'Offertes',
        conversionRate: 'Conversie',
        avgScore: 'Gem. Score',
      },
      topPages: {
        title: 'Populairste Pagina\'s',
        page: 'Pagina',
        views: 'Bezoekers',
      },
      recentLeads: {
        title: 'Recente Leads',
        company: 'Bedrijf',
        services: 'Diensten',
        score: 'Score',
        date: 'Datum',
        noLeads: 'Nog geen leads',
      },
    },
    footer: {
      rights: 'Alle rechten voorbehouden.',
      privacyPolicy: 'Privacybeleid',
    },
    privacy: {
      title: 'Privacybeleid',
      lastUpdated: 'Laatst bijgewerkt',
      section1: {
        title: '1. Wie zijn wij?',
        intro: 'YOPEX is verantwoordelijk voor de verwerking van jouw persoonsgegevens. Onze contactgegevens zijn:',
        company: 'Bedrijfsnaam',
        website: 'Website',
        email: 'E-mailadres',
        contact: 'Contactpersoon',
      },
      section2: {
        title: '2. Welke gegevens verzamelen wij?',
        intro: 'Wanneer je je inschrijft voor onze nieuwsbrief of updates, verzamelen wij de volgende gegevens:',
        firstName: 'Voornaam',
        firstNameDesc: 'Om je persoonlijk aan te kunnen spreken in onze communicatie',
        email: 'E-mailadres',
        emailDesc: 'Om je informatie te kunnen sturen over YOPEX diensten en ontwikkelingen',
        ipAddress: 'IP-adres',
        ipAddressDesc: 'Voor beveiligingsdoeleinden en om je toestemming te kunnen bewijzen',
        timestamp: 'Inschrijftijdstip',
        timestampDesc: 'Om vast te leggen wanneer je toestemming hebt gegeven',
      },
      section3: {
        title: '3. Waarom verwerken wij jouw gegevens?',
        purpose: 'Wij gebruiken jouw gegevens uitsluitend om je te informeren over YOPEX diensten, ontwikkelingen en nieuws. Je ontvangt alleen relevante updates waar je expliciet toestemming voor hebt gegeven.',
        legal: 'De wettelijke grondslag voor deze verwerking is jouw uitdrukkelijke toestemming (AVG artikel 6, lid 1, sub a).',
      },
      section4: {
        title: '4. Hoe lang bewaren wij jouw gegevens?',
        content: 'Wij bewaren jouw gegevens tot maximaal 2 jaar na je laatste contact met ons, of totdat je je uitschrijft voor onze communicatie. Na deze periode worden jouw gegevens automatisch verwijderd uit onze systemen.',
      },
      section5: {
        title: '5. Wat zijn jouw rechten?',
        intro: 'Je hebt de volgende rechten met betrekking tot jouw persoonsgegevens:',
        right1: 'Recht op inzage',
        right1Desc: 'Je kunt opvragen welke gegevens we van je bewaren',
        right2: 'Recht op correctie',
        right2Desc: 'Je kunt vragen om onjuiste gegevens te corrigeren',
        right3: 'Recht op verwijdering',
        right3Desc: 'Je kunt vragen om je gegevens te verwijderen',
        right4: 'Recht op beperking',
        right4Desc: 'Je kunt vragen om de verwerking van je gegevens te beperken',
        right5: 'Recht van bezwaar',
        right5Desc: 'Je kunt bezwaar maken tegen de verwerking van je gegevens',
        contact: 'Om deze rechten uit te oefenen, kun je contact met ons opnemen via info@yopex.eu. We zullen binnen 30 dagen op je verzoek reageren.',
      },
      section6: {
        title: '6. Uitschrijven',
        content: 'Je kunt je op elk moment uitschrijven voor onze communicatie. Dit kun je doen via de uitschrijflink onderaan elke e-mail die je van ons ontvangt. Na uitschrijving ontvang je geen verdere e-mails meer van ons, tenzij je je opnieuw inschrijft.',
        complaint: 'Als je een klacht hebt over hoe wij met jouw gegevens omgaan, kun je contact met ons opnemen. Je hebt ook het recht om een klacht in te dienen bij de Autoriteit Persoonsgegevens.',
      },
      section7: {
        title: '7. Beveiliging',
        content: 'Wij nemen passende technische en organisatorische maatregelen om jouw persoonsgegevens te beschermen tegen verlies of onrechtmatige verwerking. Jouw gegevens worden beveiligd opgeslagen en alleen toegankelijk voor geauthoriseerde medewerkers.',
      },
      section8: {
        title: '8. Wijzigingen in dit privacybeleid',
        content: 'Wij kunnen dit privacybeleid van tijd tot tijd aanpassen. De meest recente versie vind je altijd op deze pagina. We raden je aan om regelmatig dit privacybeleid te raadplegen om op de hoogte te blijven van eventuele wijzigingen.',
      },
    },
    unsubscribe: {
      title: 'Uitschrijven',
      processing: 'Bezig met uitschrijven...',
      success: 'Je bent succesvol uitgeschreven voor onze e-mails. Je ontvangt geen verdere berichten meer van ons.',
      error: 'Er is een fout opgetreden bij het uitschrijven. Probeer het opnieuw of neem contact met ons op via info@yopex.eu',
      alreadyUnsubscribed: 'Je bent al uitgeschreven voor onze e-mails.',
      resubscribe: 'Wil je je opnieuw inschrijven? Ga naar de homepagina.',
      goHome: 'Ga naar homepagina',
    },
    consent: {
      checkbox: 'Ja, ik wil informatie ontvangen over YOPEX diensten en ontwikkelingen per e-mail',
      privacyLink: 'Je kunt je op elk moment uitschrijven. Bekijk ons',
      required: 'Je moet toestemming geven om door te gaan',
    },
  },
  en: {
    nav: {
      home: 'Home',
      aboutUs: 'About Us',
      whyYOPEX: 'Why YOPEX',
      howWeWork: 'How We Work',
      services: 'Services',
      contact: 'Contact',
      requestQuote: 'Request Quote',
    },
    home: {
      hero: {
        title: 'YOPEX organizes your complete operation.',
        description: 'From logistics and fulfilment to supply chain and customer service: we provide complete support and think actively with you. One partner, one point of contact, maximum peace of mind and scalable growth.',
        moreInfo: 'Want to know more about who we are and what we stand for?',
        aboutUs: 'About Us',
      },
      motto: 'We create space. Space to grow, space to develop, space to be an entrepreneur again.',
      services: {
        title: 'Our Services',
        subtitle: 'Discover how we can support your business',
        warehousing: 'Warehousing',
        fulfilment: 'Fulfilment',
        supplyChain: 'Supply Chain',
        luchtvracht: 'Air Freight',
        zeevracht: 'Sea Freight',
        customerService: 'Customer Service',
      },
      newsletter: {
        title: 'Stay Informed',
        description: 'YOPEX is at the beginning of a new journey. Want to learn more about how we help entrepreneurs be entrepreneurs again? Leave your details and receive more information.',
        firstNameLabel: 'First Name',
        firstNamePlaceholder: 'Your first name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'your@email.com',
        submitButton: 'Keep me informed',
        submitting: 'Please wait...',
        successTitle: 'Thank you for your interest!',
        successMessage: 'Check your inbox for more information from Danny Laban.',
      },
      cta: {
        question: 'Ready to get started?',
        contact: 'Contact',
        requestQuote: 'Request Quote',
      },
    },
    aboutUs: {
      title: 'About YOPEX',
      intro: 'YOPEX is your partner in complete operational support. From warehousing and fulfilment to supply chain management and customer service - we handle it all. With one point of contact, maximum flexibility and proven expertise, we help your business grow scalably.',
      mission: {
        title: 'Our Mission',
        content: 'We believe in completely relieving our customers. By taking all operational processes off their hands, entrepreneurs can focus on what really matters: growing and innovating their business.',
      },
      vision: {
        title: 'Our Vision',
        content: 'We strive for a future where businesses don\'t have to worry about logistical complexity. Through smart automation, data-driven decisions and personal service, we build long-term partnerships.',
      },
      values: {
        title: 'Our Values',
        reliability: 'Reliability',
        reliabilityDesc: 'We do what we promise and are there when you need us.',
        flexibility: 'Flexibility',
        flexibilityDesc: 'We adapt to your needs and grow with your business.',
        innovation: 'Innovation',
        innovationDesc: 'We continue to invest in new technologies and improvements.',
        partnership: 'Partnership',
        partnershipDesc: 'We think along, advise proactively and are an extension of your team.',
      },
      cta: {
        question: 'Curious what we can do for you?',
        contact: 'Contact',
        requestQuote: 'Request Quote',
      },
    },
    contact: {
      title: 'Get In Touch',
      subtitle: 'We\'re happy to help',
      form: {
        name: 'Name',
        email: 'Email',
        phone: 'Phone Number',
        message: 'Message',
        submit: 'Send Message',
        sending: 'Sending...',
        success: 'Message sent successfully!',
        error: 'Something went wrong. Please try again.',
      },
      info: {
        title: 'Contact Information',
        address: 'Address',
        addressLine1: 'YOPEX Logistics',
        addressLine2: 'Rotterdam, Netherlands',
        phone: 'Phone',
        email: 'Email',
      },
    },
    quote: {
      title: 'Request Quote',
      subtitle: 'Tell us about your project',
      steps: {
        personal: 'Personal Information',
        service: 'Select Services',
        details: 'Additional Details',
      },
      personalInfo: {
        title: 'Personal Information',
        companyName: 'Company Name',
        contactPerson: 'Contact Person',
        email: 'Email Address',
        phone: 'Phone Number',
      },
      serviceSelection: {
        title: 'Which services are you interested in?',
        warehousing: 'Warehousing',
        fulfilment: 'Fulfilment',
        supplyChain: 'Supply Chain Management',
        luchtvracht: 'Air Freight',
        zeevracht: 'Sea Freight',
        customerService: 'Customer Service',
      },
      additionalInfo: {
        title: 'Additional Information',
        description: 'Description of your project',
        timeline: 'Desired start date',
        budget: 'Estimated budget',
        budgetOptions: {
          below10k: 'Less than €10,000',
          between10k50k: '€10,000 - €50,000',
          between50k100k: '€50,000 - €100,000',
          above100k: 'More than €100,000',
          unknown: 'Not sure yet',
        },
      },
      navigation: {
        back: 'Previous',
        next: 'Next',
        submit: 'Submit Request',
        submitting: 'Submitting...',
      },
      success: {
        title: 'Request Successfully Submitted!',
        message: 'We\'ll get back to you as soon as possible.',
        backToHome: 'Back to Home',
      },
      error: {
        fillRequired: 'Please fill in all required fields',
        selectService: 'Please select at least one service',
        submitError: 'Something went wrong. Please try again.',
      },
    },
    services: {
      backToHome: 'Back to home',
      contact: 'Contact',
      requestQuote: 'Request Quote',
      comingSoon: 'content coming soon',
      warehousing: {
        title: 'Warehousing',
        description: 'Professional storage solutions for your products',
      },
      fulfilment: {
        title: 'Fulfilment',
        description: 'Complete order processing from A to Z',
      },
      supplyChain: {
        title: 'Supply Chain',
        description: 'Optimize your complete supply chain',
      },
      luchtvracht: {
        title: 'Air Freight',
        description: 'Fast and reliable air freight services',
        subtitle: 'Fast and reliable: your air freight from A to Z',
        intro1: 'With air freight, you ensure your products arrive quickly and safely - ideal for time-critical shipments or seasonal peaks.',
        intro2: 'At YOPEX, we handle the complete process: from airport handling to storage in our warehouse and shipment to the end customer.',
        highlight: 'Speed, reliability and full integration with warehousing and fulfilment',
        section1Title: 'How our air freight works',
        section1Intro: 'We organize the entire process so you can focus on your business:',
        feature1Title: 'Airport handling',
        feature1Desc: 'We arrange customs, documents and receipt of your air freight',
        feature2Title: 'Transport to our warehouse',
        feature2Desc: 'Fast and secure transfer to our facility',
        feature3Title: 'Inbound processing',
        feature3Desc: 'Inspection, registration and storage of your products',
        feature4Title: 'Fulfilment integration',
        feature4Desc: 'Immediately ready for order processing and delivery',
        feature5Title: 'Real-time tracking',
        feature5Desc: 'Complete visibility of your shipment from arrival',
        feature6Title: 'Flexible solutions',
        feature6Desc: 'From small express shipments to large pallets',
        section1Outro: 'No hassle with different parties - we arrange everything for you.',
        section2Title: 'Who is air freight interesting for?',
        section2Intro: 'Air freight is the ideal solution when speed and reliability are paramount:',
        audience1Title: 'Time-critical shipments',
        audience1Desc: 'Product launches, spare parts or urgent replenishments',
        audience2Title: 'Fast-moving products',
        audience2Desc: 'Prevent stock issues with rapid resupply',
        audience3Title: 'Seasonal peaks',
        audience3Desc: 'Extra inventory quickly available during busy periods',
        audience4Title: 'Valuable products',
        audience4Desc: 'Shorter lead time means less risk and capital commitment',
        audience5Title: 'Test markets',
        audience5Desc: 'Quickly deliver small volumes to test new markets',
        section2Outro: 'Our experience in warehousing and fulfilment enables immediate operation upon arrival.',
        section3Title: 'From factory to end customer',
        section3Intro: 'We offer a complete door-to-door solution:',
        chainTitle: 'The complete chain',
        chain1: 'Factory',
        chain2: 'Air Freight',
        chain3: 'Warehouse',
        chain4: 'Fulfilment',
        chain5: 'End Customer',
        section3Outro: 'No hassle with intermediate steps - we ensure seamless transitions between all phases.',
        section4Title: 'Tips for optimal use',
        section4Intro: 'Make the most of air freight:',
        advice1Title: 'Plan ahead',
        advice1Desc: 'Inform us timely about expected arrivals for optimal planning',
        advice2Title: 'Consolidate where possible',
        advice2Desc: 'Combine multiple products in one shipment for cost savings',
        advice3Title: 'Think about documentation',
        advice3Desc: 'Complete paperwork significantly speeds up customs clearance',
        advice4Title: 'Link to inventory planning',
        advice4Desc: 'Use fast air freight tactically within your broader supply chain strategy',
        section4Outro: 'Our supply chain experts are happy to help you find the best approach.',
        section5Title: 'Why air freight through YOPEX?',
        section5Intro: 'We combine speed with complete operational support:',
        value1Title: 'Single point of contact',
        value1Desc: 'From airport to end customer - everything under one roof',
        value2Title: 'Immediately operational',
        value2Desc: 'Seamless integration with our warehouse and fulfilment services',
        value3Title: 'Experienced team',
        value3Desc: 'Years of expertise in international logistics and e-commerce',
        ctaTitle: 'Curious about the possibilities?',
        ctaDescription: 'Get in touch to discuss how air freight can strengthen your supply chain.',
      },
      zeevracht: {
        title: 'Sea Freight',
        description: 'Cost-effective sea freight solutions',
        subtitle: 'Reliable and scalable: containers to your warehouse',
        intro1: 'Sea freight is the most cost-effective way to import larger volumes from Asia or other continents. Perfect for those looking to grow structurally without worrying about storage and distribution.',
        intro2: 'At YOPEX, we handle the complete chain: from container receipt at the port to fulfilment-ready storage in our warehouse.',
        highlight: 'From port to customer - without hassle',
        section1Title: 'Our sea freight services',
        section1Intro: 'We take the complete process off your hands:',
        feature1Title: 'Container handling',
        feature1Desc: 'Customs, documents and receipt of FCL and LCL containers',
        feature2Title: 'Transport to warehouse',
        feature2Desc: 'Direct transfer to our storage facility',
        feature3Title: 'Unloading & inspection',
        feature3Desc: 'Professional unloading and quality control of your goods',
        feature4Title: 'Storage & management',
        feature4Desc: 'Efficient warehousing with real-time inventory visibility',
        feature5Title: 'Fulfilment prep',
        feature5Desc: 'Labeling, bundling and preparation for immediate order processing',
        feature6Title: 'Flexible scale',
        feature6Desc: 'From pallets (LCL) to full containers (FCL)',
        section1Outro: 'One point of contact for your complete supply chain - from port arrival to delivery to end customer.',
        section2Title: 'Who is sea freight interesting for?',
        section2Intro: 'Sea freight is ideal when volume and cost are more important than speed:',
        audience1Title: 'First import',
        audience1Desc: 'Start with smaller LCL volumes and scale up to FCL',
        audience2Title: 'E-commerce brands',
        audience2Desc: 'Build inventory and let us handle fulfilment',
        audience3Title: 'Pallet and container freight',
        audience3Desc: 'Optimal cost per unit for larger quantities',
        audience4Title: 'Strategic inventory building',
        audience4Desc: 'Plan ahead and benefit from economies of scale',
        audience5Title: 'Product development',
        audience5Desc: 'Import samples or first production batch cost-effectively',
        section2Outro: 'We guide both starters and experienced importers with practical advice and flexible solutions.',
        section3Title: 'From container to customer',
        section3Intro: 'The complete chain - seamlessly integrated:',
        chainTitle: 'The process',
        chain1: 'Container Arrival',
        chain2: 'Unloading',
        chain3: 'Inspection',
        chain4: 'Fulfilment Prep',
        chain5: 'Ready for Orders',
        section3Outro: 'Through our combined warehousing and fulfilment expertise, you are immediately operational upon arrival.',
        section4Title: 'Tips for successful importing',
        section4Intro: 'Get the most out of sea freight:',
        advice1Title: 'Plan lead time realistically',
        advice1Desc: 'Count on 4-8 weeks from Asia, depending on destination',
        advice2Title: 'Consider LCL for test orders',
        advice2Desc: 'Start small and scale up to FCL as volumes grow',
        advice3Title: 'Get documentation in order',
        advice3Desc: 'Proper paperwork prevents delays in customs clearance',
        advice4Title: 'Work with forecasting',
        advice4Desc: 'Plan multiple shipments for constant inventory availability',
        section4Outro: 'Our supply chain specialists are happy to help with planning and optimization.',
        section5Title: 'Why sea freight through YOPEX?',
        section5Intro: 'We provide complete support - from port to end customer:',
        value1Title: 'Total solution',
        value1Desc: 'Port, warehouse, fulfilment and customer service under one roof',
        value2Title: 'Immediately operational',
        value2Desc: 'Ready for sale after arrival - without additional handling',
        value3Title: 'Scalable growth',
        value3Desc: 'From LCL starter to multiple FCL containers per month',
        ctaTitle: 'Ready to import?',
        ctaDescription: 'Get in touch and discover how sea freight can accelerate your growth.',
      },
      customerService: {
        title: 'Customer Service',
        description: 'Professional customer service for your clients',
      },
    },
    whyYOPEX: {
      title: 'Why YOPEX?',
      subtitle: 'We take over the logistics operation, giving you the freedom to grow your business',
      intro1: 'Entrepreneurship should be about growth, innovation and commercial progress. Not about putting out daily fires. Yet reality looks different for many entrepreneurs. Agendas become filled with operational activities: processing orders, monitoring inventory, dealing with customers, solving problems, arranging transport, finding staff, maintaining systems. Before you know it, you\'re working long days of twelve to fifteen hours, while time for strategy, marketing and development fades into the background.',
      highlight: 'This is not an exception — it\'s the daily reality for a large part of the market. Recent research shows that over 40% of entrepreneurs structurally lack time to focus on growth. Additionally, nearly 60% indicate that internal processes hinder their company\'s scalability. Operational pressure costs time, energy and ultimately revenue.',
      intro2: 'YOPEX was created to change exactly that. We create space. Space to grow. Space to develop. Space to be an entrepreneur again.',
      section1Title: 'More than just logistics',
      section1Text1: 'We are a logistics service provider that goes far beyond storage, fulfillment and transport alone. When we completely take over logistics and operational processes, peace emerges in your organization. No personnel challenges, no inventory stress, no daily operational interruptions — you can focus again on marketing, sales and product development.',
      section1Text2: 'Companies that outsource their logistics demonstrably grow faster, because every minute that becomes available can be reinvested in revenue and strategic growth.',
      section2Title: 'Your advantages at a glance',
      benefit1Title: 'More focus on growth',
      benefit1Desc: 'Spend your time on strategy, sales and marketing instead of operational fires.',
      benefit2Title: 'Reclaim your time',
      benefit2Desc: 'No more twelve to fifteen hour work days on operational tasks that drain your energy.',
      benefit3Title: 'No personnel stress',
      benefit3Desc: 'No hassle with recruitment, illness, turnover or capacity planning in your warehouse.',
      benefit4Title: 'Professional execution',
      benefit4Desc: 'Specialized team with experience, systems and processes that would take you years to build yourself.',
      benefit5Title: 'Flexibly scalable',
      benefit5Desc: 'Grow without investments in buildings, equipment or additional personnel. We scale with you.',
      benefit6Title: 'Proactive partner',
      benefit6Desc: 'We think along, identify opportunities and solve problems before they reach you.',
      section3Title: 'A dedicated operational account manager as your point of contact',
      section3Text1: 'YOPEX doesn\'t work for you, but with you. As an extension of your company. That\'s why you get one dedicated operational account manager as your central point of contact. This person maintains the lines, communicates with all internal departments within YOPEX and ensures your operation keeps moving without you having to intervene.',
      section3Text2: 'We signal impending inventory shortages, advise on purchasing moments, analyze data from the WMS and solve operational challenges before they reach you. You get insights, we take the work off your hands.',
      section3Highlight: 'This creates space. Real space. More time for sales. More energy to build. More room to grow.',
      section4Title: 'YOPEX in one sentence?',
      section4Text: 'We take over the logistics operation, giving you the freedom to grow your business.',
      value1: 'Professional',
      value1Desc: 'Experience and expertise',
      value2: 'Warm',
      value2Desc: 'Personal approach',
      value3: 'Reliable',
      value3Desc: 'Always able to count on us',
      closingText: 'A partner that moves with you, thinks ahead and provides peace of mind — exactly when you need it.',
    },
    analytics: {
      title: 'Analytics Dashboard',
      loading: 'Loading analytics...',
      error: 'Error loading analytics',
      overview: {
        title: 'Overview',
        totalViews: 'Total Views',
        totalSubmissions: 'Quotes',
        conversionRate: 'Conversion',
        avgScore: 'Avg. Score',
      },
      topPages: {
        title: 'Most Popular Pages',
        page: 'Page',
        views: 'Views',
      },
      recentLeads: {
        title: 'Recent Leads',
        company: 'Company',
        services: 'Services',
        score: 'Score',
        date: 'Date',
        noLeads: 'No leads yet',
      },
    },
    footer: {
      rights: 'All rights reserved.',
      privacyPolicy: 'Privacy Policy',
    },
    privacy: {
      title: 'Privacy Policy',
      lastUpdated: 'Last updated',
      section1: {
        title: '1. Who are we?',
        intro: 'YOPEX is responsible for processing your personal data. Our contact details are:',
        company: 'Company name',
        website: 'Website',
        email: 'Email address',
        contact: 'Contact person',
      },
      section2: {
        title: '2. What data do we collect?',
        intro: 'When you sign up for our newsletter or updates, we collect the following information:',
        firstName: 'First name',
        firstNameDesc: 'To address you personally in our communications',
        email: 'Email address',
        emailDesc: 'To send you information about YOPEX services and developments',
        ipAddress: 'IP address',
        ipAddressDesc: 'For security purposes and to prove your consent',
        timestamp: 'Subscription timestamp',
        timestampDesc: 'To record when you gave consent',
      },
      section3: {
        title: '3. Why do we process your data?',
        purpose: 'We use your data solely to inform you about YOPEX services, developments, and news. You will only receive relevant updates for which you have explicitly given consent.',
        legal: 'The legal basis for this processing is your explicit consent (GDPR Article 6(1)(a)).',
      },
      section4: {
        title: '4. How long do we keep your data?',
        content: 'We keep your data for a maximum of 2 years after your last contact with us, or until you unsubscribe from our communications. After this period, your data will be automatically deleted from our systems.',
      },
      section5: {
        title: '5. What are your rights?',
        intro: 'You have the following rights regarding your personal data:',
        right1: 'Right of access',
        right1Desc: 'You can request what data we keep about you',
        right2: 'Right to rectification',
        right2Desc: 'You can request correction of incorrect data',
        right3: 'Right to erasure',
        right3Desc: 'You can request deletion of your data',
        right4: 'Right to restriction',
        right4Desc: 'You can request restriction of the processing of your data',
        right5: 'Right to object',
        right5Desc: 'You can object to the processing of your data',
        contact: 'To exercise these rights, you can contact us at info@yopex.eu. We will respond to your request within 30 days.',
      },
      section6: {
        title: '6. Unsubscribe',
        content: 'You can unsubscribe from our communications at any time. You can do this via the unsubscribe link at the bottom of every email you receive from us. After unsubscribing, you will no longer receive emails from us, unless you sign up again.',
        complaint: 'If you have a complaint about how we handle your data, you can contact us. You also have the right to file a complaint with the Dutch Data Protection Authority.',
      },
      section7: {
        title: '7. Security',
        content: 'We take appropriate technical and organizational measures to protect your personal data against loss or unlawful processing. Your data is stored securely and only accessible to authorized personnel.',
      },
      section8: {
        title: '8. Changes to this privacy policy',
        content: 'We may update this privacy policy from time to time. The most recent version can always be found on this page. We recommend that you regularly consult this privacy policy to stay informed of any changes.',
      },
    },
    unsubscribe: {
      title: 'Unsubscribe',
      processing: 'Unsubscribing...',
      success: 'You have successfully unsubscribed from our emails. You will no longer receive messages from us.',
      error: 'An error occurred while unsubscribing. Please try again or contact us at info@yopex.eu',
      alreadyUnsubscribed: 'You have already unsubscribed from our emails.',
      resubscribe: 'Want to resubscribe? Go to the homepage.',
      goHome: 'Go to homepage',
    },
    consent: {
      checkbox: 'Yes, I want to receive information about YOPEX services and developments by email',
      privacyLink: 'You can unsubscribe at any time. View our',
      required: 'You must give consent to continue',
    },
  },
  de: {
    nav: {
      home: 'Startseite',
      aboutUs: 'Über Uns',
      whyYOPEX: 'Warum YOPEX',
      howWeWork: 'Wie wir arbeiten',
      services: 'Dienstleistungen',
      contact: 'Kontakt',
      requestQuote: 'Angebot Anfragen',
    },
    home: {
      hero: {
        title: 'YOPEX organisiert Ihren kompletten Betrieb.',
        description: 'Von Logistik und Fulfilment bis hin zu Supply Chain und Kundenservice: Wir unterstützen Sie vollständig und denken aktiv mit Ihnen mit. Ein Partner, ein Ansprechpartner, maximale Ruhe und skalierbares Wachstum.',
        moreInfo: 'Möchten Sie mehr darüber erfahren, wer wir sind und wofür wir stehen?',
        aboutUs: 'Über Uns',
      },
      motto: 'Wir schaffen Raum. Raum zum Wachsen, Raum zur Entwicklung, Raum, um wieder Unternehmer zu sein.',
      services: {
        title: 'Unsere Dienstleistungen',
        subtitle: 'Entdecken Sie, wie wir Ihr Unternehmen unterstützen können',
        warehousing: 'Lagerhaltung',
        fulfilment: 'Fulfillment',
        supplyChain: 'Supply Chain',
        luchtvracht: 'Luftfracht',
        zeevracht: 'Seefracht',
        customerService: 'Kundenservice',
      },
      newsletter: {
        title: 'Bleiben Sie informiert',
        description: 'YOPEX steht am Anfang einer neuen Reise. Möchten Sie mehr darüber erfahren, wie wir Unternehmern helfen, wieder Unternehmer zu sein? Hinterlassen Sie Ihre Daten und erhalten Sie weitere Informationen.',
        firstNameLabel: 'Vorname',
        firstNamePlaceholder: 'Ihr Vorname',
        emailLabel: 'E-Mail-Adresse',
        emailPlaceholder: 'ihre@email.de',
        submitButton: 'Halten Sie mich auf dem Laufenden',
        submitting: 'Bitte warten...',
        successTitle: 'Vielen Dank für Ihr Interesse!',
        successMessage: 'Überprüfen Sie Ihr Postfach für weitere Informationen von Danny Laban.',
      },
      cta: {
        question: 'Bereit, loszulegen?',
        contact: 'Kontakt',
        requestQuote: 'Angebot Anfragen',
      },
    },
    aboutUs: {
      title: 'Über YOPEX',
      intro: 'YOPEX ist Ihr Partner für vollständige operative Unterstützung. Von Lagerhaltung und Fulfillment bis hin zu Supply Chain Management und Kundenservice - wir kümmern uns um alles. Mit einem Ansprechpartner, maximaler Flexibilität und bewährter Expertise helfen wir Ihrem Unternehmen, skalierbar zu wachsen.',
      mission: {
        title: 'Unsere Mission',
        content: 'Wir glauben daran, unsere Kunden vollständig zu entlasten. Indem wir alle operativen Prozesse übernehmen, können sich Unternehmer auf das konzentrieren, was wirklich wichtig ist: Ihr Geschäft zu wachsen und zu innovieren.',
      },
      vision: {
        title: 'Unsere Vision',
        content: 'Wir streben eine Zukunft an, in der sich Unternehmen keine Sorgen mehr über logistische Komplexität machen müssen. Durch intelligente Automatisierung, datengesteuerte Entscheidungen und persönlichen Service bauen wir langfristige Partnerschaften auf.',
      },
      values: {
        title: 'Unsere Werte',
        reliability: 'Zuverlässigkeit',
        reliabilityDesc: 'Wir tun, was wir versprechen, und sind da, wenn Sie uns brauchen.',
        flexibility: 'Flexibilität',
        flexibilityDesc: 'Wir passen uns Ihren Bedürfnissen an und wachsen mit Ihrem Unternehmen.',
        innovation: 'Innovation',
        innovationDesc: 'Wir investieren weiterhin in neue Technologien und Verbesserungen.',
        partnership: 'Partnerschaft',
        partnershipDesc: 'Wir denken mit, beraten proaktiv und sind eine Erweiterung Ihres Teams.',
      },
      cta: {
        question: 'Neugierig, was wir für Sie tun können?',
        contact: 'Kontakt',
        requestQuote: 'Angebot Anfragen',
      },
    },
    contact: {
      title: 'Kontaktieren Sie Uns',
      subtitle: 'Wir helfen Ihnen gerne weiter',
      form: {
        name: 'Name',
        email: 'E-Mail',
        phone: 'Telefonnummer',
        message: 'Nachricht',
        submit: 'Nachricht Senden',
        sending: 'Wird gesendet...',
        success: 'Nachricht erfolgreich gesendet!',
        error: 'Etwas ist schief gelaufen. Bitte versuchen Sie es erneut.',
      },
      info: {
        title: 'Kontaktinformationen',
        address: 'Adresse',
        addressLine1: 'YOPEX Logistics',
        addressLine2: 'Rotterdam, Niederlande',
        phone: 'Telefon',
        email: 'E-Mail',
      },
    },
    quote: {
      title: 'Angebot Anfragen',
      subtitle: 'Erzählen Sie uns von Ihrem Projekt',
      steps: {
        personal: 'Persönliche Informationen',
        service: 'Dienstleistungen Auswählen',
        details: 'Zusätzliche Details',
      },
      personalInfo: {
        title: 'Persönliche Informationen',
        companyName: 'Firmenname',
        contactPerson: 'Kontaktperson',
        email: 'E-Mail-Adresse',
        phone: 'Telefonnummer',
      },
      serviceSelection: {
        title: 'Welche Dienstleistungen interessieren Sie?',
        warehousing: 'Lagerhaltung',
        fulfilment: 'Fulfillment',
        supplyChain: 'Supply Chain Management',
        luchtvracht: 'Luftfracht',
        zeevracht: 'Seefracht',
        customerService: 'Kundenservice',
      },
      additionalInfo: {
        title: 'Zusätzliche Informationen',
        description: 'Beschreibung Ihres Projekts',
        timeline: 'Gewünschtes Startdatum',
        budget: 'Geschätztes Budget',
        budgetOptions: {
          below10k: 'Weniger als €10.000',
          between10k50k: '€10.000 - €50.000',
          between50k100k: '€50.000 - €100.000',
          above100k: 'Mehr als €100.000',
          unknown: 'Noch nicht sicher',
        },
      },
      navigation: {
        back: 'Zurück',
        next: 'Weiter',
        submit: 'Anfrage Senden',
        submitting: 'Wird gesendet...',
      },
      success: {
        title: 'Anfrage Erfolgreich Gesendet!',
        message: 'Wir melden uns so schnell wie möglich bei Ihnen.',
        backToHome: 'Zurück zur Startseite',
      },
      error: {
        fillRequired: 'Bitte füllen Sie alle Pflichtfelder aus',
        selectService: 'Bitte wählen Sie mindestens eine Dienstleistung aus',
        submitError: 'Etwas ist schief gelaufen. Bitte versuchen Sie es erneut.',
      },
    },
    services: {
      backToHome: 'Zurück zur Startseite',
      contact: 'Kontakt',
      requestQuote: 'Angebot Anfragen',
      comingSoon: 'Inhalt folgt',
      warehousing: {
        title: 'Lagerhaltung',
        description: 'Professionelle Lagerlösungen für Ihre Produkte',
      },
      fulfilment: {
        title: 'Fulfillment',
        description: 'Komplette Auftragsabwicklung von A bis Z',
      },
      supplyChain: {
        title: 'Supply Chain',
        description: 'Optimieren Sie Ihre gesamte Lieferkette',
      },
      luchtvracht: {
        title: 'Luftfracht',
        description: 'Schnelle und zuverlässige Luftfrachtdienste',
        subtitle: 'Schnell und zuverlässig: Ihre Luftfracht von A bis Z',
        intro1: 'Mit Luftfracht stellen Sie sicher, dass Ihre Produkte schnell und sicher vor Ort ankommen - ideal für zeitkritische Sendungen oder saisonale Spitzen.',
        intro2: 'Bei YOPEX regeln wir den kompletten Prozess: von der Abwicklung am Flughafen bis zur Lagerung in unserem Warehouse und dem Versand zum Endkunden.',
        highlight: 'Geschwindigkeit, Zuverlässigkeit und vollständige Integration mit Warehousing und Fulfillment',
        section1Title: 'So funktioniert unsere Luftfracht',
        section1Intro: 'Wir organisieren den gesamten Prozess, damit Sie sich auf Ihr Geschäft konzentrieren können:',
        feature1Title: 'Flughafenabwicklung',
        feature1Desc: 'Wir regeln Zoll, Dokumente und Empfang Ihrer Luftfracht',
        feature2Title: 'Transport zu unserem Warehouse',
        feature2Desc: 'Schneller und sicherer Umschlag zu unserem Standort',
        feature3Title: 'Eingangsbearbeitung',
        feature3Desc: 'Kontrolle, Registrierung und Lagerung Ihrer Produkte',
        feature4Title: 'Fulfillment-Integration',
        feature4Desc: 'Direkt bereit für Auftragsabwicklung und Auslieferung',
        feature5Title: 'Echtzeit-Tracking',
        feature5Desc: 'Vollständige Sichtbarkeit Ihrer Sendung ab Ankunft',
        feature6Title: 'Flexible Lösungen',
        feature6Desc: 'Von kleinen Express-Sendungen bis zu großen Paletten',
        section1Outro: 'Kein Ärger mit verschiedenen Parteien - wir regeln alles für Sie.',
        section2Title: 'Für wen ist Luftfracht interessant?',
        section2Intro: 'Luftfracht ist die ideale Lösung, wenn Geschwindigkeit und Zuverlässigkeit im Vordergrund stehen:',
        audience1Title: 'Zeitkritische Sendungen',
        audience1Desc: 'Produkteinführungen, Ersatzteile oder dringende Nachschübe',
        audience2Title: 'Schnelldrehende Produkte',
        audience2Desc: 'Vermeiden Sie Lagerprobleme mit schneller Nachlieferung',
        audience3Title: 'Saisonale Spitzen',
        audience3Desc: 'Zusätzlicher Lagerbestand schnell verfügbar in arbeitsreichen Zeiten',
        audience4Title: 'Wertvolle Produkte',
        audience4Desc: 'Kürzere Durchlaufzeit bedeutet weniger Risiko und Kapitalbindung',
        audience5Title: 'Testmärkte',
        audience5Desc: 'Schnell kleine Mengen liefern, um neue Märkte zu testen',
        section2Outro: 'Unsere Erfahrung in Warehousing und Fulfillment ermöglicht sofortigen Betrieb nach Ankunft.',
        section3Title: 'Von der Fabrik zum Endkunden',
        section3Intro: 'Wir bieten eine komplette Door-to-Door-Lösung:',
        chainTitle: 'Die komplette Kette',
        chain1: 'Fabrik',
        chain2: 'Luftfracht',
        chain3: 'Warehouse',
        chain4: 'Fulfillment',
        chain5: 'Endkunde',
        section3Outro: 'Kein Ärger mit Zwischenschritten - wir sorgen für nahtlose Übergänge zwischen allen Phasen.',
        section4Title: 'Tipps für optimale Nutzung',
        section4Intro: 'Holen Sie das Maximum aus der Luftfracht heraus:',
        advice1Title: 'Vorausplanen',
        advice1Desc: 'Informieren Sie uns rechtzeitig über erwartete Ankünfte für optimale Planung',
        advice2Title: 'Konsolidieren wo möglich',
        advice2Desc: 'Kombinieren Sie mehrere Produkte in einer Sendung für Kosteneinsparungen',
        advice3Title: 'An Dokumentation denken',
        advice3Desc: 'Vollständige Unterlagen beschleunigen die Zollabfertigung erheblich',
        advice4Title: 'Mit Bestandsplanung verknüpfen',
        advice4Desc: 'Nutzen Sie schnelle Luftfracht taktisch innerhalb Ihrer breiteren Supply-Chain-Strategie',
        section4Outro: 'Unsere Supply-Chain-Experten helfen Ihnen gerne, den besten Ansatz zu finden.',
        section5Title: 'Warum Luftfracht über YOPEX?',
        section5Intro: 'Wir kombinieren Geschwindigkeit mit vollständiger operativer Unterstützung:',
        value1Title: 'Ein Ansprechpartner',
        value1Desc: 'Vom Flughafen bis zum Endkunden - alles unter einem Dach',
        value2Title: 'Sofort einsatzbereit',
        value2Desc: 'Nahtlose Integration mit unseren Warehouse- und Fulfillment-Diensten',
        value3Title: 'Erfahrenes Team',
        value3Desc: 'Jahrelange Expertise in internationaler Logistik und E-Commerce',
        ctaTitle: 'Neugierig auf die Möglichkeiten?',
        ctaDescription: 'Nehmen Sie Kontakt auf, um zu besprechen, wie Luftfracht Ihre Supply Chain stärken kann.',
      },
      zeevracht: {
        title: 'Seefracht',
        description: 'Kosteneffektive Seefrachtlösungen',
        subtitle: 'Zuverlässig und skalierbar: Container zu Ihrem Warehouse',
        intro1: 'Seefracht ist der kosteneffektivste Weg, größere Mengen aus Asien oder anderen Kontinenten zu importieren. Perfekt für alle, die strukturell wachsen möchten, ohne sich um Lagerung und Distribution kümmern zu müssen.',
        intro2: 'Bei YOPEX regeln wir die komplette Kette: von der Containerannahme im Hafen bis zur fulfillment-bereiten Lagerung in unserem Warehouse.',
        highlight: 'Vom Hafen zum Kunden - ohne Ärger',
        section1Title: 'Unsere Seefracht-Dienstleistungen',
        section1Intro: 'Wir nehmen Ihnen den kompletten Prozess ab:',
        feature1Title: 'Containerabwicklung',
        feature1Desc: 'Zoll, Dokumente und Empfang von FCL- und LCL-Containern',
        feature2Title: 'Transport zum Warehouse',
        feature2Desc: 'Direkter Umschlag zu unserem Lagerstandort',
        feature3Title: 'Entladen & Kontrolle',
        feature3Desc: 'Professionelle Entladung und Qualitätskontrolle Ihrer Waren',
        feature4Title: 'Lagerung & Verwaltung',
        feature4Desc: 'Effizientes Warehousing mit Echtzeit-Bestandsübersicht',
        feature5Title: 'Fulfillment-Vorbereitung',
        feature5Desc: 'Etikettierung, Bündelung und Vorbereitung für sofortige Auftragsabwicklung',
        feature6Title: 'Flexible Skalierung',
        feature6Desc: 'Von einzelnen Paletten (LCL) bis zu vollständigen Containern (FCL)',
        section1Outro: 'Ein Ansprechpartner für Ihre komplette Supply Chain - von der Hafenankunft bis zur Lieferung an den Endkunden.',
        section2Title: 'Für wen ist Seefracht interessant?',
        section2Intro: 'Seefracht ist ideal, wenn Volumen und Kosten wichtiger sind als Geschwindigkeit:',
        audience1Title: 'Erster Import',
        audience1Desc: 'Beginnen Sie mit kleineren LCL-Mengen und skalieren Sie auf FCL',
        audience2Title: 'E-Commerce-Marken',
        audience2Desc: 'Bauen Sie Lagerbestand auf und lassen Sie uns das Fulfillment übernehmen',
        audience3Title: 'Paletten- und Containerfracht',
        audience3Desc: 'Optimale Stückkosten für größere Mengen',
        audience4Title: 'Strategischer Bestandsaufbau',
        audience4Desc: 'Planen Sie voraus und profitieren Sie von Skaleneffekten',
        audience5Title: 'Produktentwicklung',
        audience5Desc: 'Importieren Sie Muster oder erste Produktionscharge kosteneffektiv',
        section2Outro: 'Wir begleiten sowohl Starter als auch erfahrene Importeure mit praktischem Rat und flexiblen Lösungen.',
        section3Title: 'Vom Container zum Kunden',
        section3Intro: 'Die komplette Kette - nahtlos integriert:',
        chainTitle: 'Der Prozess',
        chain1: 'Container-Ankunft',
        chain2: 'Entladung',
        chain3: 'Kontrolle',
        chain4: 'Fulfillment-Vorbereitung',
        chain5: 'Bereit für Bestellungen',
        section3Outro: 'Durch unsere kombinierte Warehousing- und Fulfillment-Expertise sind Sie sofort nach Ankunft einsatzbereit.',
        section4Title: 'Tipps für erfolgreiches Importieren',
        section4Intro: 'Holen Sie das Maximum aus der Seefracht heraus:',
        advice1Title: 'Durchlaufzeit realistisch planen',
        advice1Desc: 'Rechnen Sie mit 4-8 Wochen aus Asien, je nach Zielort',
        advice2Title: 'LCL für Testbestellungen erwägen',
        advice2Desc: 'Klein anfangen und auf FCL skalieren, wenn die Mengen wachsen',
        advice3Title: 'Dokumentation in Ordnung bringen',
        advice3Desc: 'Ordnungsgemäße Unterlagen verhindern Verzögerungen bei der Zollabfertigung',
        advice4Title: 'Mit Prognosen arbeiten',
        advice4Desc: 'Planen Sie mehrere Sendungen für konstante Lagerverfügbarkeit',
        section4Outro: 'Unsere Supply-Chain-Spezialisten helfen Ihnen gerne bei Planung und Optimierung.',
        section5Title: 'Warum Seefracht über YOPEX?',
        section5Intro: 'Wir bieten vollständige Unterstützung - vom Hafen bis zum Endkunden:',
        value1Title: 'Gesamtlösung',
        value1Desc: 'Hafen, Warehouse, Fulfillment und Kundenservice unter einem Dach',
        value2Title: 'Sofort einsatzbereit',
        value2Desc: 'Nach Ankunft direkt verkaufsbereit - ohne zusätzliche Abwicklung',
        value3Title: 'Skalierbares Wachstum',
        value3Desc: 'Vom LCL-Starter bis zu mehreren FCL-Containern pro Monat',
        ctaTitle: 'Bereit zu importieren?',
        ctaDescription: 'Nehmen Sie Kontakt auf und entdecken Sie, wie Seefracht Ihr Wachstum beschleunigen kann.',
      },
      customerService: {
        title: 'Kundenservice',
        description: 'Professioneller Kundenservice für Ihre Kunden',
      },
    },
    whyYOPEX: {
      title: 'Warum YOPEX?',
      subtitle: 'Wir übernehmen die Logistikoperation, damit Sie die Freiheit haben, Ihr Unternehmen wachsen zu lassen',
      intro1: 'Unternehmertum sollte sich um Wachstum, Innovation und kommerziellen Fortschritt drehen. Nicht um das Löschen täglicher Brände. Doch die Realität sieht für viele Unternehmer anders aus. Der Kalender füllt sich mit operativen Aktivitäten: Aufträge verarbeiten, Bestände überwachen, Kunden betreuen, Probleme lösen, Transport organisieren, Personal suchen, Systeme pflegen. Bevor Sie es wissen, arbeiten Sie lange Tage von zwölf bis fünfzehn Stunden, während die nötige Zeit für Strategie, Marketing und Entwicklung immer weiter in den Hintergrund rückt.',
      highlight: 'Dies ist keine Ausnahme — es ist die tägliche Realität für einen großen Teil des Marktes. Jüngste Untersuchungen zeigen, dass über 40% der Unternehmer strukturell zu wenig Zeit haben, sich auf Wachstum zu konzentrieren. Zusätzlich geben fast 60% an, dass interne Prozesse die Skalierbarkeit ihres Unternehmens behindern. Der operative Druck kostet Zeit, Energie und letztendlich Umsatz.',
      intro2: 'YOPEX wurde geschaffen, um genau das zu ändern. Wir schaffen Raum. Raum zum Wachsen. Raum zur Entwicklung. Raum, um wieder Unternehmer zu sein.',
      section1Title: 'Mehr als nur Logistik',
      section1Text1: 'Wir sind ein Logistikdienstleister, der weit über Lagerung, Fulfillment und Transport hinausgeht. Wenn wir Logistik und operative Prozesse vollständig übernehmen, entsteht Ruhe in Ihrer Organisation. Keine Personalherausforderungen, kein Bestandsstress, keine täglichen operativen Unterbrechungen — Sie können sich wieder auf Marketing, Vertrieb und Produktentwicklung konzentrieren.',
      section1Text2: 'Unternehmen, die ihre Logistik auslagern, wachsen nachweislich schneller, weil jede Minute, die frei wird, erneut in Umsatz und strategisches Wachstum investiert werden kann.',
      section2Title: 'Ihre Vorteile auf einen Blick',
      benefit1Title: 'Mehr Fokus auf Wachstum',
      benefit1Desc: 'Verbringen Sie Ihre Zeit mit Strategie, Vertrieb und Marketing statt mit operativen Bränden.',
      benefit2Title: 'Zeit zurückgewinnen',
      benefit2Desc: 'Keine zwölf bis fünfzehn Stunden Arbeitstage mehr an operativen Aufgaben, die Ihre Energie rauben.',
      benefit3Title: 'Kein Personalstress',
      benefit3Desc: 'Kein Ärger mit Rekrutierung, Krankheit, Fluktuation oder Kapazitätsplanung in Ihrem Lager.',
      benefit4Title: 'Professionelle Ausführung',
      benefit4Desc: 'Spezialisiertes Team mit Erfahrung, Systemen und Prozessen, die Sie selbst Jahre lang aufbauen müssten.',
      benefit5Title: 'Flexibel skalierbar',
      benefit5Desc: 'Wachsen Sie ohne Investitionen in Gebäude, Ausrüstung oder zusätzliches Personal. Wir skalieren mit Ihnen.',
      benefit6Title: 'Proaktiver Partner',
      benefit6Desc: 'Wir denken mit, erkennen Chancen und lösen Probleme, bevor sie Sie erreichen.',
      section3Title: 'Ein fester operativer Account Manager als Ansprechpartner',
      section3Text1: 'YOPEX arbeitet nicht für Sie, sondern mit Ihnen. Als Verlängerung Ihres Unternehmens. Deshalb erhalten Sie bei uns einen festen operativen Account Manager als zentralen Ansprechpartner. Diese Person überwacht die Verbindungen, kommuniziert mit allen internen Abteilungen innerhalb von YOPEX und sorgt dafür, dass Ihr Betrieb in Bewegung bleibt, ohne dass Sie eingreifen müssen.',
      section3Text2: 'Wir signalisieren drohende Bestandsengpässe, beraten zu Einkaufszeitpunkten, analysieren Daten aus dem WMS und lösen operative Herausforderungen, bevor sie Sie erreichen. Sie erhalten Einblicke, wir nehmen Ihnen die Arbeit ab.',
      section3Highlight: 'So entsteht Raum. Echter Raum. Mehr Zeit für Vertrieb. Mehr Energie zum Aufbauen. Mehr Raum zum Wachsen.',
      section4Title: 'YOPEX in einem Satz?',
      section4Text: 'Wir übernehmen die Logistikoperation, damit Sie die Freiheit haben, Ihr Unternehmen wachsen zu lassen.',
      value1: 'Professionell',
      value1Desc: 'Erfahrung und Expertise',
      value2: 'Warm',
      value2Desc: 'Persönlicher Ansatz',
      value3: 'Zuverlässig',
      value3Desc: 'Immer auf uns zählen können',
      closingText: 'Ein Partner, der mit Ihnen mitgeht, vorausdenkt und entlastet — genau dann, wenn Sie es brauchen.',
    },
    analytics: {
      title: 'Analytics Dashboard',
      loading: 'Analytics werden geladen...',
      error: 'Fehler beim Laden der Analytics',
      overview: {
        title: 'Übersicht',
        totalViews: 'Gesamtansichten',
        totalSubmissions: 'Angebote',
        conversionRate: 'Konversion',
        avgScore: 'Durchschn. Bewertung',
      },
      topPages: {
        title: 'Beliebteste Seiten',
        page: 'Seite',
        views: 'Ansichten',
      },
      recentLeads: {
        title: 'Neueste Leads',
        company: 'Firma',
        services: 'Dienstleistungen',
        score: 'Bewertung',
        date: 'Datum',
        noLeads: 'Noch keine Leads',
      },
    },
    footer: {
      rights: 'Alle Rechte vorbehalten.',
      privacyPolicy: 'Datenschutz',
    },
    privacy: {
      title: 'Datenschutzerklärung',
      lastUpdated: 'Zuletzt aktualisiert',
      section1: {
        title: '1. Wer sind wir?',
        intro: 'YOPEX ist verantwortlich für die Verarbeitung Ihrer personenbezogenen Daten. Unsere Kontaktdaten sind:',
        company: 'Firmenname',
        website: 'Website',
        email: 'E-Mail-Adresse',
        contact: 'Kontaktperson',
      },
      section2: {
        title: '2. Welche Daten sammeln wir?',
        intro: 'Wenn Sie sich für unseren Newsletter oder Updates anmelden, sammeln wir die folgenden Informationen:',
        firstName: 'Vorname',
        firstNameDesc: 'Um Sie persönlich in unserer Kommunikation anzusprechen',
        email: 'E-Mail-Adresse',
        emailDesc: 'Um Ihnen Informationen über YOPEX-Dienste und -Entwicklungen zu senden',
        ipAddress: 'IP-Adresse',
        ipAddressDesc: 'Für Sicherheitszwecke und um Ihre Zustimmung nachzuweisen',
        timestamp: 'Anmeldezeitstempel',
        timestampDesc: 'Um aufzuzeichnen, wann Sie Ihre Zustimmung gegeben haben',
      },
      section3: {
        title: '3. Warum verarbeiten wir Ihre Daten?',
        purpose: 'Wir verwenden Ihre Daten ausschließlich, um Sie über YOPEX-Dienste, Entwicklungen und Neuigkeiten zu informieren. Sie erhalten nur relevante Updates, für die Sie ausdrücklich Ihre Zustimmung gegeben haben.',
        legal: 'Die Rechtsgrundlage für diese Verarbeitung ist Ihre ausdrückliche Einwilligung (DSGVO Artikel 6(1)(a)).',
      },
      section4: {
        title: '4. Wie lange bewahren wir Ihre Daten auf?',
        content: 'Wir bewahren Ihre Daten maximal 2 Jahre nach Ihrem letzten Kontakt mit uns auf oder bis Sie sich von unserer Kommunikation abmelden. Nach diesem Zeitraum werden Ihre Daten automatisch aus unseren Systemen gelöscht.',
      },
      section5: {
        title: '5. Was sind Ihre Rechte?',
        intro: 'Sie haben die folgenden Rechte in Bezug auf Ihre personenbezogenen Daten:',
        right1: 'Auskunftsrecht',
        right1Desc: 'Sie können anfragen, welche Daten wir über Sie speichern',
        right2: 'Recht auf Berichtigung',
        right2Desc: 'Sie können die Korrektur falscher Daten verlangen',
        right3: 'Recht auf Löschung',
        right3Desc: 'Sie können die Löschung Ihrer Daten verlangen',
        right4: 'Recht auf Einschränkung',
        right4Desc: 'Sie können die Einschränkung der Verarbeitung Ihrer Daten verlangen',
        right5: 'Widerspruchsrecht',
        right5Desc: 'Sie können der Verarbeitung Ihrer Daten widersprechen',
        contact: 'Um diese Rechte auszuüben, können Sie uns unter info@yopex.eu kontaktieren. Wir werden innerhalb von 30 Tagen auf Ihre Anfrage antworten.',
      },
      section6: {
        title: '6. Abmelden',
        content: 'Sie können sich jederzeit von unserer Kommunikation abmelden. Dies können Sie über den Abmeldelink am Ende jeder E-Mail tun, die Sie von uns erhalten. Nach der Abmeldung erhalten Sie keine E-Mails mehr von uns, es sei denn, Sie melden sich erneut an.',
        complaint: 'Wenn Sie eine Beschwerde über unseren Umgang mit Ihren Daten haben, können Sie uns kontaktieren. Sie haben auch das Recht, eine Beschwerde bei der niederländischen Datenschutzbehörde einzureichen.',
      },
      section7: {
        title: '7. Sicherheit',
        content: 'Wir ergreifen angemessene technische und organisatorische Maßnahmen, um Ihre personenbezogenen Daten vor Verlust oder unrechtmäßiger Verarbeitung zu schützen. Ihre Daten werden sicher gespeichert und sind nur für autorisiertes Personal zugänglich.',
      },
      section8: {
        title: '8. Änderungen dieser Datenschutzerklärung',
        content: 'Wir können diese Datenschutzerklärung von Zeit zu Zeit aktualisieren. Die aktuellste Version finden Sie immer auf dieser Seite. Wir empfehlen Ihnen, diese Datenschutzerklärung regelmäßig zu konsultieren, um über etwaige Änderungen informiert zu bleiben.',
      },
    },
    unsubscribe: {
      title: 'Abmelden',
      processing: 'Abmeldung läuft...',
      success: 'Sie haben sich erfolgreich von unseren E-Mails abgemeldet. Sie erhalten keine weiteren Nachrichten von uns.',
      error: 'Beim Abmelden ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder kontaktieren Sie uns unter info@yopex.eu',
      alreadyUnsubscribed: 'Sie haben sich bereits von unseren E-Mails abgemeldet.',
      resubscribe: 'Möchten Sie sich wieder anmelden? Gehen Sie zur Startseite.',
      goHome: 'Zur Startseite',
    },
    consent: {
      checkbox: 'Ja, ich möchte Informationen über YOPEX-Dienste und -Entwicklungen per E-Mail erhalten',
      privacyLink: 'Sie können sich jederzeit abmelden. Sehen Sie unsere',
      required: 'Sie müssen Ihre Zustimmung geben, um fortzufahren',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      aboutUs: 'À Propos',
      whyYOPEX: 'Pourquoi YOPEX',
      howWeWork: 'Comment nous travaillons',
      services: 'Services',
      contact: 'Contact',
      requestQuote: 'Demander un Devis',
    },
    home: {
      hero: {
        title: 'YOPEX organise votre opération complète.',
        description: 'De la logistique et du fulfilment à la chaîne d\'approvisionnement et au service client : nous vous soutenons complètement et réfléchissons activement avec vous. Un partenaire, un point de contact, une tranquillité d\'esprit maximale et une croissance évolutive.',
        moreInfo: 'Vous voulez en savoir plus sur qui nous sommes et ce que nous représentons ?',
        aboutUs: 'À Propos',
      },
      motto: 'Nous créons de l\'espace. De l\'espace pour grandir, de l\'espace pour se développer, de l\'espace pour redevenir entrepreneur.',
      services: {
        title: 'Nos Services',
        subtitle: 'Découvrez comment nous pouvons soutenir votre entreprise',
        warehousing: 'Entreposage',
        fulfilment: 'Fulfilment',
        supplyChain: 'Chaîne d\'Approvisionnement',
        luchtvracht: 'Fret Aérien',
        zeevracht: 'Fret Maritime',
        customerService: 'Service Client',
      },
      newsletter: {
        title: 'Restez Informé',
        description: 'YOPEX est au début d\'un nouveau voyage. Vous voulez en savoir plus sur la façon dont nous aidons les entrepreneurs à redevenir entrepreneurs ? Laissez vos coordonnées et recevez plus d\'informations.',
        firstNameLabel: 'Prénom',
        firstNamePlaceholder: 'Votre prénom',
        emailLabel: 'Adresse E-mail',
        emailPlaceholder: 'votre@email.fr',
        submitButton: 'Tenez-moi informé',
        submitting: 'Veuillez patienter...',
        successTitle: 'Merci pour votre intérêt !',
        successMessage: 'Consultez votre boîte de réception pour plus d\'informations de Danny Laban.',
      },
      cta: {
        question: 'Prêt à commencer ?',
        contact: 'Contact',
        requestQuote: 'Demander un Devis',
      },
    },
    aboutUs: {
      title: 'À Propos d\'YOPEX',
      intro: 'YOPEX est votre partenaire pour un soutien opérationnel complet. De l\'entreposage et du fulfilment à la gestion de la chaîne d\'approvisionnement et au service client - nous nous occupons de tout. Avec un seul point de contact, une flexibilité maximale et une expertise éprouvée, nous aidons votre entreprise à croître de manière évolutive.',
      mission: {
        title: 'Notre Mission',
        content: 'Nous croyons à soulager complètement nos clients. En prenant en charge tous les processus opérationnels, les entrepreneurs peuvent se concentrer sur ce qui compte vraiment : développer et innover leur entreprise.',
      },
      vision: {
        title: 'Notre Vision',
        content: 'Nous visons un avenir où les entreprises n\'ont plus à se soucier de la complexité logistique. Grâce à l\'automatisation intelligente, aux décisions basées sur les données et au service personnalisé, nous construisons des partenariats à long terme.',
      },
      values: {
        title: 'Nos Valeurs',
        reliability: 'Fiabilité',
        reliabilityDesc: 'Nous faisons ce que nous promettons et sommes là quand vous avez besoin de nous.',
        flexibility: 'Flexibilité',
        flexibilityDesc: 'Nous nous adaptons à vos besoins et grandissons avec votre entreprise.',
        innovation: 'Innovation',
        innovationDesc: 'Nous continuons à investir dans les nouvelles technologies et améliorations.',
        partnership: 'Partenariat',
        partnershipDesc: 'Nous réfléchissons ensemble, conseillons de manière proactive et sommes une extension de votre équipe.',
      },
      cta: {
        question: 'Curieux de savoir ce que nous pouvons faire pour vous ?',
        contact: 'Contact',
        requestQuote: 'Demander un Devis',
      },
    },
    contact: {
      title: 'Contactez-Nous',
      subtitle: 'Nous sommes heureux de vous aider',
      form: {
        name: 'Nom',
        email: 'E-mail',
        phone: 'Numéro de Téléphone',
        message: 'Message',
        submit: 'Envoyer le Message',
        sending: 'Envoi en cours...',
        success: 'Message envoyé avec succès !',
        error: 'Quelque chose s\'est mal passé. Veuillez réessayer.',
      },
      info: {
        title: 'Informations de Contact',
        address: 'Adresse',
        addressLine1: 'YOPEX Logistics',
        addressLine2: 'Rotterdam, Pays-Bas',
        phone: 'Téléphone',
        email: 'E-mail',
      },
    },
    quote: {
      title: 'Demander un Devis',
      subtitle: 'Parlez-nous de votre projet',
      steps: {
        personal: 'Informations Personnelles',
        service: 'Sélectionner les Services',
        details: 'Détails Supplémentaires',
      },
      personalInfo: {
        title: 'Informations Personnelles',
        companyName: 'Nom de l\'Entreprise',
        contactPerson: 'Personne de Contact',
        email: 'Adresse E-mail',
        phone: 'Numéro de Téléphone',
      },
      serviceSelection: {
        title: 'Quels services vous intéressent ?',
        warehousing: 'Entreposage',
        fulfilment: 'Fulfilment',
        supplyChain: 'Gestion de la Chaîne d\'Approvisionnement',
        luchtvracht: 'Fret Aérien',
        zeevracht: 'Fret Maritime',
        customerService: 'Service Client',
      },
      additionalInfo: {
        title: 'Informations Supplémentaires',
        description: 'Description de votre projet',
        timeline: 'Date de début souhaitée',
        budget: 'Budget estimé',
        budgetOptions: {
          below10k: 'Moins de 10 000 €',
          between10k50k: '10 000 € - 50 000 €',
          between50k100k: '50 000 € - 100 000 €',
          above100k: 'Plus de 100 000 €',
          unknown: 'Pas encore sûr',
        },
      },
      navigation: {
        back: 'Précédent',
        next: 'Suivant',
        submit: 'Soumettre la Demande',
        submitting: 'Envoi en cours...',
      },
      success: {
        title: 'Demande Envoyée avec Succès !',
        message: 'Nous vous répondrons dès que possible.',
        backToHome: 'Retour à l\'Accueil',
      },
      error: {
        fillRequired: 'Veuillez remplir tous les champs obligatoires',
        selectService: 'Veuillez sélectionner au moins un service',
        submitError: 'Quelque chose s\'est mal passé. Veuillez réessayer.',
      },
    },
    services: {
      backToHome: 'Retour à l\'accueil',
      contact: 'Contact',
      requestQuote: 'Demander un Devis',
      comingSoon: 'contenu à venir',
      warehousing: {
        title: 'Entreposage',
        description: 'Solutions d\'entreposage professionnelles pour vos produits',
      },
      fulfilment: {
        title: 'Fulfilment',
        description: 'Traitement complet des commandes de A à Z',
      },
      supplyChain: {
        title: 'Chaîne d\'Approvisionnement',
        description: 'Optimisez votre chaîne d\'approvisionnement complète',
      },
      luchtvracht: {
        title: 'Fret Aérien',
        description: 'Services de fret aérien rapides et fiables',
        subtitle: 'Rapide et fiable : votre fret aérien de A à Z',
        intro1: 'Avec le fret aérien, vous vous assurez que vos produits arrivent rapidement et en toute sécurité - idéal pour les envois urgents ou les pics saisonniers.',
        intro2: 'Chez YOPEX, nous gérons l\'ensemble du processus : de la manutention à l\'aéroport au stockage dans notre entrepôt et à l\'expédition au client final.',
        highlight: 'Rapidité, fiabilité et intégration complète avec l\'entreposage et le fulfilment',
        section1Title: 'Comment fonctionne notre fret aérien',
        section1Intro: 'Nous organisons l\'ensemble du processus pour que vous puissiez vous concentrer sur votre entreprise :',
        feature1Title: 'Manutention à l\'aéroport',
        feature1Desc: 'Nous nous occupons des douanes, des documents et de la réception de votre fret aérien',
        feature2Title: 'Transport vers notre entrepôt',
        feature2Desc: 'Transfert rapide et sécurisé vers notre installation',
        feature3Title: 'Traitement des arrivages',
        feature3Desc: 'Inspection, enregistrement et stockage de vos produits',
        feature4Title: 'Intégration fulfilment',
        feature4Desc: 'Immédiatement prêt pour le traitement et la livraison des commandes',
        feature5Title: 'Suivi en temps réel',
        feature5Desc: 'Visibilité complète de votre envoi dès l\'arrivée',
        feature6Title: 'Solutions flexibles',
        feature6Desc: 'Des petits envois express aux grandes palettes',
        section1Outro: 'Pas de tracas avec différentes parties - nous organisons tout pour vous.',
        section2Title: 'Pour qui le fret aérien est-il intéressant ?',
        section2Intro: 'Le fret aérien est la solution idéale lorsque la rapidité et la fiabilité sont primordiales :',
        audience1Title: 'Envois urgents',
        audience1Desc: 'Lancements de produits, pièces de rechange ou réapprovisionnements urgents',
        audience2Title: 'Produits à rotation rapide',
        audience2Desc: 'Évitez les problèmes de stock avec un réapprovisionnement rapide',
        audience3Title: 'Pics saisonniers',
        audience3Desc: 'Stock supplémentaire rapidement disponible pendant les périodes chargées',
        audience4Title: 'Produits de valeur',
        audience4Desc: 'Un délai plus court signifie moins de risque et d\'immobilisation de capital',
        audience5Title: 'Marchés tests',
        audience5Desc: 'Livrer rapidement de petits volumes pour tester de nouveaux marchés',
        section2Outro: 'Notre expérience en entreposage et fulfilment permet un fonctionnement immédiat dès l\'arrivée.',
        section3Title: 'De l\'usine au client final',
        section3Intro: 'Nous offrons une solution complète porte-à-porte :',
        chainTitle: 'La chaîne complète',
        chain1: 'Usine',
        chain2: 'Fret Aérien',
        chain3: 'Entrepôt',
        chain4: 'Fulfilment',
        chain5: 'Client Final',
        section3Outro: 'Pas de tracas avec les étapes intermédiaires - nous assurons des transitions transparentes entre toutes les phases.',
        section4Title: 'Conseils pour une utilisation optimale',
        section4Intro: 'Tirez le meilleur parti du fret aérien :',
        advice1Title: 'Planifier à l\'avance',
        advice1Desc: 'Informez-nous en temps utile des arrivées prévues pour une planification optimale',
        advice2Title: 'Consolider lorsque possible',
        advice2Desc: 'Combinez plusieurs produits en un seul envoi pour des économies',
        advice3Title: 'Penser à la documentation',
        advice3Desc: 'Des documents complets accélèrent considérablement le dédouanement',
        advice4Title: 'Lier à la planification des stocks',
        advice4Desc: 'Utilisez le fret aérien rapide tactiquement dans votre stratégie de chaîne d\'approvisionnement plus large',
        section4Outro: 'Nos experts en chaîne d\'approvisionnement sont heureux de vous aider à trouver la meilleure approche.',
        section5Title: 'Pourquoi le fret aérien via YOPEX ?',
        section5Intro: 'Nous combinons rapidité et soutien opérationnel complet :',
        value1Title: 'Un seul point de contact',
        value1Desc: 'De l\'aéroport au client final - tout sous un même toit',
        value2Title: 'Immédiatement opérationnel',
        value2Desc: 'Intégration transparente avec nos services d\'entreposage et de fulfilment',
        value3Title: 'Équipe expérimentée',
        value3Desc: 'Des années d\'expertise en logistique internationale et e-commerce',
        ctaTitle: 'Curieux des possibilités ?',
        ctaDescription: 'Contactez-nous pour discuter de la façon dont le fret aérien peut renforcer votre chaîne d\'approvisionnement.',
      },
      zeevracht: {
        title: 'Fret Maritime',
        description: 'Solutions de fret maritime rentables',
        subtitle: 'Fiable et évolutif : des conteneurs vers votre entrepôt',
        intro1: 'Le fret maritime est le moyen le plus rentable d\'importer de plus grands volumes d\'Asie ou d\'autres continents. Parfait pour ceux qui cherchent à croître structurellement sans se soucier du stockage et de la distribution.',
        intro2: 'Chez YOPEX, nous gérons l\'ensemble de la chaîne : de la réception du conteneur au port au stockage prêt pour le fulfilment dans notre entrepôt.',
        highlight: 'Du port au client - sans tracas',
        section1Title: 'Nos services de fret maritime',
        section1Intro: 'Nous prenons en charge l\'ensemble du processus :',
        feature1Title: 'Manutention des conteneurs',
        feature1Desc: 'Douanes, documents et réception des conteneurs FCL et LCL',
        feature2Title: 'Transport vers l\'entrepôt',
        feature2Desc: 'Transfert direct vers notre installation de stockage',
        feature3Title: 'Déchargement et inspection',
        feature3Desc: 'Déchargement professionnel et contrôle qualité de vos marchandises',
        feature4Title: 'Stockage et gestion',
        feature4Desc: 'Entreposage efficace avec visibilité des stocks en temps réel',
        feature5Title: 'Préparation fulfilment',
        feature5Desc: 'Étiquetage, regroupement et préparation pour le traitement immédiat des commandes',
        feature6Title: 'Échelle flexible',
        feature6Desc: 'Des palettes (LCL) aux conteneurs complets (FCL)',
        section1Outro: 'Un seul point de contact pour votre chaîne d\'approvisionnement complète - de l\'arrivée au port à la livraison au client final.',
        section2Title: 'Pour qui le fret maritime est-il intéressant ?',
        section2Intro: 'Le fret maritime est idéal lorsque le volume et le coût sont plus importants que la vitesse :',
        audience1Title: 'Première importation',
        audience1Desc: 'Commencez avec de plus petits volumes LCL et passez à FCL',
        audience2Title: 'Marques e-commerce',
        audience2Desc: 'Constituez des stocks et laissez-nous gérer le fulfilment',
        audience3Title: 'Fret en palettes et conteneurs',
        audience3Desc: 'Coût unitaire optimal pour les grandes quantités',
        audience4Title: 'Constitution de stocks stratégiques',
        audience4Desc: 'Planifiez à l\'avance et bénéficiez d\'économies d\'échelle',
        audience5Title: 'Développement de produits',
        audience5Desc: 'Importez des échantillons ou premier lot de production de manière rentable',
        section2Outro: 'Nous guidons à la fois les débutants et les importateurs expérimentés avec des conseils pratiques et des solutions flexibles.',
        section3Title: 'Du conteneur au client',
        section3Intro: 'La chaîne complète - intégrée de manière transparente :',
        chainTitle: 'Le processus',
        chain1: 'Arrivée du Conteneur',
        chain2: 'Déchargement',
        chain3: 'Inspection',
        chain4: 'Préparation Fulfilment',
        chain5: 'Prêt pour les Commandes',
        section3Outro: 'Grâce à notre expertise combinée en entreposage et fulfilment, vous êtes immédiatement opérationnel dès l\'arrivée.',
        section4Title: 'Conseils pour une importation réussie',
        section4Intro: 'Tirez le meilleur parti du fret maritime :',
        advice1Title: 'Planifier le délai de manière réaliste',
        advice1Desc: 'Comptez 4 à 8 semaines depuis l\'Asie, selon la destination',
        advice2Title: 'Envisager le LCL pour les commandes test',
        advice2Desc: 'Commencez petit et passez au FCL au fur et à mesure que les volumes augmentent',
        advice3Title: 'Mettre la documentation en ordre',
        advice3Desc: 'Des documents appropriés évitent les retards lors du dédouanement',
        advice4Title: 'Travailler avec des prévisions',
        advice4Desc: 'Planifiez plusieurs envois pour une disponibilité constante des stocks',
        section4Outro: 'Nos spécialistes de la chaîne d\'approvisionnement sont heureux de vous aider avec la planification et l\'optimisation.',
        section5Title: 'Pourquoi le fret maritime via YOPEX ?',
        section5Intro: 'Nous offrons un soutien complet - du port au client final :',
        value1Title: 'Solution totale',
        value1Desc: 'Port, entrepôt, fulfilment et service client sous un même toit',
        value2Title: 'Immédiatement opérationnel',
        value2Desc: 'Prêt pour la vente après l\'arrivée - sans manutention supplémentaire',
        value3Title: 'Croissance évolutive',
        value3Desc: 'Du débutant LCL à plusieurs conteneurs FCL par mois',
        ctaTitle: 'Prêt à importer ?',
        ctaDescription: 'Contactez-nous et découvrez comment le fret maritime peut accélérer votre croissance.',
      },
      customerService: {
        title: 'Service Client',
        description: 'Service client professionnel pour vos clients',
      },
    },
    whyYOPEX: {
      title: 'Pourquoi YOPEX ?',
      subtitle: 'Nous prenons en charge les opérations logistiques, vous donnant la liberté de développer votre entreprise',
      intro1: 'L\'entrepreneuriat devrait être synonyme de croissance, d\'innovation et de progrès commercial. Pas d\'extinction d\'incendies quotidiens. Pourtant, la réalité est différente pour de nombreux entrepreneurs. Les agendas se remplissent d\'activités opérationnelles : traiter les commandes, surveiller les stocks, gérer les clients, résoudre les problèmes, organiser le transport, recruter du personnel, maintenir les systèmes. Avant de vous en rendre compte, vous travaillez de longues journées de douze à quinze heures, tandis que le temps nécessaire pour la stratégie, le marketing et le développement s\'efface progressivement.',
      highlight: 'Ce n\'est pas une exception — c\'est la réalité quotidienne d\'une grande partie du marché. Des recherches récentes montrent que plus de 40% des entrepreneurs manquent structurellement de temps pour se concentrer sur la croissance. De plus, près de 60% indiquent que les processus internes entravent l\'évolutivité de leur entreprise. La pression opérationnelle coûte du temps, de l\'énergie et finalement du chiffre d\'affaires.',
      intro2: 'YOPEX a été créé pour changer exactement cela. Nous créons de l\'espace. De l\'espace pour grandir. De l\'espace pour se développer. De l\'espace pour redevenir entrepreneur.',
      section1Title: 'Plus que de la simple logistique',
      section1Text1: 'Nous sommes un prestataire de services logistiques qui va bien au-delà de l\'entreposage, du fulfilment et du transport seuls. Lorsque nous prenons complètement en charge la logistique et les processus opérationnels, la tranquillité s\'installe dans votre organisation. Pas de défis en matière de personnel, pas de stress lié aux stocks, pas d\'interruptions opérationnelles quotidiennes — vous pouvez vous concentrer à nouveau sur le marketing, les ventes et le développement de produits.',
      section1Text2: 'Les entreprises qui externalisent leur logistique croissent manifestement plus rapidement, car chaque minute qui se libère peut être réinvestie dans le chiffre d\'affaires et la croissance stratégique.',
      section2Title: 'Vos avantages en un coup d\'œil',
      benefit1Title: 'Plus de focus sur la croissance',
      benefit1Desc: 'Consacrez votre temps à la stratégie, aux ventes et au marketing au lieu des incendies opérationnels.',
      benefit2Title: 'Récupérer votre temps',
      benefit2Desc: 'Plus de journées de travail de douze à quinze heures sur des tâches opérationnelles qui drainent votre énergie.',
      benefit3Title: 'Pas de stress lié au personnel',
      benefit3Desc: 'Pas de tracas avec le recrutement, la maladie, le turnover ou la planification de la capacité dans votre entrepôt.',
      benefit4Title: 'Exécution professionnelle',
      benefit4Desc: 'Équipe spécialisée avec expérience, systèmes et processus qu\'il vous faudrait des années pour construire vous-même.',
      benefit5Title: 'Évolutif de manière flexible',
      benefit5Desc: 'Croître sans investissements dans les bâtiments, l\'équipement ou le personnel supplémentaire. Nous évoluons avec vous.',
      benefit6Title: 'Partenaire proactif',
      benefit6Desc: 'Nous réfléchissons avec vous, identifions les opportunités et résolvons les problèmes avant qu\'ils ne vous atteignent.',
      section3Title: 'Un account manager opérationnel dédié comme point de contact',
      section3Text1: 'YOPEX ne travaille pas pour vous, mais avec vous. Comme une extension de votre entreprise. C\'est pourquoi vous bénéficiez d\'un account manager opérationnel dédié comme point de contact central. Cette personne maintient les liens, communique avec tous les départements internes au sein d\'YOPEX et veille à ce que votre opération continue sans que vous ayez à intervenir.',
      section3Text2: 'Nous signalons les ruptures de stock imminentes, conseillons sur les moments d\'achat, analysons les données du WMS et résolvons les défis opérationnels avant qu\'ils ne vous atteignent. Vous obtenez des insights, nous vous enlevons le travail des mains.',
      section3Highlight: 'Cela crée de l\'espace. Un vrai espace. Plus de temps pour les ventes. Plus d\'énergie pour construire. Plus d\'espace pour grandir.',
      section4Title: 'YOPEX en une phrase ?',
      section4Text: 'Nous prenons en charge les opérations logistiques, vous donnant la liberté de développer votre entreprise.',
      value1: 'Professionnel',
      value1Desc: 'Expérience et expertise',
      value2: 'Chaleureux',
      value2Desc: 'Approche personnelle',
      value3: 'Fiable',
      value3Desc: 'Toujours pouvoir compter sur nous',
      closingText: 'Un partenaire qui évolue avec vous, anticipe et vous apporte la tranquillité d\'esprit — exactement quand vous en avez besoin.',
    },
    analytics: {
      title: 'Tableau de Bord Analytics',
      loading: 'Chargement des analytics...',
      error: 'Erreur lors du chargement des analytics',
      overview: {
        title: 'Aperçu',
        totalViews: 'Vues Totales',
        totalSubmissions: 'Devis',
        conversionRate: 'Conversion',
        avgScore: 'Score Moyen',
      },
      topPages: {
        title: 'Pages les Plus Populaires',
        page: 'Page',
        views: 'Vues',
      },
      recentLeads: {
        title: 'Leads Récents',
        company: 'Entreprise',
        services: 'Services',
        score: 'Score',
        date: 'Date',
        noLeads: 'Pas encore de leads',
      },
    },
    footer: {
      rights: 'Tous droits réservés.',
      privacyPolicy: 'Politique de confidentialité',
    },
    privacy: {
      title: 'Politique de confidentialité',
      lastUpdated: 'Dernière mise à jour',
      section1: {
        title: '1. Qui sommes-nous?',
        intro: 'YOPEX est responsable du traitement de vos données personnelles. Nos coordonnées sont:',
        company: 'Nom de l\'entreprise',
        website: 'Site web',
        email: 'Adresse e-mail',
        contact: 'Personne de contact',
      },
      section2: {
        title: '2. Quelles données collectons-nous?',
        intro: 'Lorsque vous vous inscrivez à notre newsletter ou mises à jour, nous collectons les informations suivantes:',
        firstName: 'Prénom',
        firstNameDesc: 'Pour vous adresser personnellement dans nos communications',
        email: 'Adresse e-mail',
        emailDesc: 'Pour vous envoyer des informations sur les services et développements YOPEX',
        ipAddress: 'Adresse IP',
        ipAddressDesc: 'Pour des raisons de sécurité et pour prouver votre consentement',
        timestamp: 'Horodatage de l\'inscription',
        timestampDesc: 'Pour enregistrer quand vous avez donné votre consentement',
      },
      section3: {
        title: '3. Pourquoi traitons-nous vos données?',
        purpose: 'Nous utilisons vos données uniquement pour vous informer sur les services, développements et actualités YOPEX. Vous ne recevrez que des mises à jour pertinentes pour lesquelles vous avez explicitement donné votre consentement.',
        legal: 'La base juridique de ce traitement est votre consentement explicite (Article 6(1)(a) du RGPD).',
      },
      section4: {
        title: '4. Combien de temps conservons-nous vos données?',
        content: 'Nous conservons vos données pendant un maximum de 2 ans après votre dernier contact avec nous, ou jusqu\'à ce que vous vous désinscriviez de nos communications. Après cette période, vos données seront automatiquement supprimées de nos systèmes.',
      },
      section5: {
        title: '5. Quels sont vos droits?',
        intro: 'Vous disposez des droits suivants concernant vos données personnelles:',
        right1: 'Droit d\'accès',
        right1Desc: 'Vous pouvez demander quelles données nous conservons sur vous',
        right2: 'Droit de rectification',
        right2Desc: 'Vous pouvez demander la correction de données incorrectes',
        right3: 'Droit à l\'effacement',
        right3Desc: 'Vous pouvez demander la suppression de vos données',
        right4: 'Droit à la limitation',
        right4Desc: 'Vous pouvez demander la limitation du traitement de vos données',
        right5: 'Droit d\'opposition',
        right5Desc: 'Vous pouvez vous opposer au traitement de vos données',
        contact: 'Pour exercer ces droits, vous pouvez nous contacter à info@yopex.eu. Nous répondrons à votre demande dans un délai de 30 jours.',
      },
      section6: {
        title: '6. Se désabonner',
        content: 'Vous pouvez vous désabonner de nos communications à tout moment. Vous pouvez le faire via le lien de désinscription au bas de chaque e-mail que vous recevez de notre part. Après la désinscription, vous ne recevrez plus d\'e-mails de notre part, sauf si vous vous réinscrivez.',
        complaint: 'Si vous avez une plainte concernant la manière dont nous traitons vos données, vous pouvez nous contacter. Vous avez également le droit de déposer une plainte auprès de l\'autorité néerlandaise de protection des données.',
      },
      section7: {
        title: '7. Sécurité',
        content: 'Nous prenons des mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre la perte ou le traitement illicite. Vos données sont stockées en toute sécurité et ne sont accessibles qu\'au personnel autorisé.',
      },
      section8: {
        title: '8. Modifications de cette politique de confidentialité',
        content: 'Nous pouvons mettre à jour cette politique de confidentialité de temps en temps. La version la plus récente se trouve toujours sur cette page. Nous vous recommandons de consulter régulièrement cette politique de confidentialité pour rester informé de tout changement.',
      },
    },
    unsubscribe: {
      title: 'Se désabonner',
      processing: 'Désinscription en cours...',
      success: 'Vous vous êtes désabonné avec succès de nos e-mails. Vous ne recevrez plus de messages de notre part.',
      error: 'Une erreur s\'est produite lors de la désinscription. Veuillez réessayer ou nous contacter à info@yopex.eu',
      alreadyUnsubscribed: 'Vous vous êtes déjà désabonné de nos e-mails.',
      resubscribe: 'Voulez-vous vous réabonner? Allez à la page d\'accueil.',
      goHome: 'Aller à la page d\'accueil',
    },
    consent: {
      checkbox: 'Oui, je souhaite recevoir des informations sur les services et développements YOPEX par e-mail',
      privacyLink: 'Vous pouvez vous désabonner à tout moment. Consultez notre',
      required: 'Vous devez donner votre consentement pour continuer',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      aboutUs: 'Sobre Nosotros',
      whyYOPEX: 'Por Qué YOPEX',
      howWeWork: 'Cómo trabajamos',
      services: 'Servicios',
      contact: 'Contacto',
      requestQuote: 'Solicitar Presupuesto',
    },
    home: {
      hero: {
        title: 'YOPEX organiza tu operación completa.',
        description: 'Desde logística y fulfillment hasta cadena de suministro y servicio al cliente: te apoyamos completamente y pensamos activamente contigo. Un socio, un punto de contacto, máxima tranquilidad y crecimiento escalable.',
        moreInfo: '¿Quieres saber más sobre quiénes somos y qué representamos?',
        aboutUs: 'Sobre Nosotros',
      },
      motto: 'Creamos espacio. Espacio para crecer, espacio para desarrollarse, espacio para volver a ser emprendedor.',
      services: {
        title: 'Nuestros Servicios',
        subtitle: 'Descubre cómo podemos apoyar tu negocio',
        warehousing: 'Almacenamiento',
        fulfilment: 'Fulfillment',
        supplyChain: 'Cadena de Suministro',
        luchtvracht: 'Carga Aérea',
        zeevracht: 'Carga Marítima',
        customerService: 'Servicio al Cliente',
      },
      newsletter: {
        title: 'Mantente Informado',
        description: 'YOPEX está al comienzo de un nuevo viaje. ¿Quieres saber más sobre cómo ayudamos a los empresarios a volver a ser empresarios? Deja tus datos y recibe más información.',
        firstNameLabel: 'Nombre',
        firstNamePlaceholder: 'Tu nombre',
        emailLabel: 'Dirección de Correo Electrónico',
        emailPlaceholder: 'tu@email.es',
        submitButton: 'Mantenme informado',
        submitting: 'Por favor espera...',
        successTitle: '¡Gracias por tu interés!',
        successMessage: 'Revisa tu bandeja de entrada para obtener más información de Danny Laban.',
      },
      cta: {
        question: '¿Listo para comenzar?',
        contact: 'Contacto',
        requestQuote: 'Solicitar Presupuesto',
      },
    },
    aboutUs: {
      title: 'Sobre YOPEX',
      intro: 'YOPEX es tu socio en apoyo operativo completo. Desde almacenamiento y fulfillment hasta gestión de la cadena de suministro y servicio al cliente - nos encargamos de todo. Con un solo punto de contacto, máxima flexibilidad y experiencia comprobada, ayudamos a tu negocio a crecer de forma escalable.',
      mission: {
        title: 'Nuestra Misión',
        content: 'Creemos en aliviar completamente a nuestros clientes. Al hacernos cargo de todos los procesos operativos, los empresarios pueden centrarse en lo que realmente importa: hacer crecer e innovar su negocio.',
      },
      vision: {
        title: 'Nuestra Visión',
        content: 'Aspiramos a un futuro en el que las empresas no tengan que preocuparse por la complejidad logística. A través de la automatización inteligente, decisiones basadas en datos y servicio personalizado, construimos asociaciones a largo plazo.',
      },
      values: {
        title: 'Nuestros Valores',
        reliability: 'Confiabilidad',
        reliabilityDesc: 'Hacemos lo que prometemos y estamos ahí cuando nos necesitas.',
        flexibility: 'Flexibilidad',
        flexibilityDesc: 'Nos adaptamos a tus necesidades y crecemos con tu negocio.',
        innovation: 'Innovación',
        innovationDesc: 'Seguimos invirtiendo en nuevas tecnologías y mejoras.',
        partnership: 'Asociación',
        partnershipDesc: 'Pensamos juntos, asesoramos proactivamente y somos una extensión de tu equipo.',
      },
      cta: {
        question: '¿Curioso por saber qué podemos hacer por ti?',
        contact: 'Contacto',
        requestQuote: 'Solicitar Presupuesto',
      },
    },
    contact: {
      title: 'Contáctanos',
      subtitle: 'Estamos encantados de ayudarte',
      form: {
        name: 'Nombre',
        email: 'Correo Electrónico',
        phone: 'Número de Teléfono',
        message: 'Mensaje',
        submit: 'Enviar Mensaje',
        sending: 'Enviando...',
        success: '¡Mensaje enviado con éxito!',
        error: 'Algo salió mal. Por favor, inténtalo de nuevo.',
      },
      info: {
        title: 'Información de Contacto',
        address: 'Dirección',
        addressLine1: 'YOPEX Logistics',
        addressLine2: 'Rotterdam, Países Bajos',
        phone: 'Teléfono',
        email: 'Correo Electrónico',
      },
    },
    quote: {
      title: 'Solicitar Presupuesto',
      subtitle: 'Cuéntanos sobre tu proyecto',
      steps: {
        personal: 'Información Personal',
        service: 'Seleccionar Servicios',
        details: 'Detalles Adicionales',
      },
      personalInfo: {
        title: 'Información Personal',
        companyName: 'Nombre de la Empresa',
        contactPerson: 'Persona de Contacto',
        email: 'Dirección de Correo Electrónico',
        phone: 'Número de Teléfono',
      },
      serviceSelection: {
        title: '¿Qué servicios te interesan?',
        warehousing: 'Almacenamiento',
        fulfilment: 'Fulfillment',
        supplyChain: 'Gestión de la Cadena de Suministro',
        luchtvracht: 'Carga Aérea',
        zeevracht: 'Carga Marítima',
        customerService: 'Servicio al Cliente',
      },
      additionalInfo: {
        title: 'Información Adicional',
        description: 'Descripción de tu proyecto',
        timeline: 'Fecha de inicio deseada',
        budget: 'Presupuesto estimado',
        budgetOptions: {
          below10k: 'Menos de 10.000 €',
          between10k50k: '10.000 € - 50.000 €',
          between50k100k: '50.000 € - 100.000 €',
          above100k: 'Más de 100.000 €',
          unknown: 'Aún no estoy seguro',
        },
      },
      navigation: {
        back: 'Anterior',
        next: 'Siguiente',
        submit: 'Enviar Solicitud',
        submitting: 'Enviando...',
      },
      success: {
        title: '¡Solicitud Enviada con Éxito!',
        message: 'Nos pondremos en contacto contigo lo antes posible.',
        backToHome: 'Volver al Inicio',
      },
      error: {
        fillRequired: 'Por favor, completa todos los campos obligatorios',
        selectService: 'Por favor, selecciona al menos un servicio',
        submitError: 'Algo salió mal. Por favor, inténtalo de nuevo.',
      },
    },
    services: {
      backToHome: 'Volver al inicio',
      contact: 'Contacto',
      requestQuote: 'Solicitar Presupuesto',
      comingSoon: 'contenido próximamente',
      warehousing: {
        title: 'Almacenamiento',
        description: 'Soluciones de almacenamiento profesionales para tus productos',
      },
      fulfilment: {
        title: 'Fulfillment',
        description: 'Procesamiento completo de pedidos de A a Z',
      },
      supplyChain: {
        title: 'Cadena de Suministro',
        description: 'Optimiza tu cadena de suministro completa',
      },
      luchtvracht: {
        title: 'Carga Aérea',
        description: 'Servicios de carga aérea rápidos y confiables',
        subtitle: 'Rápido y confiable: tu carga aérea de A a Z',
        intro1: 'Con la carga aérea, te aseguras de que tus productos lleguen rápidamente y de forma segura - ideal para envíos urgentes o picos estacionales.',
        intro2: 'En YOPEX, gestionamos el proceso completo: desde la manipulación en el aeropuerto hasta el almacenamiento en nuestro almacén y el envío al cliente final.',
        highlight: 'Velocidad, confiabilidad e integración completa con almacenamiento y fulfillment',
        section1Title: 'Cómo funciona nuestra carga aérea',
        section1Intro: 'Organizamos todo el proceso para que puedas centrarte en tu negocio:',
        feature1Title: 'Manipulación en aeropuerto',
        feature1Desc: 'Nos encargamos de aduanas, documentos y recepción de tu carga aérea',
        feature2Title: 'Transporte a nuestro almacén',
        feature2Desc: 'Transferencia rápida y segura a nuestras instalaciones',
        feature3Title: 'Procesamiento de entrada',
        feature3Desc: 'Inspección, registro y almacenamiento de tus productos',
        feature4Title: 'Integración de fulfillment',
        feature4Desc: 'Inmediatamente listo para procesamiento de pedidos y entrega',
        feature5Title: 'Seguimiento en tiempo real',
        feature5Desc: 'Visibilidad completa de tu envío desde la llegada',
        feature6Title: 'Soluciones flexibles',
        feature6Desc: 'Desde pequeños envíos express hasta pallets grandes',
        section1Outro: 'Sin complicaciones con diferentes partes - organizamos todo para ti.',
        section2Title: '¿Para quién es interesante la carga aérea?',
        section2Intro: 'La carga aérea es la solución ideal cuando la velocidad y la confiabilidad son primordiales:',
        audience1Title: 'Envíos urgentes',
        audience1Desc: 'Lanzamientos de productos, piezas de repuesto o reabastecimientos urgentes',
        audience2Title: 'Productos de rotación rápida',
        audience2Desc: 'Evita problemas de stock con reabastecimiento rápido',
        audience3Title: 'Picos estacionales',
        audience3Desc: 'Inventario adicional rápidamente disponible durante períodos ocupados',
        audience4Title: 'Productos de valor',
        audience4Desc: 'Menor tiempo de entrega significa menos riesgo y compromiso de capital',
        audience5Title: 'Mercados de prueba',
        audience5Desc: 'Entrega rápidamente pequeños volúmenes para probar nuevos mercados',
        section2Outro: 'Nuestra experiencia en almacenamiento y fulfillment permite una operación inmediata tras la llegada.',
        section3Title: 'De fábrica a cliente final',
        section3Intro: 'Ofrecemos una solución completa puerta a puerta:',
        chainTitle: 'La cadena completa',
        chain1: 'Fábrica',
        chain2: 'Carga Aérea',
        chain3: 'Almacén',
        chain4: 'Fulfillment',
        chain5: 'Cliente Final',
        section3Outro: 'Sin complicaciones con pasos intermedios - aseguramos transiciones fluidas entre todas las fases.',
        section4Title: 'Consejos para uso óptimo',
        section4Intro: 'Aprovecha al máximo la carga aérea:',
        advice1Title: 'Planificar con anticipación',
        advice1Desc: 'Infórmanos oportunamente sobre llegadas esperadas para una planificación óptima',
        advice2Title: 'Consolidar cuando sea posible',
        advice2Desc: 'Combina varios productos en un envío para ahorrar costos',
        advice3Title: 'Pensar en la documentación',
        advice3Desc: 'Los documentos completos aceleran significativamente el despacho aduanero',
        advice4Title: 'Vincular a planificación de inventario',
        advice4Desc: 'Usa la carga aérea rápida tácticamente dentro de tu estrategia más amplia de cadena de suministro',
        section4Outro: 'Nuestros expertos en cadena de suministro están encantados de ayudarte a encontrar el mejor enfoque.',
        section5Title: '¿Por qué carga aérea a través de YOPEX?',
        section5Intro: 'Combinamos velocidad con apoyo operativo completo:',
        value1Title: 'Un solo punto de contacto',
        value1Desc: 'Del aeropuerto al cliente final - todo bajo un mismo techo',
        value2Title: 'Inmediatamente operativo',
        value2Desc: 'Integración perfecta con nuestros servicios de almacén y fulfillment',
        value3Title: 'Equipo experimentado',
        value3Desc: 'Años de experiencia en logística internacional y e-commerce',
        ctaTitle: '¿Curioso sobre las posibilidades?',
        ctaDescription: 'Ponte en contacto para discutir cómo la carga aérea puede fortalecer tu cadena de suministro.',
      },
      zeevracht: {
        title: 'Carga Marítima',
        description: 'Soluciones de carga marítima rentables',
        subtitle: 'Confiable y escalable: contenedores a tu almacén',
        intro1: 'La carga marítima es la forma más rentable de importar volúmenes más grandes desde Asia u otros continentes. Perfecto para quienes buscan crecer estructuralmente sin preocuparse por el almacenamiento y la distribución.',
        intro2: 'En YOPEX, gestionamos la cadena completa: desde la recepción del contenedor en el puerto hasta el almacenamiento listo para fulfillment en nuestro almacén.',
        highlight: 'Del puerto al cliente - sin complicaciones',
        section1Title: 'Nuestros servicios de carga marítima',
        section1Intro: 'Nos encargamos del proceso completo:',
        feature1Title: 'Manipulación de contenedores',
        feature1Desc: 'Aduanas, documentos y recepción de contenedores FCL y LCL',
        feature2Title: 'Transporte al almacén',
        feature2Desc: 'Transferencia directa a nuestras instalaciones de almacenamiento',
        feature3Title: 'Descarga e inspección',
        feature3Desc: 'Descarga profesional y control de calidad de tus mercancías',
        feature4Title: 'Almacenamiento y gestión',
        feature4Desc: 'Almacenamiento eficiente con visibilidad de inventario en tiempo real',
        feature5Title: 'Preparación de fulfillment',
        feature5Desc: 'Etiquetado, agrupación y preparación para procesamiento inmediato de pedidos',
        feature6Title: 'Escala flexible',
        feature6Desc: 'Desde pallets (LCL) hasta contenedores completos (FCL)',
        section1Outro: 'Un solo punto de contacto para tu cadena de suministro completa - desde la llegada al puerto hasta la entrega al cliente final.',
        section2Title: '¿Para quién es interesante la carga marítima?',
        section2Intro: 'La carga marítima es ideal cuando el volumen y el costo son más importantes que la velocidad:',
        audience1Title: 'Primera importación',
        audience1Desc: 'Comienza con volúmenes LCL más pequeños y escala a FCL',
        audience2Title: 'Marcas de e-commerce',
        audience2Desc: 'Construye inventario y déjanos manejar el fulfillment',
        audience3Title: 'Carga de pallets y contenedores',
        audience3Desc: 'Costo unitario óptimo para cantidades mayores',
        audience4Title: 'Construcción de inventario estratégico',
        audience4Desc: 'Planifica con anticipación y benefíciate de economías de escala',
        audience5Title: 'Desarrollo de productos',
        audience5Desc: 'Importa muestras o primer lote de producción de forma rentable',
        section2Outro: 'Guiamos tanto a principiantes como a importadores experimentados con consejos prácticos y soluciones flexibles.',
        section3Title: 'Del contenedor al cliente',
        section3Intro: 'La cadena completa - integrada perfectamente:',
        chainTitle: 'El proceso',
        chain1: 'Llegada del Contenedor',
        chain2: 'Descarga',
        chain3: 'Inspección',
        chain4: 'Preparación Fulfillment',
        chain5: 'Listo para Pedidos',
        section3Outro: 'A través de nuestra experiencia combinada en almacenamiento y fulfillment, estás inmediatamente operativo tras la llegada.',
        section4Title: 'Consejos para importar con éxito',
        section4Intro: 'Aprovecha al máximo la carga marítima:',
        advice1Title: 'Planificar tiempo de entrega de forma realista',
        advice1Desc: 'Cuenta con 4-8 semanas desde Asia, dependiendo del destino',
        advice2Title: 'Considerar LCL para pedidos de prueba',
        advice2Desc: 'Comienza pequeño y escala a FCL a medida que crecen los volúmenes',
        advice3Title: 'Documentación en orden',
        advice3Desc: 'Los documentos apropiados previenen retrasos en el despacho aduanero',
        advice4Title: 'Trabajar con previsiones',
        advice4Desc: 'Planifica múltiples envíos para disponibilidad constante de inventario',
        section4Outro: 'Nuestros especialistas en cadena de suministro están encantados de ayudar con la planificación y optimización.',
        section5Title: '¿Por qué carga marítima a través de YOPEX?',
        section5Intro: 'Proporcionamos apoyo completo - del puerto al cliente final:',
        value1Title: 'Solución total',
        value1Desc: 'Puerto, almacén, fulfillment y servicio al cliente bajo un mismo techo',
        value2Title: 'Inmediatamente operativo',
        value2Desc: 'Listo para vender después de la llegada - sin manejo adicional',
        value3Title: 'Crecimiento escalable',
        value3Desc: 'Desde principiante LCL hasta múltiples contenedores FCL por mes',
        ctaTitle: '¿Listo para importar?',
        ctaDescription: 'Ponte en contacto y descubre cómo la carga marítima puede acelerar tu crecimiento.',
      },
      customerService: {
        title: 'Servicio al Cliente',
        description: 'Servicio al cliente profesional para tus clientes',
      },
    },
    whyYOPEX: {
      title: '¿Por qué YOPEX?',
      subtitle: 'Nos hacemos cargo de las operaciones logísticas, dándote la libertad de hacer crecer tu negocio',
      intro1: 'El emprendimiento debería tratar sobre crecimiento, innovación y progreso comercial. No sobre apagar incendios diarios. Sin embargo, la realidad es diferente para muchos empresarios. Las agendas se llenan de actividades operativas: procesar pedidos, monitorear inventario, atender clientes, resolver problemas, organizar transporte, buscar personal, mantener sistemas. Antes de darte cuenta, estás trabajando largas jornadas de doce a quince horas, mientras el tiempo necesario para estrategia, marketing y desarrollo se desvanece en segundo plano.',
      highlight: 'Esto no es una excepción — es la realidad diaria de una gran parte del mercado. Investigaciones recientes muestran que más del 40% de los empresarios carecen estructuralmente de tiempo para enfocarse en el crecimiento. Además, casi el 60% indica que los procesos internos obstaculizan la escalabilidad de su empresa. La presión operativa cuesta tiempo, energía y finalmente ingresos.',
      intro2: 'YOPEX fue creado para cambiar exactamente eso. Creamos espacio. Espacio para crecer. Espacio para desarrollar. Espacio para ser empresario nuevamente.',
      section1Title: 'Más que solo logística',
      section1Text1: 'Somos un proveedor de servicios logísticos que va mucho más allá del almacenamiento, fulfillment y transporte solamente. Cuando nos hacemos cargo completamente de la logística y los procesos operativos, surge paz en tu organización. Sin desafíos de personal, sin estrés de inventario, sin interrupciones operativas diarias — puedes enfocarte nuevamente en marketing, ventas y desarrollo de productos.',
      section1Text2: 'Las empresas que externalizan su logística crecen demostrablemente más rápido, porque cada minuto que se libera puede ser reinvertido en ingresos y crecimiento estratégico.',
      section2Title: 'Tus ventajas de un vistazo',
      benefit1Title: 'Más enfoque en el crecimiento',
      benefit1Desc: 'Dedica tu tiempo a la estrategia, ventas y marketing en lugar de incendios operativos.',
      benefit2Title: 'Recupera tu tiempo',
      benefit2Desc: 'No más jornadas laborales de doce a quince horas en tareas operativas que drenan tu energía.',
      benefit3Title: 'Sin estrés de personal',
      benefit3Desc: 'Sin problemas con reclutamiento, enfermedad, rotación o planificación de capacidad en tu almacén.',
      benefit4Title: 'Ejecución profesional',
      benefit4Desc: 'Equipo especializado con experiencia, sistemas y procesos que te llevaría años construir tú mismo.',
      benefit5Title: 'Escalable de forma flexible',
      benefit5Desc: 'Crece sin inversiones en edificios, equipo o personal adicional. Escalamos contigo.',
      benefit6Title: 'Socio proactivo',
      benefit6Desc: 'Pensamos junto contigo, identificamos oportunidades y resolvemos problemas antes de que te alcancen.',
      section3Title: 'Un account manager operativo dedicado como tu punto de contacto',
      section3Text1: 'YOPEX no trabaja para ti, sino contigo. Como una extensión de tu empresa. Por eso obtienes un account manager operativo dedicado como tu punto de contacto central. Esta persona mantiene las líneas, se comunica con todos los departamentos internos dentro de YOPEX y asegura que tu operación siga avanzando sin que tengas que intervenir.',
      section3Text2: 'Señalamos escaseces de inventario inminentes, asesoramos sobre momentos de compra, analizamos datos del WMS y resolvemos desafíos operativos antes de que te alcancen. Obtienes información, nosotros nos encargamos del trabajo.',
      section3Highlight: 'Esto crea espacio. Espacio real. Más tiempo para ventas. Más energía para construir. Más espacio para crecer.',
      section4Title: '¿YOPEX en una frase?',
      section4Text: 'Nos hacemos cargo de las operaciones logísticas, dándote la libertad de hacer crecer tu negocio.',
      value1: 'Profesional',
      value1Desc: 'Experiencia y expertise',
      value2: 'Cálido',
      value2Desc: 'Enfoque personal',
      value3: 'Confiable',
      value3Desc: 'Siempre poder contar con nosotros',
      closingText: 'Un socio que se mueve contigo, piensa con anticipación y te da tranquilidad — exactamente cuando lo necesitas.',
    },
    analytics: {
      title: 'Panel de Analytics',
      loading: 'Cargando analytics...',
      error: 'Error al cargar analytics',
      overview: {
        title: 'Resumen',
        totalViews: 'Vistas Totales',
        totalSubmissions: 'Presupuestos',
        conversionRate: 'Conversión',
        avgScore: 'Puntuación Media',
      },
      topPages: {
        title: 'Páginas Más Populares',
        page: 'Página',
        views: 'Vistas',
      },
      recentLeads: {
        title: 'Leads Recientes',
        company: 'Empresa',
        services: 'Servicios',
        score: 'Puntuación',
        date: 'Fecha',
        noLeads: 'Aún no hay leads',
      },
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      privacyPolicy: 'Política de privacidad',
    },
    privacy: {
      title: 'Política de privacidad',
      lastUpdated: 'Última actualización',
      section1: {
        title: '1. ¿Quiénes somos?',
        intro: 'YOPEX es responsable del tratamiento de sus datos personales. Nuestros datos de contacto son:',
        company: 'Nombre de la empresa',
        website: 'Sitio web',
        email: 'Dirección de correo electrónico',
        contact: 'Persona de contacto',
      },
      section2: {
        title: '2. ¿Qué datos recopilamos?',
        intro: 'Cuando se suscribe a nuestro boletín o actualizaciones, recopilamos la siguiente información:',
        firstName: 'Nombre',
        firstNameDesc: 'Para dirigirnos a usted personalmente en nuestras comunicaciones',
        email: 'Dirección de correo electrónico',
        emailDesc: 'Para enviarle información sobre los servicios y desarrollos de YOPEX',
        ipAddress: 'Dirección IP',
        ipAddressDesc: 'Con fines de seguridad y para demostrar su consentimiento',
        timestamp: 'Marca de tiempo de suscripción',
        timestampDesc: 'Para registrar cuándo dio su consentimiento',
      },
      section3: {
        title: '3. ¿Por qué procesamos sus datos?',
        purpose: 'Utilizamos sus datos únicamente para informarle sobre los servicios, desarrollos y noticias de YOPEX. Solo recibirá actualizaciones relevantes para las que haya dado su consentimiento explícito.',
        legal: 'La base legal para este procesamiento es su consentimiento explícito (Artículo 6(1)(a) del RGPD).',
      },
      section4: {
        title: '4. ¿Cuánto tiempo conservamos sus datos?',
        content: 'Conservamos sus datos durante un máximo de 2 años después de su último contacto con nosotros, o hasta que cancele su suscripción a nuestras comunicaciones. Después de este período, sus datos se eliminarán automáticamente de nuestros sistemas.',
      },
      section5: {
        title: '5. ¿Cuáles son sus derechos?',
        intro: 'Tiene los siguientes derechos con respecto a sus datos personales:',
        right1: 'Derecho de acceso',
        right1Desc: 'Puede solicitar qué datos conservamos sobre usted',
        right2: 'Derecho de rectificación',
        right2Desc: 'Puede solicitar la corrección de datos incorrectos',
        right3: 'Derecho de supresión',
        right3Desc: 'Puede solicitar la eliminación de sus datos',
        right4: 'Derecho a la limitación',
        right4Desc: 'Puede solicitar la limitación del procesamiento de sus datos',
        right5: 'Derecho de oposición',
        right5Desc: 'Puede oponerse al procesamiento de sus datos',
        contact: 'Para ejercer estos derechos, puede contactarnos en info@yopex.eu. Responderemos a su solicitud dentro de los 30 días.',
      },
      section6: {
        title: '6. Cancelar suscripción',
        content: 'Puede cancelar su suscripción a nuestras comunicaciones en cualquier momento. Puede hacerlo a través del enlace para cancelar la suscripción en la parte inferior de cada correo electrónico que reciba de nosotros. Después de cancelar la suscripción, ya no recibirá correos electrónicos de nuestra parte, a menos que vuelva a suscribirse.',
        complaint: 'Si tiene una queja sobre cómo manejamos sus datos, puede contactarnos. También tiene derecho a presentar una queja ante la Autoridad Holandesa de Protección de Datos.',
      },
      section7: {
        title: '7. Seguridad',
        content: 'Tomamos medidas técnicas y organizativas apropiadas para proteger sus datos personales contra pérdidas o procesamientos ilícitos. Sus datos se almacenan de forma segura y solo son accesibles para personal autorizado.',
      },
      section8: {
        title: '8. Cambios en esta política de privacidad',
        content: 'Podemos actualizar esta política de privacidad de vez en cuando. La versión más reciente siempre se puede encontrar en esta página. Le recomendamos que consulte regularmente esta política de privacidad para mantenerse informado de cualquier cambio.',
      },
    },
    unsubscribe: {
      title: 'Cancelar suscripción',
      processing: 'Cancelando suscripción...',
      success: 'Se ha dado de baja exitosamente de nuestros correos electrónicos. Ya no recibirá mensajes de nuestra parte.',
      error: 'Ocurrió un error al cancelar la suscripción. Inténtelo de nuevo o contáctenos en info@yopex.eu',
      alreadyUnsubscribed: 'Ya se ha dado de baja de nuestros correos electrónicos.',
      resubscribe: '¿Quiere volver a suscribirse? Vaya a la página de inicio.',
      goHome: 'Ir a la página de inicio',
    },
    consent: {
      checkbox: 'Sí, quiero recibir información sobre los servicios y desarrollos de YOPEX por correo electrónico',
      privacyLink: 'Puede cancelar su suscripción en cualquier momento. Consulte nuestra',
      required: 'Debe dar su consentimiento para continuar',
    },
  },
};
