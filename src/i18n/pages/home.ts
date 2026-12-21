/**
 * Copy for / and /es (src/components/pages/home/HomePage.astro).
 * English is the live wording exactly; Spanish reuses the live /es wording
 * where it was already Spanish (capture/content/es/index.json) and translates
 * the rest.
 *
 * Times, address and links come from src/data/site.ts; the event cards come
 * from src/data/events.ts, with the Spanish card text in `es.events` below
 * (keyed by event id; an event without an entry falls back to English).
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

/** A SectionHeading line (any number of lines per heading). */
type HeadingLine = string | { text: string; color?: string };

const en = {
  hero: {
    /** Each line is split into letters for the staggered fade-in. */
    lines: [
      { text: 'BROKENNESS', color: 'white' },
      { text: 'TRANSFORMED', color: 'orange' },
      { text: 'INTO PURPOSE', color: 'white' },
    ],
    titleLabel: 'BROKENNESS TRANSFORMED INTO PURPOSE',
    tagline: 'ONE STEP',
    taglineOrange: 'AT A TIME',
    intro:
      "Welcome to Dreamer's Church, a vibrant community of believers dedicated to pursuing God together one step at a time.",
    sundays: 'SUNDAYS',
    planVisit: 'PLAN YOUR VISIT',
  },
  about: {
    lines: ['A FAITH', { text: 'COMMUNITY', color: 'orange' }, 'FOR AUSTIN'] as readonly HeadingLine[],
    text: 'WE’RE CALLED DREAMER’S CHURCH BECAUSE GOD HAS PLACED WITHIN EACH OF US A DESIRE TO DREAM. WE BELIEVE THOSE GOD-GIVEN DREAMS COME TO LIFE IN COMMUNITY, WHERE WE GROW IN FAITH, DISCOVER OUR PURPOSE, AND PURSUE GOD ONE STEP AT A TIME.',
    photoA: 'Worship leader and congregation raising their hands at Dreamers Church.',
    photoB: 'Worship team singing onstage with children gathered in front at Dreamers Church.',
    planVisit: 'PLAN YOUR VISIT',
  },
  latest: {
    heading: 'Latest Message',
    title: 'ADVENTUROUS | Hope',
    body: 'Christmas reminds us that Jesus stepped into a broken world and brought us hope. Join us at Dreamer’s Church as we discover the hope, peace, joy, and love we have because He came. Sundays at 9:30 and 11:30 AM. Bring a friend. We’ve saved you a seat!',
    iframeTitle: "Latest messages from Dreamer's Church (YouTube playlist)",
  },
  who: {
    heading: 'WHO WE ARE',
    values: [
      { title: 'Love God', text: 'Put God first, and live as a Kingdom citizen.' },
      { title: 'Love People', text: 'Put others above yourself, and live sacrificially.' },
      { title: 'Love The House', text: 'Make the House of God a priority for our family.' },
      { title: 'All-In', text: 'Be 100% devoted to God’s will, in heart, soul, mind, and strength.' },
      { title: 'One Step at a Time', text: 'Win the day, and focus on God’s plan for this season.' },
    ],
    bannerAlt: "Collage of photos from life at Dreamer's Church",
  },
  faq: {
    lines: ['FREQUENTLY', 'ASKED', { text: 'QUESTIONS', color: 'orange' }] as readonly HeadingLine[],
    /** Questions from capture/content/index.json, answers from index.interactions.json. */
    items: [
      {
        q: 'What is a service like at Dreamer’s Church?',
        a: 'You can expect a welcoming environment, meaningful worship, and a practical message from the Bible. There’s no pressure to “have it all together.” Just come as you are, and our team will help you feel at home. Most services last about 90 minutes.',
      },
      {
        q: 'What should I wear?',
        a: 'Most people wear jeans at our church, including the pastors. We encourage you to dress as you feel most comfortable.',
      },
      {
        q: 'Do you have a kids’ ministry?',
        a: "Yes, they're going to LOVE our Dreamer's Kids Ministry! We have a safe and creative environment created so your children will have an amazing time of worship, an age-distinctive message, with fun and games.",
      },
      {
        q: 'What kind of music do you play?',
        a: "Our worship songs are current, upbeat, and celebratory in nature. We like to sing praise and worship to glorify God. Some of the music is written by members of the Dreamer's Church band.",
      },
      {
        q: 'Do you have prayer?',
        a: "We have two options for prayer; First, we gather at 8:45 AM for all-church prayer to collectively pray all things Dreamer's Church. Second, we have personal prayer available for you during the worship time at both services.",
      },
      {
        q: 'Hay servicio en español?',
        a: 'Ofrecemos traducción al español en vivo y reuniones en español bisemanales. Si el español es más cómodo para ti o tu familia, serás bienvenido y acompañado desde el momento en que llegues.',
        /** This item is written in Spanish (marked lang="es" on the English page). */
        lang: 'es',
      },
    ],
  },
  ticker: {
    label: 'Know God, find community, discover purpose, make a difference',
    words: ['KNOW GOD', 'FIND COMMUNITY', 'DISCOVER PURPOSE', 'MAKE A DIFFERENCE'],
  },
  events: {
    lines: ['UPCOMING', 'EVENTS'] as readonly HeadingLine[],
    /** Locale for "Sunday, December 20, 2026" */
    dateLocale: 'en-US',
  },
  times: {
    heading: 'Service Times',
    sunday: 'Sunday Morning Services',
    /** "9:30 & 11:30 AM" from site.ts; Spanish swaps "&" for "y" */
    and: '&',
    translation: 'Traducción en Vivo a Español',
    youth: 'YOUTH MINISTRY',
    youthWhen: 'Wednesdays at',
    groups: 'ADULT SMALL GROUPS',
    groupsWhen: 'Wednesdays at',
    groupsHomes: 'and throughout the week in homes.',
    mapTitle: "Map: Dreamer's Church, 10700 Anderson Mill Rd #150, Austin, TX 78750",
  },
  app: {
    heading: 'Get the App',
    sub: 'Sermons, Bible, Upcoming Events & More...',
    body: "Download the app and keep Dreamer's Church near you everywhere you go in Austin! Watch past sermons, listen/read the Bible, sign up for events, and more.",
    appStore: 'App Store',
    googlePlay: 'Google Play',
    amazon: 'Amazon App Store',
  },
  college: {
    heading: "DREAMER'S BIBLE COLLEGE",
    /** Paragraph = before + <strong>strong</strong> + after */
    before: 'Dreamer’s Bible College\'s spring semester has started!',
    strong: "It's not too late to register for winter 2026.",
    after:
      'Whether it’s 1, 2, or 4 years, this program is all about raising up world-changers—people who want to grow in the Word, unlock their Kingdom destiny, and get hands-on experience serving in the local church.',
    more: 'Take a moment to inquire and learn more!',
    button: 'Learn More',
    iframeTitle: "Dreamer's Bible College video",
  },
} as const;

const es: Widen<typeof en> = {
  hero: {
    lines: [
      { text: 'QUEBRANTO', color: 'white' },
      { text: 'TRANSFORMADO', color: 'orange' },
      { text: 'EN PROPÓSITO', color: 'white' },
    ],
    titleLabel: 'QUEBRANTO TRANSFORMADO EN PROPÓSITO',
    tagline: 'UN PASO',
    taglineOrange: 'A LA VEZ',
    intro:
      "Bienvenido a Dreamer's Church, una vibrante comunidad de creyentes dedicada a buscar a Dios juntos, un paso a la vez.",
    sundays: 'DOMINGOS',
    planVisit: 'PLANIFICA TU VISITA',
  },
  about: {
    lines: ['UNA', { text: 'COMUNIDAD', color: 'orange' }, 'DE FE', 'PARA AUSTIN'],
    text: 'NOS LLAMAMOS DREAMER’S CHURCH PORQUE DIOS HA PUESTO EN CADA UNO DE NOSOTROS EL DESEO DE SOÑAR. CREEMOS QUE ESOS SUEÑOS DADOS POR DIOS COBRAN VIDA EN COMUNIDAD, DONDE CRECEMOS EN LA FE, DESCUBRIMOS NUESTRO PROPÓSITO Y BUSCAMOS A DIOS UN PASO A LA VEZ.',
    photoA: 'Líder de adoración y congregación levantando las manos en Dreamers Church.',
    photoB: 'Equipo de adoración cantando en el escenario, con niños reunidos al frente, en Dreamers Church.',
    planVisit: 'PLANIFICA TU VISITA',
  },
  latest: {
    heading: 'Último mensaje',
    title: 'ADVENTUROUS | Esperanza',
    body: 'La Navidad nos recuerda que Jesús vino a un mundo herido y nos trajo esperanza. Acompáñanos en Dreamer’s Church para descubrir la esperanza, la paz, el gozo y el amor que tenemos porque Él vino. Nos reunimos los domingos a las 9:30 y a las 11:30 AM, con interpretación al español en el servicio de las 11:30. Invita a alguien. ¡Te guardamos un lugar!',
    iframeTitle: "Últimos mensajes de Dreamer's Church (lista de reproducción de YouTube)",
  },
  who: {
    heading: 'QUIÉNES SOMOS',
    values: [
      { title: 'Ama a Dios', text: 'Pon a Dios en primer lugar y vive como un ciudadano del Reino.' },
      { title: 'Ama a la gente', text: 'Pon a los demás por encima de ti mismo y vive de manera sacrificada.' },
      { title: 'Ama la casa', text: 'Haz de la Casa de Dios una prioridad para nuestra familia.' },
      { title: 'Con todo', text: 'Entrégate al 100 % a la voluntad de Dios, con todo tu corazón, tu alma, tu mente y tus fuerzas.' },
      { title: 'Un paso a la vez', text: 'Gana el día y enfócate en el plan de Dios para esta temporada.' },
    ],
    bannerAlt: "Collage de fotos de la vida en Dreamer's Church",
  },
  faq: {
    lines: ['PREGUNTAS', { text: 'FRECUENTES', color: 'orange' }],
    items: [
      {
        q: '¿Cómo es un servicio en Dreamer’s Church?',
        a: 'Puedes esperar un ambiente acogedor, una adoración significativa y un mensaje práctico de la Biblia. No hay presión de “tenerlo todo resuelto”. Ven tal como eres, y nuestro equipo te ayudará a sentirte en casa. La mayoría de los servicios duran unos 90 minutos.',
      },
      {
        q: '¿Cómo debo vestirme?',
        a: 'La mayoría de las personas en nuestra iglesia usan jeans, incluso los pastores. Te animamos a vestirte como te sientas más cómodo.',
      },
      {
        q: '¿Tienen ministerio de niños?',
        a: "¡Sí, a tus hijos les va a ENCANTAR nuestro ministerio Dreamer's Kids! Tenemos un ambiente seguro y creativo, pensado para que tus niños pasen un tiempo increíble de adoración, con un mensaje adaptado a su edad, diversión y juegos.",
      },
      {
        q: '¿Qué tipo de música tocan?',
        a: "Nuestras canciones de adoración son actuales, alegres y llenas de celebración. Nos gusta cantar alabanzas y adorar para glorificar a Dios. Parte de la música la escriben miembros de la banda de Dreamer's Church.",
      },
      {
        q: '¿Tienen tiempo de oración?',
        a: "Tenemos dos opciones de oración. Primero, nos reunimos a las 8:45 AM para la oración congregacional, donde oramos juntos por todo lo que tiene que ver con Dreamer's Church. Segundo, durante el tiempo de adoración en ambos servicios hay oración personal disponible para ti.",
      },
      {
        q: '¿Hay servicio en español?',
        a: 'Ofrecemos traducción al español en vivo y reuniones en español bisemanales. Si el español es más cómodo para ti o tu familia, serás bienvenido y acompañado desde el momento en que llegues.',
        lang: 'es',
      },
    ],
  },
  ticker: {
    label: 'Conoce a Dios, encuentra comunidad, descubre tu propósito, haz la diferencia',
    words: ['CONOCE A DIOS', 'ENCUENTRA COMUNIDAD', 'DESCUBRE TU PROPÓSITO', 'HAZ LA DIFERENCIA'],
  },
  events: {
    lines: ['PRÓXIMOS', 'EVENTOS'],
    dateLocale: 'es-MX',
  },
  times: {
    heading: 'Horarios de servicio',
    sunday: 'Servicios del domingo por la mañana',
    and: 'y',
    translation: 'Traducción en vivo al español',
    youth: 'MINISTERIO DE JÓVENES',
    youthWhen: 'Miércoles a las',
    groups: 'GRUPOS PEQUEÑOS PARA ADULTOS',
    groupsWhen: 'Miércoles de',
    groupsHomes: 'y durante la semana en casas.',
    mapTitle: "Mapa: Dreamer's Church, 10700 Anderson Mill Rd #150, Austin, TX 78750",
  },
  app: {
    heading: 'Descarga la aplicación',
    sub: 'Mensajes, Biblia, próximos eventos y más...',
    body: "¡Descarga la aplicación y mantén a Dreamer's Church cerca de ti dondequiera que vayas en Austin! Mira mensajes anteriores, escucha o lee la Biblia, inscríbete en eventos y mucho más.",
    appStore: 'App Store',
    googlePlay: 'Google Play',
    amazon: 'Amazon App Store',
  },
  college: {
    heading: "DREAMER'S BIBLE COLLEGE",
    before: '¡El semestre de primavera de Dreamer’s Bible College ha comenzado!',
    strong: 'Aún no es tarde para inscribirte para el invierno de 2026.',
    after:
      'Ya sea por 1, 2 o 4 años, este programa se enfoca en formar personas que cambien el mundo: personas que desean crecer en la Palabra, descubrir su destino en el Reino y obtener experiencia práctica sirviendo en la iglesia local.',
    more: '¡Tómate un momento para consultar y conocer más!',
    button: 'Más información',
    iframeTitle: "Video de Dreamer's Bible College",
  },
};

export const homeCopy: Record<Lang, Widen<typeof en>> = { en, es };

/** Spanish text for the home page event cards, by event id (src/data/events.ts). */
export interface EventCardCopy {
  title: string;
  button?: string;
  imageAlt?: string;
  summary: string;
}
export const homeEventsEs: Record<string, EventCardCopy> = {
  'candlelight-service-2026': {
    title: 'Servicio a la luz de las velas',
    button: 'Invita a un amigo',
    imageAlt: 'servicios a la luz de las velas',
    summary:
      'Hay algo hermoso en bajar el ritmo, reunirnos y recordar la esperanza que tenemos en Jesús. Acompáñanos en Dreamer’s Church para un Servicio a la luz de las velas y vivamos juntos la maravilla de la Navidad. Trae a tu familia, invita a un amigo y haz espacio para un momento especial en medio de una temporada tan ocupada. Domingo 20 de diciembre 9:30 u 11:30 AM 10700 Anderson Mill Rd, Austin, TX 78750 ¡Te guardamos un lugar!',
  },
  'water-baptism-2026-12': {
    title: 'Domingo de bautismos en agua',
    button: 'INSCRÍBETE',
    imageAlt: 'Domingo de bautismos en agua',
    summary: 'El bautismo en agua simboliza tu declaración pública de fe.',
  },
  'small-groups-sign-up-2027': {
    title: 'Inscripción a grupos pequeños',
    button: 'Más información',
    imageAlt: 'Inscripción a grupos pequeños',
    summary:
      '¡Los grupos pequeños están comenzando! No fuimos hechos para vivir la vida solos. Ya sea que seas nuevo en la iglesia o lleves años aquí, esta es tu oportunidad de reunirte con otros, construir relaciones genuinas y profundizar tu caminar con Dios.',
  },
  'youth-summer-camp-2027': {
    title: 'Campamento de verano de jóvenes 2027',
    button: 'MÁS INFORMACIÓN E INSCRIPCIÓN',
    imageAlt: 'Campamento de verano de jóvenes 2027',
    summary: '¡Dreamer’s Youth Camp 2027 va a ser increíble! Este año, el campamento de jóvenes será del 7 al 11 de junio.',
  },
};
