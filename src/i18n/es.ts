/**
 * Spanish copy for SHARED components (header, menus, CTA band, contact block,
 * blog post template, footer). Same keys as src/i18n/en.ts (TypeScript checks
 * that nothing is missing). Page-specific Spanish lives in src/i18n/pages/.
 *
 * Reused from the live Spanish pages where the live site already had Spanish
 * (top-level nav, CTA band, footer); the rest is new translation. Phrases a
 * native speaker on staff should double-check are listed in
 * TRANSLATION-NOTES.md.
 */
import type { Dictionary } from './en';

export const es: Dictionary = {
  a11y: {
    skipToContent: 'Saltar al contenido',
    mainNav: 'Principal',
    mobileNav: 'Menú',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Idioma',
    switchToEnglish: 'Switch to English',
    switchToSpanish: 'Cambiar a español',
    homeLink: 'Inicio de Dreamer’s Church',
    opensNewTab: '(se abre en una pestaña nueva)',
    close: 'Cerrar',
    pauseVideo: 'Pausar el video de fondo',
    playVideo: 'Reproducir el video de fondo',
  },
  nav: {
    // Top level as on the live Spanish site
    churchLife: 'IGLESIA',
    beliefs: 'CREENCIAS',
    give: 'OFRENDAR',
    prayerAndFasting: 'ORACIÓN Y AYUNO',
    worship: 'ADORACIÓN',
    smallGroups: 'GRUPOS PEQUEÑOS',
    events: 'EVENTOS',
    spanish: 'ESPAÑOL',
    spanishMobile: 'ESPAÑOL',
    college: 'COLEGIO',
    // Program name, kept in English as on the live Spanish pages
    previewDay: 'PREVIEW DAY',
    resources: 'RECURSOS',
    blog: 'BLOG',
    media: 'MEDIOS',
    onlineStore: 'TIENDA EN LÍNEA',
    visit: 'VISITA',
  },
  lang: {
    en: 'EN',
    es: 'ES',
  },
  cta: {
    // As on the live Spanish pages
    line1: '¿LISTO PARA',
    line2: 'soñar',
    line3: 'de nuevo?',
    bodyBefore: 'No importa en qué etapa de tu camino estés, hay un lugar para ti en ',
    bodyStrong: 'Dreamer’s Church',
    bodyAfter: '. Acompáñanos este fin de semana. Si necesitas oración o alguien con quien hablar, nuestro equipo está aquí para ti.',
    button: 'PLANIFICA TU VISITA',
  },
  contact: {
    heading: '¿Tienes preguntas o necesitas ayuda?',
    intro: 'Nos encantaría saber de ti. Llena el formulario de abajo para comenzar.',
    cardTitle: 'Envíanos un mensaje',
    cardBody: '¡Nos encantaría saber de ti! Envíanos un mensaje y uno de nuestros pastores se comunicará contigo.',
    placeholderBadge: 'Formulario próximamente',
    placeholderBody:
      'Nuestro nuevo formulario de contacto viene en camino. Mientras tanto, escríbenos o llámanos y uno de nuestros pastores se comunicará contigo.',
    emailUs: 'Escríbenos',
    callUs: 'Llámanos',
    iframeTitle: 'Envíanos un mensaje',
    openFormButton: 'Envíanos un mensaje',
  },
  blog: {
    relatedLine1: 'Artículos',
    relatedLine2: 'relacionados',
    dateLocale: 'es-US',
    categories: {
      'Church Life': 'Vida de iglesia',
      'Sermon Series': 'Serie de mensajes',
      Beliefs: 'Creencias',
      'Next Steps': 'Próximos pasos',
    },
  },
  footer: {
    // As on the live Spanish pages
    location: 'Ubicación:',
    serviceTimes: 'Horarios de los servicios:',
    sundays: 'DOMINGOS:',
    spanishTranslation: 'Traducción al español:',
    allChurchPrayer: 'Oración congregacional:',
    wednesdayNight: 'MIÉRCOLES POR LA NOCHE',
    youthMinistry: 'Ministerio de jóvenes:',
    adultSmallGroups: 'Grupos pequeños para adultos:',
    links: 'ENLACES',
    blog: 'BLOG',
    youtubeLive: 'YOUTUBE EN VIVO',
    beliefs: 'CREENCIAS',
    privacyPolicy: 'POLÍTICA DE PRIVACIDAD',
    churchNearMe: 'IGLESIA CERCA DE MÍ',
    copyright: "Derechos de autor | Dreamer's Church | Todos los derechos reservados",
    facebook: 'Facebook',
    instagram: 'Instagram',
    youtube: 'YouTube',
  },
};
