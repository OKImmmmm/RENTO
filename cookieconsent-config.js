// Load the cookie consent script asynchronously
const cookieConsentLink = 'https://cdn.jsdelivr.net/gh/orestbida/cookieconsent@v3.0.1/dist/cookieconsent.umd.js'

const ccAsyncLoading = () => {
  const script = document.createElement('script');
  script.src = cookieConsentLink;
  script.async = true;
  document.head.appendChild(script);
}
ccAsyncLoading();

const privacyPolicyLinks = {
  booqable: {
    en: '/cookies-policy',
    nl: '/nl/cookies-policy',
    de: '/de/cookies-policy',
    es: '/es/cookies-policy',
    fr: '/fr/cookies-policy',
    pt: '/pt/cookies-policy'
  },
  adobe: 'https://www.adobe.com/privacy/policy.html',
  figpii: 'https://www.figpii.com/privacy',
  google: 'https://business.safety.google/privacy/',
  hubspot: 'https://legal.hubspot.com/privacy-policy?hubs_content=www.hubspot.com/&hubs_content-cta=Privacy%20Policy',
  intercom: 'https://www.intercom.com/legal/privacy',
  meta: 'https://www.facebook.com/privacy/policy/?entry_point=data_policy_redirect&entry=0',
  microsoft: 'https://privacy.microsoft.com/en-us/privacystatement',
  reddit: 'https://www.reddit.com/policies/privacy-policy',
  twilio: 'https://www.twilio.com/en-us/legal/privacy'
}

const ccTranslations = {
  en: {
    consentModal: {
      title: 'Cookie preferences',
      description:
        "We use cookies to ensure you get the best experience on our website. Third-party cookies may also be used for ads personalization.",
      acceptAllBtn: 'Accept all',
      showPreferencesBtn: 'Manage cookies',
      footer: `<a href="${privacyPolicyLinks.booqable.en}" target="_blank">Cookies Policy</a>`
    },
    preferencesModal: {
      title: 'Manage cookie preferences',
      acceptAllBtn: 'Accept all',
      savePreferencesBtn: 'Save preferences',
      closeIconLabel: 'Close modal',
      serviceCounterLabel: 'Service|Services',
      sections: [
        {
          title: 'Your Privacy Choices',
          description:
            "In this panel you can express some preferences related to the processing of your personal information. If you allow Advertising cookies, your data may be used for personalization of ads across Google and other platforms. To deny your consent to the specific processing activities described below, switch the toggles to off and confirm you want to save your choices."
        },
        {
          title: 'Essential Cookies',
          description:
            "These cookies are essential for the proper functioning of the website and cannot be disabled.",
          linkedCategory: 'necessary',
          cookieTable: {
            headers: { name: 'Company', domain: 'Domain', desc: 'Description' },
            body: [
              {
                name: 'Booqable',
                domain: 'booqable.com',
                desc: `Booqable is an online rental software designed for small and medium-sized businesses, offering features like inventory management, order tracking, and integrated payment processing to streamline the rental process. <a href="${privacyPolicyLinks.booqable.en}" target="_blank">Learn more</a>`
              },
              {
                name: 'FigPii',
                domain: 'tracking-cdn.figpii.com',
                desc: `FigPii is an all-in-one conversion rate optimization (CRO) tool that provides features like A/B testing to help businesses improve their website's user experience and increase conversions. <a href="${privacyPolicyLinks.figpii}" target="_blank">Learn more</a>`
              },
              {
                name: 'Google Inc.',
                domain: 'googletagmanager.com',
                desc: `Google Inc. is an American multinational technology company that specializes in Internet-related services and products, which includes a search engine, cloud computing, software, and hardware. <a href="${privacyPolicyLinks.google}" target="_blank">Learn more</a>`
              },
              {
                name: 'Intercom',
                domain: 'intercom.com',
                desc: `Intercom is a customer communication platform that integrates various messaging tools to help businesses engage, support, and connect with their customers through personalized, chat-based interactions. <a href="${privacyPolicyLinks.intercom}" target="_blank">Learn more</a>`
              },
              {
                name: 'Segment',
                domain: 'cdn.segment.com',
                desc: `Segment provides the customer data infrastructure that helps businesses put their customers first. <a href="${privacyPolicyLinks.twilio}" target="_blank">Learn more</a>`
              }
            ]
          }
        },
        {
          title: 'Functional Cookies',
          description:
            "These cookies allow us to analyze your use of the site to evaluate and improve our performance. They may also be used to provide a better customer experience on this site.",
          linkedCategory: 'functional',
          cookieTable: {
            headers: { name: 'Company', domain: 'Domain', desc: 'Description' },
            body: [
              {
                name: 'Google Inc.',
                domain: 'google.com google-analytics.com',
                desc: `Google Inc. is an American multinational technology company that specializes in Internet-related services and products, which includes a search engine, cloud computing, software, and hardware. <a href="${privacyPolicyLinks.google}" target="_blank">Learn more</a>`
              },
              {
                name: 'Hubspot',
                domain: 'hubspot.com',
                desc: `HubSpot is a comprehensive inbound marketing, sales, and customer service software platform that helps companies attract visitors, convert leads, and delight customers through its integrated suite of tools. <a href="${privacyPolicyLinks.hubspot}" target="_blank">Learn more</a>`
              },
              {
                name: 'Microsoft',
                domain: 'c.clarity.ms clarity.ms',
                desc: `Microsoft is an American multinational technology corporation which produces computer software, consumer electronics, personal computers, and related services. <a href="${privacyPolicyLinks.microsoft}" target="_blank">Learn more</a>`
              }
            ]
          }
        },
        {
          title: 'Advertising Cookies',
          description:
            "Advertising cookies are set by advertising partners to collect information about site usage, communications, and other online services over time and across different browsers and devices. This data is utilized to display personalized advertisements deemed potentially interesting to users and to measure advertising effectiveness.",
          linkedCategory: 'advertising',
          cookieTable: {
            headers: { name: 'Company', domain: 'Domain', desc: 'Description'} ,
            body: [
              {
                name: 'Google Advertising',
                domain: 'google.com gstatic.com doubleclick.net',
                desc: `Google Ads is an online advertising platform developed by Google, where advertisers pay to display brief advertisements, service offerings, product listings, video content and generate mobile application installs within the Google ad network to web users. <a href="${privacyPolicyLinks.google}" target="_blank">Learn more</a>`
              },
              {
                name: 'Meta (Formerly Facebook)',
                domain: 'connect.facebook.net',
                desc: `Meta is a social technology company that enables people to connect, find communities, and grow businesses. <a href="${privacyPolicyLinks.meta}" target="_blank">Learn more</a>`
              },
              {
                name: 'Microsoft Advertising',
                domain: 'bing.com',
                desc: `Microsoft Advertising (formerly Bing Ads, Microsoft adCenter and MSN adCenter) is a service that provides pay per click advertising on the Bing search engine. <a href="${privacyPolicyLinks.microsoft}" target="_blank">Learn more</a>`
              },
              {
                name: 'Reddit Inc.',
                domain: 'reddit.com',
                desc: `Reddit is a social news aggregation, web content rating, and discussion website. <a href="${privacyPolicyLinks.reddit}" target="_blank">Learn more</a>`
              }
            ]
          }
        },
        {
          title: 'More information',
          description: `For any queries in relation to my policy on cookies and your choices, please <a href="#chat" onclick="window.Intercom('showNewMessage')">contact us</a>`
        }
      ]
    }
  },
  nl: {
    consentModal: {
      title: 'Cookievoorkeuren',
      description:
        "We gebruiken cookies om ervoor te zorgen dat u de beste ervaring op onze website krijgt. Cookies van derden kunnen ook worden gebruikt voor advertentiepersonalisatie.",
      acceptAllBtn: 'Accepteer alles',
      showPreferencesBtn: 'Beheer cookies',
      footer: `<a href="${privacyPolicyLinks.booqable.nl}" target="_blank">Cookiesbeleid</a>`
    },
    preferencesModal: {
      title: 'Beheer cookievoorkeuren',
      acceptAllBtn: 'Accepteer alles',
      savePreferencesBtn: 'Voorkeuren opslaan',
      closeIconLabel: 'Sluit modal',
      serviceCounterLabel: 'Dienst|Diensten',
      sections: [
        {
          title: 'Uw privacykeuzes',
          description:
            "In dit paneel kunt u enkele voorkeuren uitdrukken met betrekking tot de verwerking van uw persoonlijke informatie. Als je reclamecookies toestaat, kunnen je gegevens worden gebruikt voor de personalisatie van advertenties op Google en andere platforms. Om uw toestemming voor de specifieke verwerkingsactiviteiten hieronder beschreven te weigeren, schakel de schakelaars uit en bevestig dat u uw keuzes wilt opslaan."
        },
        {
          title: 'Essentiële Cookies',
          description:
            "Deze cookies zijn essentieel voor het goed functioneren van de website en kunnen niet worden uitgeschakeld.",
          linkedCategory: 'necessary',
          cookieTable: {
            headers: { name: 'Bedrijf', domain: 'Domein', desc: 'Beschrijving' },
            body: [
              {
                name: 'Booqable',
                domain: 'booqable.com',
                desc: `Booqable is een online verhuursoftware ontworpen voor kleine en middelgrote bedrijven, met functies zoals voorraadbeheer, ordertracking en geïntegreerde betalingsverwerking om het verhuurproces te stroomlijnen. <a href="${privacyPolicyLinks.booqable.en}" target="_blank">Bejijk meer</a>`
              },
              {
                name: 'FigPii',
                domain: 'tracking-cdn.figpii.com',
                desc: `FigPii is een alles-in-één conversieoptimalisatietool (CRO) die functies biedt zoals A/B-testen om bedrijven te helpen de gebruikerservaring van hun website te verbeteren en conversies te verhogen. <a href="${privacyPolicyLinks.figpii}" target="_blank">Bejijk meer</a>`
              },
              {
                name: 'Google Inc.',
                domain: 'googletagmanager.com',
                desc: `Google Inc. is een Amerikaans multinationaal technologiebedrijf dat gespecialiseerd is in op internet gerelateerde diensten en producten, waaronder een zoekmachine, cloudcomputing, software en hardware. <a href="${privacyPolicyLinks.google}" target="_blank">Bejijk meer</a>`
              },
              {
                name: 'Intercom',
                domain: 'intercom.com',
                desc: `Intercom is een platform voor klantcommunicatie dat verschillende berichtenhulpmiddelen integreert om bedrijven te helpen betrokken te raken, ondersteuning te bieden en verbinding te maken met hun klanten door middel van gepersonaliseerde, chatgebaseerde interacties. <a href="${privacyPolicyLinks.intercom}" target="_blank">Bekijk meer</a>`
              },
              {
                name: 'Segment',
                domain: 'cdn.segment.com',
                desc: `Segment biedt de klantgegevensinfrastructuur die bedrijven helpt hun klanten op de eerste plaats te zetten. <a href="${privacyPolicyLinks.twilio}" target="_blank">Bekijk meer</a>`
              }
            ]
          }
        },
        {
          title: 'Functionele Cookies',
          description:
            "Deze cookies stellen ons in staat uw gebruik van de site te analyseren om onze prestaties te evalueren en te verbeteren. Ze kunnen ook worden gebruikt om een betere klantenervaring op deze site te bieden.",
          linkedCategory: 'functional',
          cookieTable: {
            headers: { name: 'Bedrijf', domain: 'Domein', desc: 'Beschrijving' },
            body: [
              {
                name: 'Google Inc.',
                domain: 'google.com google-analytics.com',
                desc: `Google Inc. is een Amerikaans multinationaal technologiebedrijf dat gespecialiseerd is in op internet gerelateerde diensten en producten, waaronder een zoekmachine, cloudcomputing, software en hardware. <a href="${privacyPolicyLinks.google}" target="_blank">Bejijk meer</a>`
              },
              {
                name: 'Hubspot',
                domain: 'hubspot.com',
                desc: `HubSpot is een uitgebreid inbound marketing-, verkoop- en klantenservice softwareplatform dat bedrijven helpt bezoekers aan te trekken, leads te converteren en klanten te verrassen met zijn geïntegreerde suite van tools. <a href="${privacyPolicyLinks.hubspot}" target="_blank">Bekijk meer</a>`
              },
              {
                name: 'Microsoft',
                domain: 'c.clarity.ms clarity.ms',
                desc: `Microsoft is een Amerikaans multinationaal technologiebedrijf dat computer software, consumentenelektronica, persoonlijke computers en gerelateerde diensten produceert. <a href="${privacyPolicyLinks.microsoft}" target="_blank">Bekijk meer</a>`
              }
            ]
          }
        },
        {
          title: 'Advertentiecookies',
          description:
            "Advertentiecookies worden ingesteld door advertentiepartners om informatie te verzamelen over sitegebruik, communicatie en andere online diensten gedurende de tijd en via verschillende browsers en apparaten. Deze gegevens worden gebruikt om gepersonaliseerde advertenties weer te geven die mogelijk interessant zijn voor gebruikers en om de effectiviteit van advertenties te meten.",
          linkedCategory: 'advertising',
          cookieTable: {
            headers: { name: 'Bedrijf', domain: 'Domein', desc: 'Beschrijving' },
            body: [
              {
                name: 'Google Advertising',
                domain: 'google.com gstatic.com doubleclick.net',
                desc: `Google Ads is een online advertentieplatform ontwikkeld door Google, waar adverteerders betalen om korte advertenties, serviceaanbiedingen, productlijsten, video-inhoud te tonen en mobiele applicatie-installaties te genereren binnen het Google-advertentienetwerk voor webgebruikers. <a href="${privacyPolicyLinks.google}" target="_blank">Bejijk meer</a>`
              },
              {
                name: 'Meta (Voorheen Facebook)',
                domain: 'connect.facebook.net',
                desc: `Meta is een sociaal-technologisch bedrijf dat mensen in staat stelt te verbinden, gemeenschappen te vinden en bedrijven te laten groeien. <a href="${privacyPolicyLinks.meta}" target="_blank">Bekijk meer</a>`
              },
              {
                name: 'Microsoft Advertising',
                domain: 'bing.com',
                desc: `Microsoft Advertising (voorheen Bing Ads, Microsoft adCenter en MSN adCenter) is een dienst die pay-per-click-advertenties biedt op de Bing-zoekmachine. <a href="${privacyPolicyLinks.microsoft}" target="_blank">Bekijk meer</a>`
              },
              {
                name: 'Reddit Inc.',
                domain: 'reddit.com',
                desc: `Reddit is een sociaal nieuwsaggregatie-, webinhoudbeoordelings- en discussiewebsite. <a href="${privacyPolicyLinks.reddit}" target="_blank">Bekijk meer</a>`
              }
            ]
          }
        },
        {
          title: 'Meer informatie',
          description: `Voor vragen met betrekking tot mijn beleid over cookies en uw keuzes, kunt u <a href="#chat" onclick="window.Intercom('showNewMessage')">contact met ons opnemen</a>`,
        }
      ]
    }
  },
  de: {
    consentModal: {
      title: 'Cookie-Einstellungens',
      description:
        "Wir verwenden Cookies, um sicherzustellen, dass Sie die beste Erfahrung auf unserer Website machen. Drittanbieter-Cookies können auch zur Personalisierung von Werbung verwendet werden.",
      acceptAllBtn: 'Alle akzeptieren',
      showPreferencesBtn: 'Cookies verwalten',
      footer: `<a href="${privacyPolicyLinks.booqable.de}" target="_blank">Cookie-Richtlinie</a>`
    },
    preferencesModal: {
      title: 'Cookie-Einstellungen verwalten',
      acceptAllBtn: 'Alle akzeptieren',
      savePreferencesBtn: 'Einstellungen speichern',
      closeIconLabel: 'Modal schließen',
      serviceCounterLabel: 'Dienst|Dienste',
      sections: [
        {
          title: 'Ihre Datenschutzeinstellungen',
          description: `In diesem Bereich können Sie einige Vorlieben bezüglich der Verarbeitung Ihrer persönlichen Informationen angeben. Wenn Sie Werbe-Cookies zulassen, können Ihre Daten zur Personalisierung von Anzeigen auf Google und anderen Plattformen verwendet werden. Um Ihre Zustimmung zu den unten beschriebenen spezifischen Verarbeitungsaktivitäten zu verweigern, schalten Sie die Umschalter aus und bestätigen Sie, dass Sie Ihre Auswahl speichern möchten.`
        },
        {
          title: 'Essentielle Cookies',
          description:
            "Diese Cookies sind für das ordnungsgemäße Funktionieren der Website unerlässlich und können nicht deaktiviert werden.",
          linkedCategory: 'necessary',
          cookieTable: {
            headers: { name: 'Unternehmen', domain: 'Domain', desc: 'Beschreibung' },
            body: [
              {
                name: 'Booqable',
                domain: 'booqable.com',
                desc: `Booqable ist eine Online-Verleihsoftware, die für kleine und mittelständische Unternehmen konzipiert ist und Funktionen wie Bestandsverwaltung, Bestellverfolgung und integrierte Zahlungsabwicklung bietet, um den Verleihprozess zu optimieren. <a href="${privacyPolicyLinks.booqable.en}" target="_blank">Mehr sehen</a>`
              },
              {
                name: 'FigPii',
                domain: 'tracking-cdn.figpii.com',
                desc: `FigPii ist ein All-in-One-Tool zur Optimierung der Konversionsrate (CRO), das Funktionen wie A/B-Tests bietet, um Unternehmen dabei zu helfen, die Benutzererfahrung auf ihrer Website zu verbessern und die Konversionen zu erhöhen. <a href="${privacyPolicyLinks.figpii}" target="_blank">Mehr sehen</a>`
              },
              {
                name: 'Google Inc.',
                domain: 'googletagmanager.com',
                desc: `Google Inc. ist ein amerikanisches multinationales Technologieunternehmen, das sich auf Internet-bezogene Dienste und Produkte spezialisiert hat, dazu gehören eine Suchmaschine, Cloud-Computing, Software und Hardware. <a href="${privacyPolicyLinks.google}" target="_blank">Mehr sehen</a>`
              },
              {
                name: 'Intercom',
                domain: 'intercom.com',
                desc: `Intercom ist eine Plattform für Kundenkommunikation, die verschiedene Messaging-Tools integriert, um Unternehmen dabei zu helfen, sich über personalisierte, chatbasierte Interaktionen mit ihren Kunden zu engagieren, zu unterstützen und zu verbinden. <a href="${privacyPolicyLinks.intercom}" target="_blank">Mehr sehen</a>`
              },
              {
                name: 'Segment',
                domain: 'cdn.segment.com',
                desc: `Segment bietet die Kunden-Dateninfrastruktur, die Unternehmen dabei hilft, ihre Kunden an die erste Stelle zu setzen. <a href="${privacyPolicyLinks.twilio}" target="_blank">Mehr sehen</a>`
              }
            ]
          }
        },
        {
          title: 'Funktionelle Cookies',
          description:
            "Diese Cookies ermöglichen es uns, Ihre Nutzung der Website zu analysieren, um unsere Leistung zu bewerten und zu verbessern. Sie können auch verwendet werden, um eine bessere Kundenerfahrung auf dieser Website zu bieten.",
          linkedCategory: 'functional',
          cookieTable: {
            headers: { name: 'Unternehmen', domain: 'Domain', desc: 'Beschreibung' },
            body: [
              {
                name: 'Google Inc.',
                domain: 'google.com google-analytics.com',
                desc: `Google Inc. ist ein amerikanisches multinationales Technologieunternehmen, das sich auf Internet-bezogene Dienste und Produkte spezialisiert hat, dazu gehören eine Suchmaschine, Cloud-Computing, Software und Hardware. <a href="${privacyPolicyLinks.google}" target="_blank">Mehr sehen</a>`
              },
              {
                name: 'Hubspot',
                domain: 'hubspot.com',
                desc: `HubSpot ist eine umfassende Plattform für Inbound-Marketing, Vertrieb und Kundenservice, die Unternehmen dabei hilft, Besucher anzuziehen, Leads zu konvertieren und Kunden durch ihr integriertes Toolset zu begeistern. <a href="${privacyPolicyLinks.hubspot}" target="_blank">Mehr sehen</a>`
              },
              {
                name: 'Microsoft',
                domain: 'c.clarity.ms clarity.ms',
                desc: `Microsoft ist ein amerikanisches multinationales Technologieunternehmen, das Computer-Software, Verbraucherelektronik, Personal Computer und verwandte Dienste produziert. <a href="${privacyPolicyLinks.microsoft}" target="_blank">Mehr sehen</a>`
              }
            ]
          }
        },
        {
          title: 'Werbungs-Cookies',
          description:
            "Werbe-Cookies werden von Werbepartnern gesetzt, um Informationen über die Nutzung der Website, Kommunikation und andere Online-Dienste im Laufe der Zeit und über verschiedene Browser und Geräte hinweg zu sammeln. Diese Daten werden genutzt, um personalisierte Werbung anzuzeigen, die potenziell interessant für die Nutzer ist, und um die Wirksamkeit von Werbung zu messen.",
          linkedCategory: 'advertising',
          cookieTable: {
            headers: { name: 'Unternehmen', domain: 'Domain', desc: 'Beschreibung' },
            body: [
              {
                name: 'Google Werbung',
                domain: 'google.com gstatic.com doubleclick.net',
                desc: `Google Ads ist eine Online-Werbeplattform, die von Google entwickelt wurde, auf der Werbetreibende dafür bezahlen, kurze Werbeanzeigen, Dienstleistungsangebote, Produktlisten, Videoinhalte zu zeigen und mobile Applikationsinstallationen im Google-Anzeigennetzwerk für Webnutzer zu generieren. <a href="${privacyPolicyLinks.google}" target="_blank">Mehr Sehen</a>`
              },
              {
                name: 'Meta (ehemals Facebook)',
                domain: 'connect.facebook.net',
                desc: `Meta ist ein soziales Technologieunternehmen, das Menschen ermöglicht, sich zu vernetzen, Gemeinschaften zu finden und Unternehmen zu entwickeln. <a href="${privacyPolicyLinks.meta}" target="_blank">Mehr sehen</a>`
              },
              {
                name: 'Microsoft Werbung',
                domain: 'bing.com',
                desc: `Microsoft Advertising (ehemals Bing Ads, Microsoft adCenter und MSN adCenter) ist ein Dienst, der Pay-per-Click-Werbung auf der Bing-Suchmaschine anbietet. <a href="${privacyPolicyLinks.microsoft}" target="_blank">Mehr sehen</a>`
              },
              {
                name: 'Reddit Inc.',
                domain: 'reddit.com',
                desc: `Reddit ist eine Social-News-Aggregation-, Webinhaltsbewertungs- und Diskussionsseite. <a href="${privacyPolicyLinks.reddit}" target="_blank">Mehr sehen</a>`
              }
            ]
          }
        },
        {
          title: 'Weitere Informationen',
          description: `Bei Fragen zu meiner Richtlinie bezüglich Cookies und Ihren Wahlmöglichkeiten, bitte <a href="#chat" onclick="window.Intercom('showNewMessage')">kontaktieren Sie uns</a>`
        }
      ]
    }
  },
  es: {
    consentModal: {
      title: 'Preferencias de cookies',
      description:
        "Usamos cookies para asegurarnos de que obtenga la mejor experiencia en nuestro sitio web. Las cookies de terceros también pueden usarse para la personalización de anuncios.",
      acceptAllBtn: 'Aceptar todas',
      showPreferencesBtn: 'Gestionar cookies',
      footer: `<a href="${privacyPolicyLinks.booqable.es}" target="_blank">Política de Cookies</a>`
    },
    preferencesModal: {
      title: 'Gestionar preferencias de cookies',
      acceptAllBtn: 'Aceptar todas',
      savePreferencesBtn: 'Guardar preferencias',
      closeIconLabel: 'Cerrar modal',
      serviceCounterLabel: 'Servicio|Servicios',
      sections: [
        {
          title: 'Tus opciones de privacidad',
          description:
            "En este panel puedes expresar algunas preferencias relacionadas con el procesamiento de tu información personal. Si permites las cookies de publicidad, tus datos pueden ser utilizados para la personalización de anuncios en Google y otras plataformas. Para negar tu consentimiento a las actividades de procesamiento específicas descritas a continuación, cambia los interruptores a desactivado y confirma que deseas guardar tus elecciones.",
        },
        {
          title: 'Cookies Esenciales',
          description:
            "Estas cookies son esenciales para el funcionamiento adecuado del sitio web y no se pueden desactivar.",
          linkedCategory: 'necessary',
          cookieTable: {
            headers: { name: 'Empresa', domain: 'Dominio', desc: 'Descripción' },
            body: [
              {
                name: 'Booqable',
                domain: 'booqable.com',
                desc: `Booqable es un software de alquiler en línea diseñado para pequeñas y medianas empresas, ofreciendo características como gestión de inventario, seguimiento de pedidos y procesamiento de pagos integrado para agilizar el proceso de alquiler. <a href="${privacyPolicyLinks.booqable.en}" target="_blank">Ver más</a>`
              },
              {
                name: 'FigPii',
                domain: 'tracking-cdn.figpii.com',
                desc: `FigPii es una herramienta todo en uno de optimización de la tasa de conversión (CRO) que proporciona características como pruebas A/B para ayudar a las empresas a mejorar la experiencia del usuario en su sitio web y aumentar las conversiones. <a href="${privacyPolicyLinks.figpii}" target="_blank">Ver más</a>`
              },
              {
                name: 'Google Inc.',
                domain: 'googletagmanager.com',
                desc: `Google Inc. es una compañía multinacional de tecnología estadounidense que se especializa en servicios y productos relacionados con Internet, lo que incluye un motor de búsqueda, computación en la nube, software y hardware. <a href="${privacyPolicyLinks.google}" target="_blank">Ver más</a>`
              },
              {
                name: 'Intercom',
                domain: 'intercom.com',
                desc: `Intercom es una plataforma de comunicación con clientes que integra diversas herramientas de mensajería para ayudar a las empresas a interactuar, apoyar y conectarse con sus clientes a través de interacciones personalizadas basadas en chat. <a href="${privacyPolicyLinks.intercom}" target="_blank">Ver más</a>`
              },
              {
                name: 'Segment',
                domain: 'cdn.segment.com',
                desc: `Segment proporciona la infraestructura de datos del cliente que ayuda a las empresas a poner a sus clientes en primer lugar. <a href="${privacyPolicyLinks.twilio}" target="_blank">Ver más</a>`
              }
            ]
          }
        },
        {
          title: 'Cookies Funcionales',
          description:
            "Estas cookies nos permiten analizar tu uso del sitio para evaluar y mejorar nuestro rendimiento. También pueden ser utilizadas para proporcionar una mejor experiencia al cliente en este sitio.",
          linkedCategory: 'functional',
          cookieTable: {
            headers: { name: 'Empresa', domain: 'Dominio', desc: 'Descripción' },
            body: [
              {
                name: 'Google Inc.',
                domain: 'google.com google-analytics.com',
                desc: `Google Inc. es una compañía multinacional de tecnología estadounidense que se especializa en servicios y productos relacionados con Internet, lo que incluye un motor de búsqueda, computación en la nube, software y hardware. <a href="${privacyPolicyLinks.google}" target="_blank">Ver más</a>`
              },
              {
                name: 'Hubspot',
                domain: 'hubspot.com',
                desc: `HubSpot es una plataforma integral de software de marketing, ventas y servicio al cliente que ayuda a las empresas a atraer visitantes, convertir leads y deleitar a los clientes a través de su conjunto integrado de herramientas. <a href="${privacyPolicyLinks.hubspot}" target="_blank">Ver más</a>`
              },
              {
                name: 'Microsoft',
                domain: 'c.clarity.ms clarity.ms',
                desc: `Microsoft es una corporación multinacional de tecnología estadounidense que produce software informático, electrónica de consumo, computadoras personales y servicios relacionados. <a href="${privacyPolicyLinks.microsoft}" target="_blank">Ver más</a>`
              }
            ]
          }
        },
        {
          title: 'Cookies de Publicidad',
          description:
            "Las cookies de publicidad son establecidas por socios publicitarios para recopilar información sobre el uso del sitio, las comunicaciones y otros servicios en línea a lo largo del tiempo y en diferentes navegadores y dispositivos. Estos datos se utilizan para mostrar anuncios personalizados considerados potencialmente interesantes para los usuarios y para medir la efectividad de la publicidad.",
          linkedCategory: 'advertising',
          cookieTable: {
            headers: { name: 'Empresa', domain: 'Dominio', desc: 'Descripción' },
            body: [
              {
                name: 'Publicidad de Google',
                domain: 'google.com gstatic.com doubleclick.net',
                desc: `Google Ads es una plataforma de publicidad en línea desarrollada por Google, donde los anunciantes pagan para mostrar anuncios breves, ofertas de servicios, listados de productos, contenido de video y generar instalaciones de aplicaciones móviles dentro de la red de anuncios de Google a usuarios de Internet. <a href="${privacyPolicyLinks.google}" target="_blank">Ver más</a>`
              },
              {
                name: 'Meta (Anteriormente Facebook)',
                domain: 'connect.facebook.net',
                desc: `Meta es una empresa de tecnología social que permite a las personas conectarse, encontrar comunidades y hacer crecer negocios. <a href="${privacyPolicyLinks.meta}" target="_blank">Ver más</a>`
              },
              {
                name: 'Publicidad de Microsoft',
                domain: 'bing.com',
                desc: `Microsoft Advertising (anteriormente Bing Ads, Microsoft adCenter y MSN adCenter) es un servicio que proporciona publicidad de pago por clic en el motor de búsqueda Bing. <a href="${privacyPolicyLinks.microsoft}" target="_blank">Ver más</a>`
              },
              {
                name: 'Reddit Inc.',
                domain: 'reddit.com',
                desc: `Reddit es un sitio web de agregación de noticias sociales, calificación de contenido web y discusión. <a href="${privacyPolicyLinks.reddit}" target="_blank">Ver más</a>`
              }
            ]
          }
        },
        {
          title: 'Más información',
          description: `Para cualquier consulta relacionada con mi política sobre cookies y tus elecciones, por favor <a href="#chat" onclick="window.Intercom('showNewMessage')">contáctanos</a>`
        }
      ]
    }
  },
  fr: {
    consentModal: {
      title: 'Préférences de cookies',
      description:
        "Nous utilisons des cookies pour nous assurer que vous bénéficiez de la meilleure expérience sur notre site web. Des cookies tiers peuvent également être utilisés pour la personnalisation des publicités.",
      acceptAllBtn: 'Tout accepter',
      showPreferencesBtn: 'Gérer les cookies',
      footer: `<a href="${privacyPolicyLinks.booqable.fr}" target="_blank">Politique de cookies</a>`,
    },
    preferencesModal: {
      title: 'Gérer les préférences de cookies',
      acceptAllBtn: 'Tout accepter',
      savePreferencesBtn: 'Sauvegarder les préférences',
      closeIconLabel: 'Fermer la fenêtre modale',
      serviceCounterLabel: 'Service|Services',
      sections: [
        {
          title: 'Vos choix de confidentialité',
          description:
            `Dans ce panneau, vous pouvez exprimer certaines préférences liées au traitement de vos informations personnelles. Si vous autorisez les cookies publicitaires, vos données peuvent être utilisées pour la personnalisation des annonces sur Google et d’autres plateformes. Pour refuser votre consentement aux activités de traitement spécifiques décrites ci-dessous, basculez les commutateurs sur off et confirmez que vous souhaitez enregistrer vos choix.`
        },
        {
          title: 'Cookies Essentiels',
          description:
            "Ces cookies sont essentiels au bon fonctionnement du site web et ne peuvent pas être désactivés.",
          linkedCategory: 'necessary',
          cookieTable: {
            headers: { name: 'Entreprise', domain: 'Domaine', desc: 'Description' },
            body: [
              {
                name: 'Booqable',
                domain: 'booqable.com',
                desc: `Booqable est un logiciel de location en ligne conçu pour les petites et moyennes entreprises, offrant des fonctionnalités telles que la gestion des stocks, le suivi des commandes et le traitement des paiements intégré pour rationaliser le processus de location. <a href="${privacyPolicyLinks.booqable.en}" target="_blank">Voir plus</a>`
              },
              {
                name: 'FigPii',
                domain: 'tracking-cdn.figpii.com',
                desc: `FigPii est un outil tout-en-un d'optimisation du taux de conversion (CRO) qui offre des fonctionnalités telles que des tests A/B pour aider les entreprises à améliorer l'expérience utilisateur de leur site web et à augmenter les conversions. <a href="${privacyPolicyLinks.figpii}" target="_blank">Voir plus</a>`
              },
              {
                name: 'Google Inc.',
                domain: 'googletagmanager.com',
                desc: `Google Inc. est une entreprise multinationale américaine de technologie spécialisée dans les services et produits liés à Internet, qui comprend un moteur de recherche, le cloud computing, des logiciels et du matériel. <a href="${privacyPolicyLinks.google}" target="_blank">Voir plus</a>`
              },
              {
                name: 'Intercom',
                domain: 'intercom.com',
                desc: `Intercom est une plateforme de communication client qui intègre divers outils de messagerie pour aider les entreprises à s'engager, soutenir et se connecter avec leurs clients grâce à des interactions personnalisées basées sur le chat. <a href="${privacyPolicyLinks.intercom}" target="_blank">Voir plus</a>`
              },
              {
                name: 'Segment',
                domain: 'cdn.segment.com',
                desc: `Segment fournit l'infrastructure de données client qui aide les entreprises à mettre leurs clients en premier. <a href="${privacyPolicyLinks.twilio}" target="_blank">Voir plus</a>`
              }
            ]
          }
        },
        {
          title: 'Cookies Fonctionnels',
          description:
            "Ces cookies nous permettent d'analyser votre utilisation du site pour évaluer et améliorer notre performance. Ils peuvent également être utilisés pour offrir une meilleure expérience client sur ce site.",
          linkedCategory: 'functional',
          cookieTable: {
            headers: { name: 'Entreprise', domain: 'Domaine', desc: 'Description' },
            body: [
              {
                name: 'Google Inc.',
                domain: 'google.com google-analytics.com',
                desc: `Google Inc. est une entreprise multinationale américaine de technologie spécialisée dans les services et produits liés à Internet, qui comprend un moteur de recherche, le cloud computing, des logiciels et du matériel. <a href="${privacyPolicyLinks.google}" target="_blank">Voir plus</a>`
              },
              {
                name: 'Hubspot',
                domain: 'hubspot.com',
                desc: `HubSpot est une plateforme logicielle complète de marketing entrant, de ventes et de service client qui aide les entreprises à attirer des visiteurs, à convertir des leads et à ravir les clients grâce à sa suite intégrée d'outils. <a href="${privacyPolicyLinks.hubspot}" target="_blank">Voir plus</a>`
              },
              {
                name: 'Microsoft',
                domain: 'c.clarity.ms clarity.ms',
                desc: `Microsoft est une entreprise multinationale américaine de technologie qui produit des logiciels informatiques, de l'électronique grand public, des ordinateurs personnels et des services associés. <a href="${privacyPolicyLinks.microsoft}" target="_blank">Voir plus</a>`
              }
            ]
          }
        },
        {
          title: 'Cookies Publicitaires',
          description:
            "Les cookies publicitaires sont définis par les partenaires publicitaires pour collecter des informations sur l’utilisation du site, les communications et d’autres services en ligne au fil du temps et sur différents navigateurs et appareils. Ces données sont utilisées pour afficher des publicités personnalisées jugées potentiellement intéressantes pour les utilisateurs et pour mesurer l’efficacité des publicités.",
          linkedCategory: 'advertising',
          cookieTable: {
            headers: { name: 'Entreprise', domain: 'Domaine', desc: 'Description' },
            body: [
              {
                name: 'Publicité Google',
                domain: 'google.com gstatic.com doubleclick.net',
                desc: `Google Ads est une plateforme de publicité en ligne développée par Google, où les annonceurs paient pour afficher de brèves publicités, des offres de services, des listes de produits, du contenu vidéo et générer des installations d'applications mobiles au sein du réseau publicitaire de Google pour les utilisateurs Internet. <a href="${privacyPolicyLinks.google}" target="_blank">Voir plus</a>`
              },
              {
                name: 'Meta (Anciennement Facebook)',
                domain: 'connect.facebook.net',
                desc: `Meta est une entreprise de technologie sociale qui permet aux gens de se connecter, de trouver des communautés et de développer des entreprises. <a href="${privacyPolicyLinks.meta}" target="_blank">Voir plus</a>`
              },
              {
                name: 'Publicité Microsoft',
                domain: 'bing.com',
                desc: `Microsoft Advertising (anciennement Bing Ads, Microsoft adCenter et MSN adCenter) est un service qui fournit de la publicité au paiement par clic sur le moteur de recherche Bing. <a href="${privacyPolicyLinks.microsoft}" target="_blank">Voir plus</a>`
              },
              {
                name: 'Reddit Inc.',
                domain: 'reddit.com',
                desc: `Reddit est un site web d’agrégation de nouvelles sociales, de notation de contenu web et de discussion. <a href="${privacyPolicyLinks.reddit}" target="_blank">Voir plus</a>`
              }
            ]
          }
        },
        {
          title: `Plus d'informations`,
          description: `Pour toute question relative à ma politique sur les cookies et vos choix, veuillez <a href="#chat" onclick="window.Intercom('showNewMessage')">nous contacter</a>`,
        }
      ]
    }
  },
  pt: {
    consentModal: {
      title: 'Preferências de cookiess',
      description:
        "Utilizamos cookies para garantir que você tenha a melhor experiência em nosso site. Cookies de terceiros também podem ser usados para a personalização de anúncios.",
      acceptAllBtn: 'Aceitar todos',
      showPreferencesBtn: 'Gerenciar cookies',
      footer: `<a href="${privacyPolicyLinks.booqable.pt}" target="_blank">Política de Cookies</a>`,
    },
    preferencesModal: {
      title: 'Gerenciar preferências de cookies',
      acceptAllBtn: 'Aceitar todos',
      savePreferencesBtn: 'Salvar preferências',
      closeIconLabel: 'Fechar modal',
      serviceCounterLabel: 'Serviço|Serviços',
      sections: [
        {
          title: 'Suas escolhas de privacidade',
          description: 'Neste painel, você pode expressar algumas preferências relacionadas ao processamento de suas informações pessoais. Se você permitir cookies de publicidade, seus dados poderão ser usados para a personalização de anúncios no Google e em outras plataformas. Para negar seu consentimento às atividades de processamento específicas descritas abaixo, desligue os interruptores e confirme que deseja salvar suas escolhas.',
        },
        {
          title: 'Cookies Essenciais',
          description:
            "Estes cookies são essenciais para o funcionamento adequado do site e não podem ser desativados.",
          linkedCategory: 'necessary',
          cookieTable: {
            headers: { name: 'Empresa', domain: 'Domínio', desc: 'Descrição' },
            body: [
              {
                name: 'Booqable',
                domain: 'booqable.com',
                desc: `Booqable é um software de aluguel online projetado para pequenas e médias empresas, oferecendo recursos como gerenciamento de inventário, rastreamento de pedidos e processamento de pagamentos integrado para otimizar o processo de aluguel. <a href="${privacyPolicyLinks.booqable.en}" target="_blank">Ver mais</a>`
              },
              {
                name: 'FigPii',
                domain: 'tracking-cdn.figpii.com',
                desc: `FigPii é uma ferramenta completa de otimização da taxa de conversão (CRO) que oferece recursos como testes A/B para ajudar as empresas a melhorar a experiência do usuário em seus sites e aumentar as conversões. <a href="${privacyPolicyLinks.figpii}" target="_blank">Ver mais</a>`
              },
              {
                name: 'Google Inc.',
                domain: 'googletagmanager.com',
                desc: `A Google Inc. é uma empresa multinacional de tecnologia americana que se especializa em serviços e produtos relacionados à Internet, incluindo um motor de busca, computação em nuvem, software e hardware. <a href="${privacyPolicyLinks.google}" target="_blank">Ver mais</a>`
              },
              {
                name: 'Intercom',
                domain: 'intercom.com',
                desc: `A Intercom é uma plataforma de comunicação com clientes que integra várias ferramentas de mensagens para ajudar as empresas a envolver, apoiar e conectar-se com seus clientes através de interações personalizadas baseadas em chat. <a href="${privacyPolicyLinks.intercom}" target="_blank">Ver mais</a>`
              },
              {
                name: 'Segment',
                domain: 'cdn.segment.com',
                desc: `Segment oferece a infraestrutura de dados do cliente que ajuda as empresas a colocar seus clientes em primeiro lugar. <a href="${privacyPolicyLinks.twilio}" target="_blank">Ver mais</a>`
              }
            ]
          }
        },
        {
          title: 'Cookies Funcionais',
          description:
            "Esses cookies nos permitem analisar seu uso do site para avaliar e melhorar nosso desempenho. Eles também podem ser usados para fornecer uma melhor experiência ao cliente neste site.",
          linkedCategory: 'functional',
          cookieTable: {
            headers: { name: 'Empresa', domain: 'Domínio', desc: 'Descrição' },
            body: [
              {
                name: 'Google Inc.',
                domain: 'google.com google-analytics.com',
                desc: `A Google Inc. é uma empresa multinacional de tecnologia americana que se especializa em serviços e produtos relacionados à Internet, incluindo um motor de busca, computação em nuvem, software e hardware. <a href="${privacyPolicyLinks.google}" target="_blank">Ver mais</a>`
              },
              {
                name: 'Hubspot',
                domain: 'hubspot.com',
                desc: `HubSpot é uma plataforma de software abrangente para marketing inbound, vendas e atendimento ao cliente que ajuda as empresas a atrair visitantes, converter leads e encantar clientes por meio de seu conjunto integrado de ferramentas. <a href="${privacyPolicyLinks.hubspot}" target="_blank">Ver mais</a>`
              },
              {
                name: 'Microsoft',
                domain: 'c.clarity.ms clarity.ms',
                desc: `A Microsoft é uma corporação multinacional de tecnologia americana que produz software de computador, eletrônicos de consumo, computadores pessoais e serviços relacionados. <a href="${privacyPolicyLinks.microsoft}" target="_blank">Ver mais</a>`
              }
            ]
          }
        },
        {
          title: 'Cookies de Publicidade',
          description:
            "Os cookies de publicidade são definidos por parceiros de publicidade para coletar informações sobre o uso do site, comunicações e outros serviços online ao longo do tempo e em diferentes navegadores e dispositivos. Esses dados são utilizados para exibir anúncios personalizados considerados potencialmente interessantes para os usuários e para medir a eficácia da publicidade.",
          linkedCategory: 'advertising',
          cookieTable: {
            headers: { name: 'Empresa', domain: 'Domínio', desc: 'Descrição' },
            body: [
              {
                name: 'Publicidade Google',
                domain: 'google.com gstatic.com doubleclick.net',
                desc: `Google Ads é uma plataforma de publicidade online desenvolvida pelo Google, onde os anunciantes pagam para exibir breves anúncios, ofertas de serviços, listagens de produtos, conteúdo de vídeo e instalar aplicativos móveis dentro da rede de anúncios do Google para usuários da web. <a href="${privacyPolicyLinks.google}" target="_blank">Ver mais</a>`
              },
              {
                name: 'Meta (Anteriormente Facebook)',
                domain: 'connect.facebook.net',
                desc: `A Meta é uma empresa de tecnologia social que permite às pessoas se conectarem, encontrarem comunidades e desenvolverem negócios. <a href="${privacyPolicyLinks.meta}" target="_blank">Ver mais</a>`
              },
              {
                name: 'Publicidade Microsoft',
                domain: 'bing.com',
                desc: `A Microsoft Advertising (anteriormente Bing Ads, Microsoft adCenter e MSN adCenter) é um serviço que oferece publicidade pay-per-click no motor de busca Bing. <a href="${privacyPolicyLinks.microsoft}" target="_blank">Ver mais</a>`
              },
              {
                name: 'Reddit Inc.',
                domain: 'reddit.com',
                desc: `Reddit é um site de agregação de notícias sociais, avaliação de conteúdo web e discussão. <a href="${privacyPolicyLinks.reddit}" target="_blank">Voir plus</a>`
              }
            ]
          }
        },
        {
          title: 'Mais informações',
          description: `Para qualquer dúvida relacionada à minha política sobre cookies e suas escolhas, por favor <a href="#chat" onclick="window.Intercom('showNewMessage')">entre em contato conosco</a>`,
        }
      ]
    }
  }
}

// Consent modal configuration
const ccModalConfig = {
  layout: 'box inline',
  position: 'bottom left',
  equalWeightButtons: true,
  flipButtons: false
}

// Preferences modal configuration
const ccPreferencesModalConfig = {
  layout: 'box',
  equalWeightButtons: true,
  flipButtons: false
}

// Consent options when users are in EU
const ccConfig = {
  categories: {
    necessary: { enabled: true, readOnly: true },
    functional: { enabled: true },
    advertising: { enabled: true },
  },
  guiOptions: {
    consentModal: ccModalConfig,
    preferencesModal: ccPreferencesModalConfig
  },
  language: {
    default: 'en',
    autoDetect: 'document',
    translations: ccTranslations
  }
}

// Map CookieConsent categories -> Consent Mode keys
const categoryToGcm = (accepted) => ({
  ad_storage:             accepted.includes('advertising') ? 'granted' : 'denied',
  ad_user_data:           accepted.includes('advertising') ? 'granted' : 'denied',
  ad_personalization:     accepted.includes('advertising') ? 'granted' : 'denied',
  analytics_storage:      accepted.includes('functional')  ? 'granted' : 'denied',
  personalization_storage:accepted.includes('functional')  ? 'granted' : 'denied',
  security_storage:       'granted',
  functionality_storage:  'granted'
});

// Single function to sync current choices to Google + Clarity
function syncConsentFromCC() {
  const prefs = CookieConsent.getUserPreferences();
  const accepted = prefs.acceptedCategories || [];

  // Google Consent Mode v2
  gtag('consent', 'update', categoryToGcm(accepted));

  if (categoryToGcm(accepted).ad_storage === 'granted') {
    dataLayer.push({ event: 'ad_storage' });
  }

  // Microsoft Clarity
  if (window.clarity) {
    window.clarity('consentv2', {
      ad_Storage:        categoryToGcm(accepted).ad_storage,
      analytics_Storage: categoryToGcm(accepted).analytics_storage
    });
  }
}

const whenCookieConsentReady = (callback) => {
  if (typeof window === 'undefined') return;
  if (window.CookieConsent) {
    callback();
    return;
  }

  let attempts = 0;
  const intervalId = setInterval(() => {
    if (window.CookieConsent) {
      clearInterval(intervalId);
      callback();
      return;
    }

    attempts += 1;
    if (attempts > 200) { // ~10 seconds
      clearInterval(intervalId);
      console.error('CookieConsent did not load');
    }
  }, 50);
};

// Event handler to initialize cookie consent based on location
let consentInitialized = false;

const fetchLocationAndSetConsent = async () => {
  if (consentInitialized) return;
  consentInitialized = true;

  if (isEU || isUndefined) {
    let hasUserInteracted = false;

    // Initialize cookie consent with callbacks
    CookieConsent.run({
      ...ccConfig,
      onConsent: () => {
        syncConsentFromCC();
        hasUserInteracted = true;
      },
      onChange: () => {
        syncConsentFromCC();
      }
    });

    // Check if user has existing consent when page loads
    setTimeout(() => {
      if (CookieConsent.validConsent()) {
        hasUserInteracted = true;
      }
    }, 100);

    const handleNavigation = () => {
      if (!hasUserInteracted) {
        CookieConsent.acceptCategory('all');
        syncConsentFromCC();
      }
    };

    // Listen for page navigation events
    window.addEventListener('beforeunload', handleNavigation);
    
    // Listen for popstate (back/forward navigation)
    window.addEventListener('popstate', handleNavigation);
  } else {
    CookieConsent.acceptCategory(['necessary','advertising', 'functional']);
    syncConsentFromCC();
  }
}

document.addEventListener('location:dataReady', () => whenCookieConsentReady(fetchLocationAndSetConsent))
document.addEventListener('location:dataUndefined', () => whenCookieConsentReady(fetchLocationAndSetConsent))

if (typeof window !== 'undefined' && (window.countryCode || window.isUndefined === true)) {
  whenCookieConsentReady(fetchLocationAndSetConsent);
}
