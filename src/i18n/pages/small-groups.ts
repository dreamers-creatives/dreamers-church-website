/**
 * Copy for /small-groups and /es/small-groups
 * (src/components/pages/small-groups/SmallGroupsPage.astro).
 * English is the live wording exactly; Spanish is a translation of it.
 * "Encounter Day" stays in English (event name).
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

const en = {
  heroA: 'SMALL',
  heroB: 'GROUPS',
  heroAlt: 'Small group members sharing meals, laughter and time together',
  communityA: 'We are',
  communityB: 'Community',
  community:
    'Our small groups offer a two-year discipleship pathway designed to move you from mere attendance to genuine spiritual formation. By engaging in a committed community focused on shared life and honest conversation, you will deepen your relationship with God, discover your purpose, and be empowered to make a lasting impact. We believe true transformation happens in proximity, providing the intentional space needed for faith to shape every aspect of who you are.',
  ready: 'Ready to find your group?',
  seeAll: 'See All Small Groups',
  encounterAlt: 'Encounter Day, May 23rd, from 9:00 AM to 2:00 PM',
  encounterTitle: 'Encounter Day',
  encounter:
    'Our upcoming Encounter Day is an intentional space to slow down, lean in, and make room for God to meet us in a personal and powerful way. This is part of our Discipleship pathway and is an all-church event for those in Small Groups. This day is about creating margin to know Him more deeply, to hear His voice more clearly, and to allow the Holy Spirit to do the kind of work that only He can do.',
  learnMore: 'Learn More',
  /** heading: orange pathwayA + navy pathwayB */
  pathwayA: 'Discipleship Pathway ',
  pathwayB: '(Small Groups)',
  /** bold introStrong, introA, blank line, bold focusesTitle, introB */
  introStrong: 'SMALL GROUPS HAVE A DISCIPLESHIP PATHWAY!',
  introA:
    ' They have a two-year small group journey designed to help people follow Jesus more closely, live out His mission, and multiply their impact in the lives of others. Each discipleship pathway goes for 14 weeks during the spring and fall. Over the course of two years, you’ll walk through these four key focuses, creating space for deeper personal growth, practical application, and life transformation.',
  focusesTitle: 'The Four Discipleship Pathway Focuses',
  introB:
    'Our desire for the discipleship pathway small groups is that you would stay with your small group for the full two years, building genuine community, growing in character, and learning to walk in the power of the Holy Spirit together.',
  focusLabel: 'Focus',
  focuses: [
    {
      alt: 'Know God.',
      title: '1. Know God',
      focus: 'Someone who is committed to hearing the voice of the Holy Spirit and doing what He says.',
      body: 'We believe every believer can hear God’s voice and live in daily obedience to His leading. In this focus, you’ll grow in prayer, worship, and the Word, learning to recognize the promptings of the Holy Spirit and respond with courage and faith.',
    },
    {
      alt: 'Find Community.',
      title: '2. Find Community',
      focus: 'Someone who is participating in community sacrificially and walking in character and freedom.',
      body: 'You weren’t created to follow Jesus alone. In this focus, you’ll discover the beauty of life-giving relationships, learn to walk in humility, extend forgiveness, and cultivate the kind of character that keeps relationships healthy and strong.',
    },
    {
      alt: 'Discover Purpose.',
      title: '3. Discover Purpose',
      focus: 'Someone who is embracing a Kingdom lifestyle, modeling calling and identity in Christ continually.',
      body: 'God has placed a unique calling on your life. In this focus, you’ll explore your spiritual gifts, clarify your God-given purpose, and learn how to live out your identity in Christ in every sphere of life.',
    },
    {
      alt: 'Make a Difference.',
      title: '4. Make a Difference',
      focus: 'Someone who is actively being personally discipled and personally discipling others.',
      body: 'The Great Commission is not optional. In this focus, you’ll learn to invest your life in others, sharing your faith, serving with your gifts, and multiplying disciples who will, in turn, multiply others.',
    },
  ],
  experienceTitle: 'EXPERIENCE Focus (Small Groups)',
  /** bold experienceStrong, then experienceA */
  experienceStrong: 'Small Groups that are Experience-Focused are formed around LIFE PASSIONS or LIFE SEASONS.',
  experienceA:
    ' From sports groups to lunch groups, mom groups, student groups, and creative arts groups, our groups are as varied as we are. These groups meet all over the city, on different days, and at different times. Many people attend an Experience-Focus Small Group along with a Discipleship Pathway Small Group, some are even combined:)',
  experienceB:
    'Small Groups are a chance for you to go from a Sunday connection that is authentic, but limited, to an intimate, caring relationship that goes even deeper. What differentiates your Small Group from the local hangout is the intentional focus on discipleship that includes the Word of God and the passion to help people take next steps in their journey.',
} as const;

const es: Widen<typeof en> = {
  heroA: 'GRUPOS',
  heroB: 'PEQUEÑOS',
  heroAlt: 'Miembros de grupos pequeños compartiendo comidas, risas y tiempo juntos',
  communityA: 'Somos',
  communityB: 'comunidad',
  community:
    'Nuestros grupos pequeños ofrecen un camino de discipulado de dos años, diseñado para llevarte de simplemente asistir a una verdadera formación espiritual. Al involucrarte en una comunidad comprometida, enfocada en compartir la vida y en conversaciones honestas, profundizarás tu relación con Dios, descubrirás tu propósito y serás capacitado para dejar un impacto duradero. Creemos que la verdadera transformación sucede en la cercanía, porque ahí se da el espacio intencional que la fe necesita para moldear cada aspecto de quién eres.',
  ready: '¿Listo para encontrar tu grupo?',
  seeAll: 'Ver todos los grupos pequeños',
  encounterAlt: 'Encounter Day, 23 de mayo, de 9:00 AM a 2:00 PM',
  encounterTitle: 'Encounter Day',
  encounter:
    'Nuestro próximo Encounter Day es un espacio intencional para bajar el ritmo, acercarnos y abrirle lugar a Dios para que nos encuentre de una manera personal y poderosa. Es parte de nuestro camino de discipulado y es un evento para toda la iglesia, para quienes están en grupos pequeños. Este día se trata de abrir espacio para conocerle más profundamente, escuchar su voz con más claridad y permitir que el Espíritu Santo haga la obra que solo Él puede hacer.',
  learnMore: 'Más información',
  pathwayA: 'Camino de discipulado ',
  pathwayB: '(grupos pequeños)',
  introStrong: '¡LOS GRUPOS PEQUEÑOS TIENEN UN CAMINO DE DISCIPULADO!',
  introA:
    ' Es un recorrido de dos años en grupo pequeño, diseñado para ayudar a las personas a seguir a Jesús más de cerca, vivir su misión y multiplicar su impacto en la vida de otros. Cada etapa del camino de discipulado dura 14 semanas, en primavera y en otoño. A lo largo de dos años recorrerás estos cuatro enfoques clave, abriendo espacio para un crecimiento personal más profundo, la aplicación práctica y la transformación de vida.',
  focusesTitle: 'Los cuatro enfoques del camino de discipulado',
  introB:
    'Nuestro deseo para los grupos pequeños del camino de discipulado es que permanezcas con tu grupo los dos años completos, construyendo una comunidad genuina, creciendo en carácter y aprendiendo juntos a caminar en el poder del Espíritu Santo.',
  focusLabel: 'Enfoque',
  focuses: [
    {
      alt: 'Conoce a Dios.',
      title: '1. Conoce a Dios',
      focus: 'Alguien comprometido a escuchar la voz del Espíritu Santo y a hacer lo que Él dice.',
      body: 'Creemos que todo creyente puede escuchar la voz de Dios y vivir en obediencia diaria a su dirección. En este enfoque crecerás en la oración, la adoración y la Palabra, aprendiendo a reconocer los impulsos del Espíritu Santo y a responder con valentía y fe.',
    },
    {
      alt: 'Encuentra comunidad.',
      title: '2. Encuentra comunidad',
      focus: 'Alguien que participa en comunidad de manera sacrificial y camina en carácter y libertad.',
      body: 'No fuiste creado para seguir a Jesús solo. En este enfoque descubrirás la belleza de las relaciones que dan vida, aprenderás a caminar en humildad, a extender perdón y a cultivar el tipo de carácter que mantiene las relaciones sanas y fuertes.',
    },
    {
      alt: 'Descubre tu propósito.',
      title: '3. Descubre tu propósito',
      focus: 'Alguien que abraza un estilo de vida del Reino y modela continuamente su llamado y su identidad en Cristo.',
      body: 'Dios ha puesto un llamado único sobre tu vida. En este enfoque explorarás tus dones espirituales, aclararás el propósito que Dios te dio y aprenderás a vivir tu identidad en Cristo en cada área de la vida.',
    },
    {
      alt: 'Haz la diferencia.',
      title: '4. Haz la diferencia',
      focus: 'Alguien que está siendo discipulado personalmente y que discipula personalmente a otros.',
      body: 'La Gran Comisión no es opcional. En este enfoque aprenderás a invertir tu vida en otros: compartiendo tu fe, sirviendo con tus dones y multiplicando discípulos que, a su vez, multiplicarán a otros.',
    },
  ],
  experienceTitle: 'Enfoque EXPERIENCIA (grupos pequeños)',
  experienceStrong: 'Los grupos pequeños con enfoque de experiencia se forman alrededor de PASIONES o ETAPAS DE LA VIDA.',
  experienceA:
    ' Desde grupos deportivos hasta grupos de almuerzo, grupos de mamás, grupos de estudiantes y grupos de artes creativas, nuestros grupos son tan variados como nosotros. Se reúnen por toda la ciudad, en diferentes días y a diferentes horas. Muchas personas asisten a un grupo pequeño con enfoque de experiencia además de un grupo pequeño del camino de discipulado; ¡algunos hasta están combinados! :)',
  experienceB:
    'Los grupos pequeños son una oportunidad para pasar de una conexión dominical auténtica, pero limitada, a una relación cercana y de cuidado mutuo que va aún más profundo. Lo que distingue a tu grupo pequeño de una simple reunión social es el enfoque intencional en el discipulado, que incluye la Palabra de Dios y la pasión por ayudar a las personas a dar sus siguientes pasos en su camino.',
};

export const smallGroupsCopy: Record<Lang, Widen<typeof en>> = { en, es };
