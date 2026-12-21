/**
 * Copy for /next-steps and /es/next-steps
 * (src/components/pages/next-steps/NextStepsPage.astro).
 * English is the live wording exactly (bold phrases included; paragraphs are
 * small trusted HTML rendered with set:html); Spanish is a translation of
 * it. "Next Steps" stays as the program name in Spanish.
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

const intro =
  'The <strong>NEXT STEPS EXPERIENCE</strong> is a four-step journey designed to help you find your people, discover your place, and get connected at Dreamer’s Church.';
const when =
  '<strong>Our Next Steps Experience takes place every Sunday right after both services.</strong> It starts right after both services and goes for about 30 minutes. <strong>Food and childcare are provided.</strong>';

const en = {
  heroA: 'NEXT',
  heroB: 'STEPS',
  heroAlt: 'Church members greeting one another and singing during worship.',
  listLabel: 'The Next Steps Experience',
  signUp: 'Sign Up',
  /** the four classes, in page order */
  steps: [
    {
      title: 'Know God Class',
      alt: 'Know God Class',
      paragraphs: [
        intro,
        '<strong>KNOW GOD</strong> is all about hearing and doing the voice of God. We look at the Sunday services, personal devotions, and other ways you can connect with God and people at Dreamer\'s.',
        when,
      ],
    },
    {
      title: 'Find Community',
      alt: 'Find Community',
      paragraphs: [
        '<strong>FIND COMMUNITY</strong> is a look at our small groups, how to meet people and discover where you belong.',
        intro,
        '<strong>Our Next Steps Experience takes place every Sunday right after both services.</strong>&nbsp;The class starts right after both services and goes for about 30 minutes. Food and childcare are provided.',
      ],
    },
    {
      title: 'Discover Purpose',
      alt: 'Discover Purpose',
      paragraphs: [
        '<strong>DISCOVER PURPOSE</strong> is a journey to learning how God has wired you, given you gifting and purpose as a follower of Jesus.',
        intro,
        when,
      ],
    },
    {
      title: 'Make A Difference',
      alt: 'Make A Difference',
      paragraphs: [
        '<strong>Make A Difference</strong> is about ways to serve and make an impact, how to be discipled, and how to disciple others.',
        intro,
        when,
      ],
    },
  ],
};

const introEs =
  'La <strong>EXPERIENCIA NEXT STEPS</strong> es un recorrido de cuatro pasos diseñado para ayudarte a encontrar a tu gente, descubrir tu lugar y conectarte en Dreamer’s Church.';
const whenEs =
  '<strong>Nuestra experiencia Next Steps se realiza todos los domingos, justo después de ambos servicios.</strong> Comienza justo después de ambos servicios y dura unos 30 minutos. <strong>Se ofrece comida y cuidado de niños.</strong>';

const es: Widen<typeof en> = {
  heroA: 'PRÓXIMOS',
  heroB: 'PASOS',
  heroAlt: 'Miembros de la iglesia saludándose y cantando durante la adoración.',
  listLabel: 'La experiencia Next Steps',
  signUp: 'Inscríbete',
  steps: [
    {
      title: 'Clase Conoce a Dios',
      alt: 'Clase Conoce a Dios',
      paragraphs: [
        introEs,
        '<strong>CONOCE A DIOS</strong> se trata de escuchar la voz de Dios y hacer lo que Él dice. Hablamos de los servicios del domingo, los devocionales personales y otras maneras en que puedes conectarte con Dios y con las personas en Dreamer\'s.',
        whenEs,
      ],
    },
    {
      title: 'Encuentra comunidad',
      alt: 'Encuentra comunidad',
      paragraphs: [
        '<strong>ENCUENTRA COMUNIDAD</strong> es un vistazo a nuestros grupos pequeños, a cómo conocer gente y a descubrir dónde perteneces.',
        introEs,
        '<strong>Nuestra experiencia Next Steps se realiza todos los domingos, justo después de ambos servicios.</strong>&nbsp;La clase comienza justo después de ambos servicios y dura unos 30 minutos. Se ofrece comida y cuidado de niños.',
      ],
    },
    {
      title: 'Descubre tu propósito',
      alt: 'Descubre tu propósito',
      paragraphs: [
        '<strong>DESCUBRE TU PROPÓSITO</strong> es un recorrido para aprender cómo Dios te diseñó y cómo te dio dones y propósito como seguidor de Jesús.',
        introEs,
        whenEs,
      ],
    },
    {
      title: 'Haz la diferencia',
      alt: 'Haz la diferencia',
      paragraphs: [
        '<strong>Haz la diferencia</strong> trata sobre maneras de servir y causar impacto, cómo ser discipulado y cómo discipular a otros.',
        introEs,
        whenEs,
      ],
    },
  ],
};

export const nextStepsCopy: Record<Lang, Widen<typeof en>> = { en, es };
