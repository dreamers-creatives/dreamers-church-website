/**
 * Copy for /prayer-and-fasting and /es/prayer-and-fasting
 * (src/components/pages/prayer-and-fasting/PrayerAndFastingPage.astro).
 * English is the live wording exactly (dates and the "year year" typo
 * included); Spanish is a translation of it. The Spanish page quotes
 * Ephesians 3:16-19 in the Reina-Valera 1960 (the English quotes the NIV).
 */
import type { Lang } from '../index';
import type { Widen } from '../en';

const en = {
  heroA: 'PRAYER &',
  heroB: 'FASTING',
  heroAlt: 'Hands folded in prayer',
  /** heading: signA + orange signB + signC */
  signA: 'Sign up for 21 Days of ',
  signB: 'OVERFLOWING',
  signC: ' Prayer and Fasting.',
  signBtn: 'Sign Up For Daily videos',
  /** paragraph: aboutA <br /> aboutB */
  aboutA:
    'Every day, we’ll send you a text with a daily declaration and a link to a short, 3-minute YouTube video you can watch. Together, we’re going on a journey to learn what it looks like to live in God’s overflow. Each week will have a specific focus to help us as a faith community take one daily step forward into Kingdom Overflow.',
  aboutB: 'Sign up today, and we’ll send you the first video on Monday, January 5th.',
  /** heading: orange prayerA + white prayerB */
  prayerA: "DREAMER'S CHURCH",
  prayerB: ' PRAYER FOR YOU',
  /** italic quotation, then the reference */
  verse:
    '“I pray that out of his glorious riches he may strengthen you with power through his Spirit in your inner being, so that Christ may dwell in your hearts through faith. And I pray that you, being rooted and established in love, may have power, together with all the Lord’s holy people, to grasp how wide and long and high and deep is the love of Christ, and to know this love that surpasses knowledge—that you may be filled to the measure of all the fullness of God.”',
  verseRef: ' (Ephesians 3:16-19 NIV)',
  resTitle: 'Prayer Resources',
  resIntro:
    'If you sense God has more for your life, joining us for 21 Days of Fasting & Prayer is a great place to start believing Him for all that He has for you. As you are intentional about seeking Him first, He will move on your behalf like never before. You will start to see the power of prayer impact your relationships, work, family, church, and every area of your life.',
  forYou: '21 Days of Prayer and Fasting is For You!',
  resImgAlt: 'Hands clasped in prayer on a wooden pew',
  season:
    "At Dreamer's Church, we encourage prayer fasting to kick off each year year. This is part of a season of focused prayer as a church family. As a church we will be praying and fasting together January 1st-February 9th. Whether you're doing the Liquid fast, Daniel Fast, or a different type of fast, we would love for you to be part of prayer and fasting in some way.",
  typesTitle: 'TYPES OF FAST',
  types:
    'Your personal fast should present a level of challenge, but it is very important to know your body, and your options, and most importantly, to seek God in prayer and follow what the Holy Spirit leads you to do.',
  fasts: [
    { title: 'Complete Fast', body: 'In this fast, you drink only liquids, typically water with light juices as an option.' },
    { title: 'Selective Fast', body: 'This type of fast involves removing certain elements from your diet. One example of a selective fast is the Daniel Fast, during which you remove meat, sweets, and bread from your diet and consume water and juice for fluids and fruits and vegetables for food.' },
    { title: 'Partial Fast', body: 'This fast involves abstaining from eating any food in the morning and afternoon. This can either correlate to specific times of the day, such as 6:00 am to 6:00 pm, or from sunup to sundown.' },
    { title: 'Soul Fast', body: 'This fast is a great option if you do not have much experience fasting food, have health issues that prevent you from fasting food, or if you wish to refocus certain areas of your life that are out of balance. For example, you might choose to stop using social media, playing video games, or watching television for the duration of the fast and then increase your time in prayer and reading the word.' },
  ],
} as const;

const es: Widen<typeof en> = {
  heroA: 'ORACIÓN Y',
  heroB: 'AYUNO',
  heroAlt: 'Manos juntas en oración',
  signA: 'Inscríbete en 21 días de oración y ayuno ',
  signB: 'OVERFLOWING',
  signC: '.',
  signBtn: 'Recibe los videos diarios',
  aboutA:
    'Cada día te enviaremos un mensaje de texto con una declaración diaria y un enlace a un video corto de YouTube, de 3 minutos. Juntos emprenderemos un camino para aprender cómo es vivir en la abundancia desbordante de Dios. Cada semana tendrá un enfoque específico para ayudarnos, como familia de fe, a dar cada día un paso hacia la abundancia desbordante del Reino.',
  aboutB: 'Inscríbete hoy y te enviaremos el primer video el lunes 5 de enero.',
  prayerA: "DREAMER'S CHURCH",
  prayerB: ' ORA POR TI',
  verse:
    '“Para que os dé, conforme a las riquezas de su gloria, el ser fortalecidos con poder en el hombre interior por su Espíritu; para que habite Cristo por la fe en vuestros corazones, a fin de que, arraigados y cimentados en amor, seáis plenamente capaces de comprender con todos los santos cuál sea la anchura, la longitud, la profundidad y la altura, y de conocer el amor de Cristo, que excede a todo conocimiento, para que seáis llenos de toda la plenitud de Dios.”',
  verseRef: ' (Efesios 3:16-19 RVR1960)',
  resTitle: 'Recursos de oración',
  resIntro:
    'Si sientes que Dios tiene más para tu vida, acompañarnos en los 21 días de ayuno y oración es un gran lugar para comenzar a creerle por todo lo que Él tiene para ti. Al buscarle primero de manera intencional, Él se moverá a tu favor como nunca antes. Comenzarás a ver el poder de la oración impactar tus relaciones, tu trabajo, tu familia, tu iglesia y cada área de tu vida.',
  forYou: '¡Los 21 días de oración y ayuno son para ti!',
  resImgAlt: 'Manos entrelazadas en oración sobre una banca de madera',
  season:
    "En Dreamer's Church animamos a orar y ayunar para comenzar cada año. Es parte de una temporada de oración enfocada como familia de la iglesia. Como iglesia, estaremos orando y ayunando juntos del 1 de enero al 9 de febrero. Ya sea que hagas el ayuno de líquidos, el ayuno de Daniel u otro tipo de ayuno, nos encantaría que fueras parte de la oración y el ayuno de alguna manera.",
  typesTitle: 'TIPOS DE AYUNO',
  types:
    'Tu ayuno personal debe representar un reto, pero es muy importante que conozcas tu cuerpo y tus opciones y, sobre todo, que busques a Dios en oración y sigas lo que el Espíritu Santo te guíe a hacer.',
  fasts: [
    { title: 'Ayuno completo', body: 'En este ayuno solo tomas líquidos, normalmente agua, con jugos ligeros como opción.' },
    { title: 'Ayuno selectivo', body: 'Este tipo de ayuno consiste en quitar ciertos alimentos de tu dieta. Un ejemplo de ayuno selectivo es el ayuno de Daniel, en el que dejas la carne, los dulces y el pan, y tomas agua y jugo como líquidos, y comes frutas y verduras como alimento.' },
    { title: 'Ayuno parcial', body: 'Este ayuno consiste en no comer ningún alimento durante la mañana y la tarde. Puede corresponder a horarios específicos del día, como de 6:00 AM a 6:00 PM, o desde que sale el sol hasta que se pone.' },
    { title: 'Ayuno del alma', body: 'Este ayuno es una gran opción si no tienes mucha experiencia ayunando alimentos, si tienes problemas de salud que te impiden ayunar alimentos o si deseas reenfocar ciertas áreas de tu vida que están fuera de balance. Por ejemplo, podrías dejar de usar las redes sociales, de jugar videojuegos o de ver televisión durante el ayuno y, en su lugar, dedicar más tiempo a la oración y a la lectura de la Palabra.' },
  ],
};

export const prayerAndFastingCopy: Record<Lang, Widen<typeof en>> = { en, es };
