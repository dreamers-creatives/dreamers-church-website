/**
 * Copy for /visit and /es/visit (src/components/pages/visit/VisitPage.astro)
 * and the "Plan your visit" pop-up (src/components/pages/visit/PlanVisitPopup.astro).
 * English is the live wording exactly. Spanish reuses the live /es/visit page
 * where it was already Spanish (hero, What to expect, Visit us this Sunday,
 * alt text); Service Times and the pop-up are new translations (the live
 * /es/visit page left Service Times in English and has no pop-up).
 *
 * The What to Expect answers are also the FAQPage JSON-LD on /es/visit.
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

const en = {
  hero: {
    visit: 'VISIT',
    name: "DREAMER'S CHURCH",
    city: 'AUSTIN',
    sunday: 'SUNDAY',
    belong: 'YOU BELONG HERE!',
    imgAlt: 'Church members greeting, hugging, and talking in the lobby.',
  },
  expect: {
    title1: 'What to',
    title2: 'Expect',
    title3: 'on Sunday',
    /** Same order as the icons in VisitPage.astro. */
    items: [
      { q: 'What Should I Wear?', a: 'Most people at our church, including the pastors, wear jeans. Please dress however you feel most comfortable.' },
      { q: 'Do You Serve Coffee?', a: 'We’ve got espresso, breakfast tacos, and great drip coffee! Grab a free cup before heading into the auditorium.' },
      { q: 'What About My Kids?', a: 'Your kids will love Dreamer’s Kids! It’s a safe, fun space featuring high-energy worship, games, and lessons tailored just for them.' },
      { q: 'Do You Have Small Groups?', a: 'Sign up for a year-round small group at the Connect Center or click SMALL GROUPS.' },
      { q: 'How Do I Meet People?', a: 'Discover your church home at Next Steps! Sundays, right after both services (about 30 minutes). Childcare included.' },
      { q: 'What Kind Of Music Do You Play?', a: "We praise God through modern, celebratory worship, including original music written by the Dreamer's Church band." },
      { q: 'How Long Is The Service', a: 'Services are 90 minutes. Join us for coffee and fellowship at 9:00 AM or 11:00 AM before our 9:30 and 11:30 AM services!' },
      { q: 'Do You Have Prayer?', a: 'Join our all-church prayer at 8:45 AM, or receive personal prayer during worship at either service.' },
      { q: 'Can I Learn More About The Church', a: 'Join Next Steps right after both services (about 30 minutes) to hear our vision, meet our pastors, and ask questions. Snacks and childcare provided!' },
    ],
    collageAlt: 'Church members socializing, worshiping, and enjoying outdoor activities.',
  },
  sunday: {
    line1: 'VISIT US',
    line2: 'THIS SUNDAY',
    text: "THINKING ABOUT VISITING THIS SUNDAY? DROP YOUR INFO BELOW AND ONE OF OUR LEADERS WILL SHOOT YOU A TEXT! WE'LL TELL YOU WHAT TO EXPECT, WILL ANSWER ANY QUESTIONS YOU HAVE, AND WILL KNOW TO LOOK FOR YOU THIS WEEKEND!",
    imgAlt: 'Worship singers on stage with children and adults gathered in front.',
    button: 'PLAN YOUR VISIT',
  },
  times: {
    title: 'Service Times',
    sundayServices: 'Sunday Morning Services',
    translation: 'Traducción en Vivo a Español',
    youth: 'YOUTH MINISTRY',
    youthWhen: 'Wednesdays at ',
    groups: 'ADULT SMALL GROUPS',
    groupsWhen: 'Wednesdays at ',
    groupsHomes: 'and throughout the week in homes.',
    mapTitle: "Map: Dreamer's Church, 10700 Anderson Mill Rd #150, Austin, TX 78750",
  },
  popup: {
    title: 'Plan Your Visit',
    text1: "You're invited to visit on a Sunday,",
    text2: 'what service is best?',
    early: '9:30 AM Service',
    late: '11:30 AM Service',
  },
} as const;

const es: Widen<typeof en> = {
  hero: {
    visit: 'VISITAR',
    name: "DREAMER'S CHURCH",
    city: 'AUSTIN',
    sunday: 'DOMINGOS',
    belong: '¡ESTE ES TU LUGAR!',
    imgAlt: 'Miembros de la iglesia saludándose, abrazándose y conversando en el vestíbulo.',
  },
  expect: {
    title1: 'Qué',
    title2: 'esperar',
    title3: 'el domingo',
    items: [
      { q: '¿Qué debería ponerme?', a: 'La mayoría de las personas en nuestra iglesia, incluidos los pastores, visten jeans. Por favor, viste como te sientas más cómodo.' },
      { q: '¿Sirven café?', a: '¡Tenemos café expreso, tacos de desayuno y un excelente café filtrado! Toma una taza gratis antes de entrar al auditorio.' },
      { q: '¿Y qué pasa con mis hijos?', a: '¡A tus hijos les encantará Dreamer’s Kids! Es un espacio seguro y divertido con alabanza llena de energía, juegos y lecciones diseñadas especialmente para ellos.' },
      { q: '¿Tienen grupos pequeños?', a: 'Inscríbete en un grupo pequeño durante todo el año en el Connect Center o haz clic en GRUPOS PEQUEÑOS.' },
      { q: '¿Cómo conozco gente?', a: '¡Descubre tu hogar espiritual en Next Steps! Domingos, justo después de ambos servicios (aproximadamente 30 minutos). Cuidado de niños incluido.' },
      { q: '¿Qué tipo de música tocan?', a: "Alabamos a Dios a través de una adoración moderna y festiva, que incluye música original compuesta por la banda de Dreamer's Church." },
      { q: '¿Cuánto dura el servicio?', a: 'Los servicios duran 90 minutos. ¡Acompáñanos a tomar un café y convivir a las 9:00 AM o a las 11:00 AM, antes de nuestros servicios de las 9:30 y 11:30 AM!' },
      { q: '¿Tienen tiempo de oración?', a: 'Acompáñanos en nuestra oración congregacional a las 8:45 AM, o recibe oración personal durante la adoración en cualquiera de los dos servicios.' },
      { q: '¿Puedo saber más acerca de la iglesia?', a: 'Acompáñanos en Next Steps justo después de ambos servicios (aproximadamente 30 minutos) para conocer nuestra visión, saludar a nuestros pastores y hacer preguntas. ¡Habrá refrigerios y cuidado de niños!' },
    ],
    collageAlt: 'Miembros de la iglesia conviviendo, adorando y disfrutando de actividades al aire libre.',
  },
  sunday: {
    line1: 'VISÍTANOS',
    line2: 'ESTE DOMINGO',
    text: '¿ESTÁS PENSANDO EN VISITARNOS ESTE DOMINGO? ¡DEJA TU INFORMACIÓN ABAJO Y UNO DE NUESTROS LÍDERES TE ENVIARÁ UN MENSAJE DE TEXTO! TE CONTAREMOS QUÉ PUEDES ESPERAR, RESPONDEREMOS A TODAS TUS PREGUNTAS Y ¡ESTAREMOS ATENTOS PARA RECIBIRTE ESTE FIN DE SEMANA!',
    imgAlt: 'Cantantes de alabanza en el escenario con niños y adultos reunidos al frente.',
    button: 'PLANIFICA TU VISITA',
  },
  times: {
    title: 'Horarios de los servicios',
    sundayServices: 'Servicios del domingo por la mañana',
    translation: 'Traducción en vivo al español',
    youth: 'MINISTERIO DE JÓVENES',
    youthWhen: 'Miércoles a las ',
    groups: 'GRUPOS PEQUEÑOS PARA ADULTOS',
    groupsWhen: 'Miércoles, ',
    groupsHomes: 'y durante la semana en casas.',
    mapTitle: "Mapa: Dreamer's Church, 10700 Anderson Mill Rd #150, Austin, TX 78750",
  },
  popup: {
    title: 'Planifica tu visita',
    text1: '¡Te esperamos un domingo!',
    text2: '¿Qué servicio te queda mejor?',
    early: 'Servicio de las 9:30 AM',
    late: 'Servicio de las 11:30 AM',
  },
};

export const visitCopy: Record<Lang, Widen<typeof en>> = { en, es };
