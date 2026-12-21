/**
 * SEO for the Spanish pages (/es/...), keyed by the ENGLISH page path, the
 * same keys as src/data/seo.ts. BaseLayout uses this when lang is 'es': title,
 * description and (optional) og title/description and JSON-LD come from here;
 * share image, robots and twitter card come from the English entry; the
 * canonical is the /es URL.
 *
 * Titles and descriptions the live Spanish site already had in Spanish are
 * reused (/es, /es/visit, /es/give, /es/events, /es/next-steps,
 * /es/preview-day description, /es/spanish, /es/card); the rest are new
 * translations of the English ones.
 *
 * jsonLd: Spanish versions of the English blocks. Pages with an FAQ (/ and
 * /visit) add their FAQPage block themselves from their own Spanish FAQ copy,
 * so the structured data always matches the visible questions.
 */
import type { PageSeo } from './seo';

export type PageSeoEs = Pick<PageSeo, 'title' | 'description'> &
  Partial<Pick<PageSeo, 'ogTitle' | 'ogDescription' | 'jsonLd'>>;

const address = {
  '@type': 'PostalAddress',
  streetAddress: '10700 Anderson Mill Rd',
  addressLocality: 'Austin',
  addressRegion: 'TX',
  postalCode: '78750',
  addressCountry: 'US',
};

export const seoEs: Record<string, PageSeoEs> = {
  '/': {
    title: "Dreamer's Church | Iglesia no denominacional en Austin, TX",
    description:
      'Iglesia no denominacional en Austin, TX. Acompáñenos los domingos a las 9:30 y 11:30 a. m., en 10700 Anderson Mill Rd. Traducción en vivo al español a las 11:30.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Church',
        '@id': 'https://dreamerschurch.com/#church',
        name: "Dreamer's Church",
        url: 'https://dreamerschurch.com/es',
        description:
          'Iglesia no denominacional en Austin, TX. Servicios los domingos a las 9:30 y 11:30 a. m., con traducción en vivo al español a las 11:30 a. m.',
        telephone: '+1-512-537-5871',
        email: 'admin@dreamers.church',
        address,
        areaServed: 'Austin, TX',
        knowsLanguage: ['en', 'es'],
        openingHoursSpecification: [
          { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '08:45', closes: '13:00' },
        ],
        subOrganization: { '@id': 'https://dreamerschurch.com/college#bible-college' },
        sameAs: [
          'https://www.facebook.com/dreamerschurchatx',
          'https://www.instagram.com/dreamerschurchatx/',
          'https://www.youtube.com/@DreamersChurch',
        ],
      },
    ],
  },
  '/beliefs': {
    title: "Lo que creemos | Dreamer's Church Austin",
    description:
      'Nuestras creencias fundamentales: la Biblia, Jesucristo, la Trinidad, el Espíritu Santo, el bautismo y la iglesia. Conoce lo que cree Dreamer’s Church en Austin.',
  },
  '/give': {
    title: "Dar en Línea | Dreamer's Church Austin",
    description:
      'Da de forma segura en línea o desde nuestra app, programa tus donaciones recurrentes o dona acciones. Tu generosidad ayuda a Dreamer’s Church a alcanzar a Austin y más allá.',
  },
  '/prayer-and-fasting': {
    title: "Oración y ayuno | Dreamer's Church Austin",
    description:
      'Acompaña a Dreamer’s Church en Austin en temporadas de oración y ayuno. Encuentra devocionales, guías y horarios para buscar a Dios juntos.',
  },
  '/worship': {
    title: "Adoración | Dreamer's Church Austin",
    description:
      'Vive una adoración llena del Espíritu en Dreamer’s Church en Austin y descubre cómo unirte a nuestra comunidad de adoración.',
  },
  '/small-groups': {
    title: "Grupos pequeños en Austin | Dreamer's Church",
    description:
      'Únete a un grupo pequeño en Dreamer’s Church en Austin. Forma amistades verdaderas y crece con un camino de discipulado de dos años. Inscríbete en línea.',
  },
  '/events': {
    title: "Próximos Eventos | Dreamer's Church Austin",
    description:
      'Descubre los próximos eventos en Dreamer’s Church en Austin, incluidos grupos pequeños, bautismos en agua, Encounter Day y campamento de jóvenes. Inscríbete en línea.',
  },
  '/spanish': {
    title: "Iglesia Cristiana en Austin | Dreamer's Church en Español",
    description:
      'Bienvenido a Dreamer’s Church en Austin, TX. Traducción en vivo al español los domingos a las 11:30 AM en 10700 Anderson Mill Rd.',
  },
  '/college': {
    title: "Dreamer's Bible College | Austin, TX",
    description:
      'Dreamer’s Bible College en Austin ofrece programas de 1, 2 y 4 años para crecer en la Palabra, descubrir tu llamado y servir en la iglesia local.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'EducationalOrganization',
        '@id': 'https://dreamerschurch.com/college#bible-college',
        name: "Dreamer's Bible College",
        alternateName: 'Dreamers Bible College',
        url: 'https://dreamerschurch.com/es/college',
        description:
          'Dreamer’s Bible College en Austin, Texas, es un programa de 1, 2 y 4 años que ayuda a los estudiantes a crecer en la Palabra, descubrir su llamado y adquirir experiencia práctica sirviendo en la iglesia local, incluidos dos viajes ministeriales dentro de los Estados Unidos.',
        parentOrganization: { '@type': 'Church', name: "Dreamer's Church", url: 'https://dreamerschurch.com/' },
        telephone: '+1-512-537-5871',
        email: 'admin@dreamers.church',
        address,
        areaServed: 'Austin, TX',
      },
    ],
  },
  '/blog': {
    title: "Blog | Dreamer's Church Austin",
    description:
      'Mensajes, noticias de la iglesia y recursos de fe de Dreamer’s Church en Austin, Texas. Crece en tu fe durante toda la semana.',
  },
  '/media': {
    title: "Mensajes y medios | Dreamer's Church Austin",
    description:
      'Mira los mensajes recientes, escucha música de adoración y ponte al día con las series de mensajes de Dreamer’s Church en Austin, Texas.',
  },
  '/next-steps': {
    title: "Next Steps: Conéctate | Dreamer's Church Austin",
    description:
      '¿Eres nuevo en Dreamer’s Church? Next Steps te ayuda a conocer a Dios, encontrar comunidad, descubrir tu propósito y marcar la diferencia sirviendo.',
  },
  '/preview-day': {
    title: "Preview Day del Bible College | Dreamer's Church Austin",
    description:
      'Vive la experiencia de un día de vida en el instituto bíblico en Dreamer’s Church en Austin. Acompáñanos en las clases, conoce a nuestros maestros y estudiantes, y haz todas tus preguntas.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: "Preview Day de Dreamer's Bible College",
        description:
          'Un día completo y gratuito para conocer la vida del Bible College en Dreamer’s Church en Austin. Acompáñanos en las clases, conoce a los maestros y a los estudiantes actuales, pasa tiempo con el equipo de liderazgo y haz tus preguntas. Abierto a cualquier persona de 16 años en adelante. Es necesario inscribirse y el cupo es limitado.',
        startDate: '2027-02-15T09:00:00-06:00',
        endDate: '2027-02-15T15:00:00-06:00',
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        isAccessibleForFree: true,
        typicalAgeRange: '16-',
        url: 'https://dreamerschurch.com/es/preview-day',
        inLanguage: 'es',
        location: { '@type': 'Place', name: "Dreamer's Church", address },
        organizer: { '@type': 'Church', name: "Dreamer's Church", url: 'https://dreamerschurch.com/' },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: 'https://dreamerschurch.com/es/preview-day',
        },
      },
    ],
  },
  '/visit': {
    title: "Visite Dreamer's Church | Horarios de domingo y qué esperar",
    description:
      '¿Estás planeando tu primera visita? Servicios dominicales a las 9:30 y 11:30 AM, café gratis, ministerio para niños y cómo vestir. 10700 Anderson Mill Rd, Austin.',
  },
  '/privacy-policy': {
    title: "Política de privacidad | Dreamer's Church Austin",
    description:
      'Cómo Dreamer’s Church en Austin, TX recopila y usa la información en dreamerschurch.com, incluidas las cookies y las herramientas de análisis.',
  },
  '/card': {
    title: "Dreamer's Church",
    description:
      'Bienvenidos a Dreamer’s Church Austin, una comunidad vibrante de creyentes dedicada a buscar a Dios juntos, un paso a la vez.',
  },
};

export function getSeoEs(path: string): PageSeoEs | undefined {
  return seoEs[path];
}
