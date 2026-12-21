/**
 * Copy for /preview-day and /es/preview-day
 * (src/components/pages/preview-day/PreviewDayPage.astro).
 * English is the live wording exactly; Spanish reuses the live
 * /es/preview-day wording (capture/content/es/preview-day.json) and adds the
 * date the live Spanish page left out. "Preview Day" stays as the program name.
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

const en = {
  titleOrange: 'PREVIEW',
  titleNavy: 'COLLEGE',
  /** Change the date here (both languages) and in the JSON-LD + meta description. */
  dateLine: 'EXPERIENCE A DAY WITH US! FEB 15, 9:00 AM - 3:00 PM',
  inquire: 'INQUIRE ABOUT PREVIEW DAY',
  registerNavy: 'Register to Visit',
  registerRest: 'our Bible College Preview Day',
  body: [
    'Dreamer’s Bible College Preview Day is an open invitation to step into what God may be stirring in you. We are opening our doors for a full-day experience designed to give you a real glimpse of Bible College life. You will sit in on classes, meet our teachers, connect with current students, and spend time with our leadership team. This is a space to ask questions, listen closely, and discern what the Lord might be calling you toward in this season.',
    'This event is completely free and open to anyone age 16 and up who is interested in growing deeper in Scripture, calling, and community. You will also receive a swag bag as our way of saying thanks for coming. Registration is required, and space is limited, so be sure to save your spot. We believe this day could be a meaningful step for many, and we would love to experience it with you.',
  ],
} as const;

const es: Widen<typeof en> = {
  titleOrange: 'VISTA PREVIA',
  titleNavy: 'DEL COLEGIO',
  /** Non-breaking spaces (and a word joiner after "-") keep the time range on one line. */
  dateLine: '¡VIVE UN DÍA CON NOSOTROS! 15 DE FEBRERO, 9:00\u00a0AM\u00a0-\u2060\u00a03:00\u00a0PM',
  inquire: 'CONSULTA SOBRE EL PREVIEW DAY',
  registerNavy: 'Regístrate para visitar',
  registerRest: 'nuestro Bible College Preview Day',
  body: [
    'El Preview Day de Dreamer’s Bible College es una invitación abierta a dar un paso hacia lo que Dios pueda estar despertando en ti. Abrimos nuestras puertas para una experiencia de un día completo, diseñada para darte un vistazo real de la vida en el instituto bíblico. Podrás presenciar clases, conocer a nuestros maestros, conectar con estudiantes actuales y compartir tiempo con nuestro equipo de liderazgo. Este es un espacio para hacer preguntas, escuchar atentamente y discernir a qué te podría estar llamando el Señor en esta temporada.',
    'Este evento es completamente gratuito y está abierto para cualquier persona a partir de los 16 años interesada en profundizar en las Escrituras, su llamado y la comunidad. También recibirás una bolsa de regalos como muestra de agradecimiento por acompañarnos. La inscripción es obligatoria y el cupo es limitado, así que asegúrate de reservar tu lugar. Creemos que este día puede ser un paso significativo para muchos, y nos encantaría vivirlo contigo.',
  ],
};

export const previewDayCopy: Record<Lang, Widen<typeof en>> = { en, es };
